import SQLite
import Regex
import CatalogueCreator.Sqlite
import CatalogueCreator.Config

namespace CatalogueCreator

open SQLite

/-- Validation issue with severity and category. -/
structure ValidationIssue where
  severity : String  -- "error", "warning", "info"
  category : String
  message : String
  deriving Repr

/-- Result of validation. -/
structure ValidationResult where
  issues : List ValidationIssue
  deriving Repr

def ValidationResult.addError (r : ValidationResult) (category message : String) : ValidationResult :=
  { r with issues := { severity := "error", category, message } :: r.issues }

def ValidationResult.addWarning (r : ValidationResult) (category message : String) : ValidationResult :=
  { r with issues := { severity := "warning", category, message } :: r.issues }

def ValidationResult.addInfo (r : ValidationResult) (category message : String) : ValidationResult :=
  { r with issues := { severity := "info", category, message } :: r.issues }

def ValidationResult.hasErrors (r : ValidationResult) : Bool :=
  r.issues.any (fun i => i.severity == "error")

-- ═══════════════════════════════════════════════════════════════════════
-- Regex patterns (compile-time with re! macro)
-- ═══════════════════════════════════════════════════════════════════════

/-- Lean declaration line pattern: matches "theorem foo", "def bar", etc. -/
def leanDeclRegex : Regex := re!"^(theorem|lemma|def|instance|inductive|structure|class|abbrev|opaque|axiom)\\s+"

/-- Pattern for "embeds X into Y" or "embed X in Y" -/
def embedsRegex : Regex := re!"embeds?\\s+(\\w+)\\s+(?:into|in)\\s+(\\w+)"

/-- Pattern for "X extends Y" -/
def extendsRegex : Regex := re!"(\\w+)\\s+extends?\\s+(\\w+)"

/-- Pattern for anonymous instance: "instance : ..." -/
def anonInstanceRegex : Regex := re!"^instance\\s+:"

-- ═══════════════════════════════════════════════════════════════════════
-- Helper: get repo root path
-- ═══════════════════════════════════════════════════════════════════════

def repoRoot (repoId : String) : String :=
  match repoId with
  | "CSwL" => Config.cswlRoot
  | "Foundation" => Config.foundationRoot
  | "Foundation-pre-855" => Config.foundationPre855Root
  | "alc" => Config.alcRoot
  | "cslib" => Config.cslibRoot
  | "cslib-frontier" => Config.cslibFrontierRoot
  | "manyvalued" => Config.manyvaluedRoot
  | "unity-of-logic" => Config.unityOfLogicRoot
  | _ => ""

-- ═══════════════════════════════════════════════════════════════════════
-- SQL-based checks (cross-table, not SQL-enforceable)
-- ═══════════════════════════════════════════════════════════════════════

/-- Check for lean-verified relations without evidence. -/
def checkLeanVerifiedEvidence (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label FROM relations r LEFT JOIN evidence e ON r.kind = e.relation_kind AND r.from_label = e.relation_from_label AND r.to_label = e.relation_to_label WHERE r.status = 'lean-verified' AND e.relation_kind IS NULL"
  return rows.map fun row =>
    match row with
    | [kind, fromLabel, toLabel] => { severity := "error", category := "missing-evidence", message := s!"lean-verified relation without evidence: {kind} {fromLabel} → {toLabel}" }
    | _ => { severity := "error", category := "missing-evidence", message := "lean-verified without evidence" }

/-- Check for literature-only relations without references. -/
def checkLiteratureOnlyReferences (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label FROM relations r LEFT JOIN relation_citations c ON r.kind = c.relation_kind AND r.from_label = c.relation_from_label AND r.to_label = c.relation_to_label AND c.role = 'reference' WHERE r.status = 'literature-only' AND c.relation_kind IS NULL"
  return rows.map fun row =>
    match row with
    | [kind, fromLabel, toLabel] => { severity := "error", category := "citation-structure", message := s!"literature-only relation without citation: {kind} {fromLabel} → {toLabel}" }
    | _ => { severity := "error", category := "citation-structure", message := "literature-only without citation" }

/-- Check for nodes without implementations (unless framework or no_lean_implementation). -/
def checkMissingImplementations (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT l.label FROM logics l LEFT JOIN implementations i ON l.label = i.logic_label WHERE l.kind NOT IN ('framework') AND (l.no_lean_implementation IS NULL OR l.no_lean_implementation = 0) AND i.logic_label IS NULL"
  return rows.map fun row =>
    match row with
    | [label] => { severity := "error", category := "repository", message := s!"Node without implementation: {label}" }
    | _ => { severity := "error", category := "repository", message := "Node without implementation" }

/-- Detect cycles in weaker-than relations using SQL recursive CTE. -/
def checkCycles (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "WITH RECURSIVE cycle_check(from_label, to_label, path) AS (SELECT from_label, to_label, from_label || '->' || to_label FROM relations WHERE kind = 'weaker-than' UNION ALL SELECT c.from_label, r.to_label, c.path || '->' || r.to_label FROM cycle_check c JOIN relations r ON c.to_label = r.from_label WHERE r.kind = 'weaker-than' AND instr(c.path, r.to_label) = 0) SELECT DISTINCT from_label, path FROM cycle_check WHERE to_label = from_label LIMIT 10"
  return rows.map fun row =>
    match row with
    | [_, path] => { severity := "error", category := "cycle", message := s!"Cycle detected: {path}" }
    | _ => { severity := "error", category := "cycle", message := "Unknown cycle" }

/-- Check node kind compatibility for strength relations. -/
def checkNodeKindCompatibility (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label, l1.kind, l2.kind FROM relations r JOIN logics l1 ON r.from_label = l1.label JOIN logics l2 ON r.to_label = l2.label WHERE r.kind = 'weaker-than' AND (l1.kind NOT IN ('logic', 'theory', 'calculus') OR l2.kind NOT IN ('logic', 'theory', 'calculus'))"
  return rows.map fun row =>
    match row with
    | [_, fromLabel, toLabel, kind1, kind2] => { severity := "error", category := "compatibility", message := s!"Strength relation connects incompatible node kinds: {fromLabel} ({kind1}) → {toLabel} ({kind2})" }
    | _ => { severity := "error", category := "compatibility", message := "Incompatible node kinds" }

/-- Check language class mixing for strength relations. -/
def checkLanguageClassMixing (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label, l1.language, l2.language, l1.kind, l2.kind FROM relations r JOIN logics l1 ON r.from_label = l1.label JOIN logics l2 ON r.to_label = l2.label WHERE r.kind = 'weaker-than' AND l1.language != l2.language AND l1.language != 'other' AND l2.language != 'other' AND ((l1.kind = 'theory' AND l2.kind = 'logic') OR (l1.kind = 'logic' AND l2.kind = 'theory'))"
  return rows.map fun row =>
    match row with
    | [_, fromLabel, toLabel, lang1, lang2, kind1, kind2] => { severity := "warning", category := "compatibility", message := s!"Strength relation mixes {kind1} ({fromLabel}) with {kind2} ({toLabel}) across language classes {lang1} ↔ {lang2}" }
    | _ => { severity := "warning", category := "compatibility", message := "Language class mixing" }

/-- Check strictness provenance: strict relations need strictStatus/strictCitation. -/
def checkStrictnessProvenance (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label, r.status, r.strict_status FROM relations r WHERE r.kind = 'weaker-than' AND r.strict = 1"
  let mut issues : List ValidationIssue := []
  for row in rows do
    match row with
    | [relKind, fromLabel, toLabel, status, strictStatus] =>
      let relId := s!"{relKind}:{fromLabel}->{toLabel}"
      -- If status is lean-verified or partial and strict=1, strictStatus should be set
      if (status == "lean-verified" || status == "partial") && strictStatus.isEmpty then
        issues := { severity := "warning", category := "strictness", message := s!"Strict relation {relId} ({status}) lacks strictStatus" } :: issues
      -- If strictStatus is literature-only, there should be a strictness citation
      if strictStatus == "literature-only" then
        let citeCount ← queryScalarInt db
          s!"SELECT COUNT(*) FROM relation_citations WHERE relation_kind = '{relKind}' AND relation_from_label = '{fromLabel}' AND relation_to_label = '{toLabel}' AND role = 'strictness'"
        if citeCount == 0 then
          issues := { severity := "error", category := "strictness", message := s!"Strict relation {relId} has strictStatus 'literature-only' but no strictCitation" } :: issues
    | _ => pure ()
  return issues

-- ═══════════════════════════════════════════════════════════════════════
-- Regex-based checks (require text/file analysis)
-- ═══════════════════════════════════════════════════════════════════════

/-- Read a line from a file (1-indexed). Returns none if file/line not found. -/
def readFileLine (repoId file lineNum : String) : IO (Option String) := do
  let root := repoRoot repoId
  if root.isEmpty then return none
  let path := s!"{root}/{file}"
  if ← (System.FilePath.mk path).pathExists then
    let content ← IO.FS.readFile path
    let lines := content.splitOn "\n"
    match lineNum.toNat? with
    | some n =>
      if n > 0 && n ≤ lines.length then
        let rec getLine (lst : List String) (idx : Nat) : Option String :=
          match lst with
          | [] => none
          | x :: xs => if idx == 0 then some x else getLine xs (idx - 1)
        return getLine lines (n - 1)
      else
        return none
    | none => return none
  else
    return none

/-- Check evidence strength: declaration kind vs definitionOnly flag. -/
def checkEvidenceStrength (db : SQLite) : IO (List ValidationIssue) := do
  -- Automatic evidence rows carry no location of their own; the location
  -- comes from the referenced declaration via decl_id.
  let rows ← queryRows db
    "SELECT e.relation_kind, e.relation_from_label, e.relation_to_label, d.repo_id, d.path, d.line, e.definition_only FROM evidence e JOIN declarations d ON e.decl_id = d.id WHERE e.resolution = 'auto'"
  let mut issues : List ValidationIssue := []
  for row in rows do
    match row with
    | [relKind, fromLabel, toLabel, repoId, file, lineStr, defOnly] =>
      match (← readFileLine repoId file lineStr) with
      | some lineContent =>
        let trimmed := CatalogueCreator.trim lineContent
        if trimmed.isEmpty then continue
        if leanDeclRegex.test trimmed then
          match leanDeclRegex.capture trimmed with
          | some captures =>
            match captures.get 1 with
            | some kindSlice =>
              let kind := kindSlice.copy
              let isDefinitionOnly := defOnly == "1"
              let isTheoremKind := kind == "theorem" || kind == "lemma"
              let relId := s!"{relKind}:{fromLabel}->{toLabel}"
              if isDefinitionOnly && isTheoremKind then
                issues := { severity := "warning", category := "evidence-strength", message := s!"Evidence {file}:{lineStr} for {relId} is a '{kind}' but flagged definitionOnly" } :: issues
              else if !isDefinitionOnly && !isTheoremKind && kind != "instance" then
                issues := { severity := "warning", category := "evidence-strength", message := s!"Evidence {file}:{lineStr} for {relId} cites only a '{kind}' declaration — set definitionOnly: true" } :: issues
            | none => pure ()
          | none => pure ()
        else if anonInstanceRegex.test trimmed then
          pure ()
      | none => pure ()
    | _ => pure ()
  return issues

/-- Check direction convention: note text analysis for "extends" patterns. -/
def checkDirectionConvention (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT from_label, to_label, note FROM relations WHERE kind = 'weaker-than'"
  let mut issues : List ValidationIssue := []
  for row in rows do
    match row with
    | [fromLabel, toLabel, note] =>
      let noteLower := note.toLower
      if extendsRegex.test noteLower then
        match extendsRegex.capture noteLower with
        | some captures =>
          match captures.get 1, captures.get 2 with
          | some strongerSlice, some weakerSlice =>
            let stronger := strongerSlice.copy.toLower
            let weaker := weakerSlice.copy.toLower
            let fromLower := fromLabel.toLower
            let toLower := toLabel.toLower
            if fromLower.contains weaker && toLower.contains stronger then
              pure ()
            else if fromLower.contains stronger && toLower.contains weaker then
              issues := { severity := "warning", category := "direction", message := s!"Possible direction reversal: note says '{stronger} extends {weaker}' but catalog has {fromLabel} → {toLabel}" } :: issues
          | _, _ => pure ()
        | none => pure ()
    | _ => pure ()
  return issues

/-- Check translation direction: note text "embeds X into Y" pattern. -/
def checkTranslationDirection (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT from_label, to_label, note FROM relations WHERE kind = 'translation'"
  let mut issues : List ValidationIssue := []
  for row in rows do
    match row with
    | [fromLabel, toLabel, note] =>
      let noteLower := note.toLower
      if embedsRegex.test noteLower then
        match embedsRegex.capture noteLower with
        | some captures =>
          match captures.get 1, captures.get 2 with
          | some embeddedSlice, some hostSlice =>
            let embedded := embeddedSlice.copy.toLower
            let host := hostSlice.copy.toLower
            let fromLower := fromLabel.toLower
            let toLower := toLabel.toLower
            if fromLower.contains embedded && toLower.contains host then
              pure ()
            else if fromLower.contains host && toLower.contains embedded then
              issues := { severity := "warning", category := "direction", message := s!"Translation direction may be reversed: note says 'embeds {embedded} into {host}' but catalog has {fromLabel} → {toLabel}" } :: issues
          | _, _ => pure ()
        | none => pure ()
    | _ => pure ()
  return issues

/-- Check citation structure: literature-only relations need complete citations. -/
def checkCitationStructure (db : SQLite) : IO (List ValidationIssue) := do
  let rows ← queryRows db
    "SELECT r.kind, r.from_label, r.to_label, w.author, w.work, w.year FROM relations r JOIN relation_citations c ON r.kind = c.relation_kind AND r.from_label = c.relation_from_label AND r.to_label = c.relation_to_label AND c.role = 'reference' JOIN works w ON c.work_id = w.id WHERE r.status = 'literature-only'"
  let mut issues : List ValidationIssue := []
  for row in rows do
    match row with
    | [kind, fromLabel, toLabel, author, work, year] =>
      let relId := s!"{kind}:{fromLabel}->{toLabel}"
      if author.isEmpty || work.isEmpty then
        issues := { severity := "error", category := "citation-structure", message := s!"Incomplete citation for {relId}: empty author or work" } :: issues
      match year.toNat? with
      | none =>
        issues := { severity := "error", category := "citation-structure", message := s!"Invalid year for {relId}: '{year}'" } :: issues
      | some y =>
        if y <= 0 then
          issues := { severity := "error", category := "citation-structure", message := s!"Year must be positive for {relId}: {y}" } :: issues
    | _ => pure ()
  return issues

/-- Key for matching logic labels with logics-rules file names.
    Files in data/logics-rules are named by replacing every character that is
    not a Unicode letter/number or '-' with '_', so both sides are compared
    after replacing every non-ASCII-alphanumeric character with '_'. -/
def rulesFileKey (s : String) : String :=
  s.toList.foldl (fun acc c =>
    if Char.isAlpha c || Char.isDigit c then acc.push c else acc.push '_') ""

/-- Check that logics-rules files match logic IDs bidirectionally. -/
def checkLogicsRulesFiles (db : SQLite) (inputDirectory : System.FilePath) : IO (List ValidationIssue) := do
  -- Get all logic labels from the database
  let dbLabels ← queryRows db "SELECT label FROM logics ORDER BY label"
  let labels := dbLabels.filterMap fun row =>
    match row with
    | [label] => some label
    | _ => none

  -- Get all .md file names in data/logics-rules/
  let rulesDir := inputDirectory / "logics-rules"
  let mut fnames : List String := []
  if ← System.FilePath.isDir rulesDir then
    let entries ← rulesDir.readDir
    for entry in entries do
      let fname := entry.fileName
      if fname.endsWith ".md" then
        fnames := fname :: fnames

  let labeled := labels.map fun label => (rulesFileKey (label ++ ".md"), label)
  let filed := fnames.map fun fname => (rulesFileKey fname, fname)
  let countKey (key : String) (pairs : List (String × String)) : Nat :=
    (pairs.filter fun (k, _) => k == key).length

  let mut issues : List ValidationIssue := []

  -- Check for logic IDs without corresponding files
  for (key, label) in labeled do
    if countKey key filed < countKey key labeled then
      issues := { severity := "error", category := "logics-rules-mismatch", message := s!"Missing logics-rules file for logic: '{label}'" } :: issues

  -- Check for files without matching logic IDs
  for (key, fname) in filed do
    if countKey key labeled < countKey key filed then
      issues := { severity := "error", category := "logics-rules-mismatch", message := s!"File exists for non-existent logic: '{fname}'" } :: issues

  return issues

-- Main validation entry point
-- ═══════════════════════════════════════════════════════════════════════

/-- Run all validation checks. -/
def validateCatalog (dbPath : System.FilePath) (inputDirectory : System.FilePath) : IO ValidationResult := do
  let db ← SQLite.open dbPath
  let mut result : ValidationResult := { issues := [] }
  
  -- SQL-based cross-table checks
  let leanVerifiedNoEvidence ← checkLeanVerifiedEvidence db
  let literatureNoRef ← checkLiteratureOnlyReferences db
  let missingImpls ← checkMissingImplementations db
  let cycles ← checkCycles db
  let nodeKindCompat ← checkNodeKindCompatibility db
  let langMixing ← checkLanguageClassMixing db
  let strictnessProv ← checkStrictnessProvenance db
  
  -- Regex-based checks
  let evidenceStrength ← checkEvidenceStrength db
  let directionConv ← checkDirectionConvention db
  let translationDir ← checkTranslationDirection db
  let citationStruct ← checkCitationStructure db
  
  let logicsRulesCheck ← checkLogicsRulesFiles db inputDirectory
  result := { issues := leanVerifiedNoEvidence ++ literatureNoRef ++ missingImpls ++ cycles ++ nodeKindCompat ++ langMixing ++ strictnessProv ++ evidenceStrength ++ directionConv ++ translationDir ++ citationStruct ++ logicsRulesCheck ++ result.issues }
  
  -- Summary info
  let totalRelations ← queryScalarInt db "SELECT COUNT(*) FROM relations"
  let unverifiedCount ← queryScalarInt db "SELECT COUNT(*) FROM relations WHERE status = 'unverified'"
  if unverifiedCount > 0 then
    result := result.addInfo "missing-evidence" s!"{unverifiedCount}/{totalRelations} relations are marked 'unverified'"
  
  let errorCount := (result.issues.filter fun i => i.severity == "error").length
  IO.println s!"Validation: {result.issues.length} issues ({errorCount} errors)"
  for issue in result.issues do
    IO.println s!"  [{issue.severity}] {issue.category}: {issue.message}"
  
  return result

end CatalogueCreator
