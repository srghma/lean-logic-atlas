import Std
import CatalogueCreator.Config

namespace CatalogueCreator

/-! Repository scanning and deterministic SQL generation for the SQLite experiment. -/

structure RepoSpec where
  id : String
  rootPath : String
  codeRoot : String
  logicTargets : List String
  logicFiles : List String := []

structure RepoRow where
  id : String
  codeRoot : String
  remoteUrl : String
  branch : String
  commit : String
  totalLeanFiles : Nat

structure FileRow where
  repo : String
  path : String
  lineCount : Nat
  isLogic : Bool

structure DeclRow where
  repo : String
  path : String
  line : Nat
  kind : String
  name : String
  namespaceName : String

structure LocatedFile where
  rel : String
  path : System.FilePath

structure ParsedFile where
  lineCount : Nat
  decls : Array DeclRow

structure RepoScan where
  repo : RepoRow
  files : Array FileRow
  decls : Array DeclRow

/-! A human declaration reference. Automatic rows carry a qualified symbol;
 overrides carry an explicit source file. -/
structure DeclarationRequest where
  repoId : String
  symbol : String
  resolution : String
  file : Option String

def trim (s : String) : String := String.Internal.trim s

def words (s : String) : List String :=
  (s.splitToList Char.isWhitespace).filter (fun word => !word.isEmpty)

def withoutComment (line : String) : String :=
  match line.splitOn "--" with
  | first :: _ => first
  | [] => line

partial def stripBlockCommentsGo (chars : List Char) (depth : Nat) (out : List Char) : List Char :=
  match chars with
  | [] => out.reverse
  | '/' :: '-' :: rest => stripBlockCommentsGo rest (depth + 1) out
  | '-' :: '/' :: rest =>
      if depth > 0 then stripBlockCommentsGo rest (depth - 1) out
      else stripBlockCommentsGo rest depth ('/' :: '-' :: out)
  | '\n' :: rest => stripBlockCommentsGo rest depth ('\n' :: out)
  | char :: rest =>
      if depth > 0 then stripBlockCommentsGo rest depth out
      else stripBlockCommentsGo rest depth (char :: out)

def stripBlockComments (raw : String) : String :=
  String.ofList (stripBlockCommentsGo raw.toList 0 [])

def sourceLines (raw : String) : List String :=
  (stripBlockComments raw).splitOn "\n" |>.map (fun line =>
    match line.splitOn "\r" with
    | first :: _ => first
    | [] => line)

def skipDir (name : String) : Bool :=
  [".git", ".lake", "node_modules", "target", "dist", "build", ".direnv"].contains name

def isOutputPath (path : String) : Bool :=
  (path.splitOn "/").contains "_out"

partial def collectLeanFiles (root : System.FilePath) (rel : String) :
    IO (Array LocatedFile) := do
  let mut result := #[]
  for entry in (← root.readDir) do
    if skipDir entry.fileName then
      continue
    let path := entry.path
    let metadata ← path.metadata
    let childRel := if rel.isEmpty then entry.fileName else rel ++ "/" ++ entry.fileName
    if metadata.type == .dir then
      result := result ++ (← collectLeanFiles path childRel)
    else if metadata.type == .file && path.extension == some "lean" then
      result := result.push { rel := childRel, path := path }
  return result

def addUnique (items : Array String) (item : String) : Array String :=
  if items.contains item then items else items.push item

def collectTargetFiles (spec : RepoSpec) (target : String) : IO (Array String) := do
  let root : System.FilePath := spec.rootPath
  let path := root / target
  let targetExists ← path.pathExists
  if !targetExists then
    throw (.userError s!"Repository target missing: {spec.id}: {target}")
  let mut result := #[]
  if target.endsWith ".lean" then
    result := result.push target
    let sibling := String.Internal.dropRight target 5
    let siblingPath := root / sibling
    if (← siblingPath.isDir) then
      for file in (← collectLeanFiles siblingPath sibling) do
        result := addUnique result file.rel
  else if (← path.isDir) then
    for file in (← collectLeanFiles path target) do
      result := addUnique result file.rel
    let siblingFile := target ++ ".lean"
    if (← (root / siblingFile).pathExists) then
      result := addUnique result siblingFile
  else
    throw (.userError s!"Repository target is not a file or directory: {spec.id}: {target}")
  return result

def logicFilesFor (spec : RepoSpec) : IO (Array String) := do
  let mut result := #[]
  for target in spec.logicTargets do
    for file in (← collectTargetFiles spec target) do
      result := addUnique result file
  for file in spec.logicFiles do
    let path := (spec.rootPath : System.FilePath) / file
    if !(← path.pathExists) then
      throw (.userError s!"Repository logic file missing: {spec.id}: {file}")
    result := addUnique result file
  return result

def declarationKinds : List String :=
  ["inductive", "structure", "class", "abbrev", "def", "theorem", "lemma", "instance", "opaque", "axiom"]

partial def stripDeclarationPrefixes (input : String) : String :=
  let current := trim input
  if current.startsWith "@[" then
    match current.splitOn "]" with
    | _ :: rest =>
      if rest.isEmpty then current
      else stripDeclarationPrefixes (String.intercalate "]" rest)
    | [] => current
  else if current.startsWith "private " then
    stripDeclarationPrefixes (String.Internal.drop current 8)
  else if current.startsWith "protected " then
    stripDeclarationPrefixes (String.Internal.drop current 10)
  else if current.startsWith "noncomputable " then
    stripDeclarationPrefixes (String.Internal.drop current 14)
  else if current.startsWith "partial " then
    stripDeclarationPrefixes (String.Internal.drop current 8)
  else
    current

def isDeclarationNameChar (c : Char) : Bool :=
  let n := c.toNat
  Char.isAlpha c || (n >= 48 && n <= 57) || n == 95 || n == 46 || n == 39 ||
    (n >= 0x2070 && n <= 0x209F) || (n >= 0x1D62 && n <= 0x1D7F)

def declarationName (name : String) : String :=
  String.ofList (List.takeWhile isDeclarationNameChar name.toList)

def parseDeclaration (line : String) : Option (String × String) :=
  let current := stripDeclarationPrefixes line
  match words current with
  | kind :: rawName :: _ =>
      let name := declarationName rawName
      if declarationKinds.contains kind && !name.isEmpty && !rawName.startsWith ":" && !rawName.startsWith "[" then
        some (kind, name)
      else
        none
  | _ => none

def isNamespaceChar (c : Char) : Bool :=
  let n := c.toNat
  Char.isAlpha c || (n >= 48 && n <= 57) || n == 95 || n == 46 || n == 39 ||
    (n >= 0x2070 && n <= 0x209F) || (n >= 0x1D62 && n <= 0x1D7F)

def namespaceOf (line : String) : Option String :=
  let current := trim line
  if current.startsWith "namespace " then
    match words (String.Internal.drop current 10) with
    | rawName :: _ =>
        let name := String.ofList (List.takeWhile isNamespaceChar rawName.toList)
        if name.isEmpty then none else some name
    | _ => none
  else
    none

def isEnd (line : String) : Bool :=
  let current := trim line
  current == "end" || current.startsWith "end "

def isSection (line : String) : Bool :=
  let current := trim line
  current == "section" || current.startsWith "section "

inductive NamespaceFrame where
  | namespaceFrame (name : String)
  | sectionFrame

def namespaceParts : List NamespaceFrame → List String
  | [] => []
  | .namespaceFrame name :: rest => name :: namespaceParts rest
  | .sectionFrame :: rest => namespaceParts rest

def namespacePrefix (frames : List NamespaceFrame) : String :=
  String.intercalate "." (namespaceParts frames).reverse

def parseLeanFile (repo : String) (rel : String) (path : System.FilePath) : IO ParsedFile := do
  let raw ← IO.FS.readFile path
  let lines := sourceLines raw
  let mut frames : List NamespaceFrame := []
  let mut lineNumber := 0
  let mut decls := #[]
  for sourceLine in lines do
    lineNumber := lineNumber + 1
    let line := trim (withoutComment sourceLine)
    if line.isEmpty then
      continue
    match namespaceOf line with
    | some name =>
        frames := .namespaceFrame name :: frames
        continue
    | none => pure ()
    if isSection line then
      frames := .sectionFrame :: frames
      continue
    if isEnd line then
      frames := match frames with
        | _ :: rest => rest
        | [] => []
      continue
    match parseDeclaration line with
    | some (kind, name) =>
        let namespaceName := namespacePrefix frames
        decls := decls.push {
          repo := repo
          path := rel
          line := lineNumber
          kind := kind
          name := name
          namespaceName := namespaceName
        }
    | none => pure ()
  return { lineCount := lines.length, decls := decls }

def runGit (repoDir : String) (args : Array String) : IO String := do
  try
    let output ← IO.Process.run { cmd := "git", args := #["-C", repoDir] ++ args }
    return trim output
  catch _ =>
    return ""

def stripGitSuffix (s : String) : String :=
  if s.endsWith ".git" then String.Internal.dropRight s 4 else s

def normalizeRemoteUrl (url : String) : String :=
  let gitPrefix := "git@github.com:"
  if url.startsWith gitPrefix then
    stripGitSuffix ("https://github.com/" ++ String.Internal.drop url gitPrefix.length)
  else
    stripGitSuffix url

def scanRepo (spec : RepoSpec) : IO RepoScan := do
  let root : System.FilePath := spec.rootPath
  if !(← root.pathExists) then
    throw (.userError s!"Repository directory missing: {spec.id}: {spec.rootPath}")
  let allFiles ← collectLeanFiles root ""
  let logicFiles ← logicFilesFor spec
  let remoteUrl ← runGit spec.rootPath #["remote", "get-url", "origin"]
  let branch ← runGit spec.rootPath #["rev-parse", "--abbrev-ref", "HEAD"]
  let commit ← runGit spec.rootPath #["rev-parse", "--short=12", "HEAD"]
  let mut files := #[]
  let mut decls := #[]
  for file in allFiles do
    let parsed ← parseLeanFile spec.id file.rel file.path
    let isLogic := logicFiles.contains file.rel
    files := files.push { repo := spec.id, path := file.rel, lineCount := parsed.lineCount, isLogic := isLogic }
    if !isOutputPath file.rel then decls := decls ++ parsed.decls
  let repo := {
    id := spec.id
    codeRoot := spec.codeRoot
    remoteUrl := normalizeRemoteUrl remoteUrl
    branch := if branch.isEmpty then "detached" else branch
    commit := if commit.isEmpty then "unknown" else commit
    totalLeanFiles := allFiles.size
  }
  return { repo := repo, files := files, decls := decls }

def foundationTargets : List String :=
  ["Foundation/Logic", "Foundation/Propositional", "Foundation/FirstOrder", "Foundation/SecondOrder", "Foundation/ProvabilityLogic"]

def foundationPre855Targets : List String :=
  ["Foundation/Logic", "Foundation/Propositional", "Foundation/FirstOrder", "Foundation/SecondOrder", "Foundation/LinearLogic", "Foundation/Semantics/CoherenceSpace"]

def repoSpecs : List RepoSpec :=
  [
    { id := "CSwL", rootPath := Config.cswlRoot, codeRoot := "CSwL", logicTargets := ["CSwL/Logic", "CSwL/ModelChecking.lean", "CSwL/SeaBattle.lean"] },
    { id := "Foundation", rootPath := Config.foundationRoot, codeRoot := "Foundation", logicTargets := foundationTargets },
    { id := "Foundation-pre-855", rootPath := Config.foundationPre855Root, codeRoot := "Foundation", logicTargets := foundationPre855Targets },
    { id := "alc", rootPath := Config.alcRoot, codeRoot := "Alc", logicTargets := ["Alc"] },
    { id := "cslib", rootPath := Config.cslibRoot, codeRoot := "Cslib", logicTargets := ["Cslib/Logics", "Cslib/Foundations/Logic"], logicFiles := ["Cslib/Languages/CCS/Basic.lean", "Cslib/Languages/CombinatoryLogic/Defs.lean", "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/Basic.lean", "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean", "Cslib/Languages/StatefulProcesses/Basic.lean", "Cslib/Languages/Mech/Choreography/Basic.lean", "Cslib/Foundations/RelationAlgebra/Basic.lean"] },
    { id := "cslib-frontier", rootPath := Config.cslibFrontierRoot, codeRoot := "CslibFrontier", logicTargets := ["CslibFrontier/Logics", "CslibFrontier/Foundations/Logic", "CslibFrontier/DataStructure/StateTransition/Hoare.lean", "CslibFrontier/DataStructure/StateTransition/CostHoare.lean", "CslibFrontier/DataStructure/StateTransition/WP.lean", "CslibFrontier/Computability/Program/WP.lean"], logicFiles := ["CslibFrontier/Computability/Languages/StarFree.lean", "CslibFrontier/Languages/LambdaCalculus/PureTypeSystem/Syntax.lean", "CslibFrontier/Languages/Imp/Syntax.lean", "CslibFrontier/Languages/SQL/Expr.lean", "CslibFrontier/Languages/CombinatoryLogic/PartialCombinatoryAlgebra.lean", "CslibFrontier/Languages/Probabilistic/OracleComp.lean", "CslibFrontier/Foundations/TermRewriting/CriticalPair.lean", "CslibFrontier/Computability/Complexity/Classes/P.lean", "CslibFrontier/Computability/Complexity/Classes/NP.lean", "CslibFrontier/Computability/Complexity/Classes/LogSpace.lean", "CslibFrontier/Computability/Complexity/Classes/PH.lean", "CslibFrontier/Computability/Complexity/Classes/Space.lean"] },
    { id := "manyvalued", rootPath := Config.manyvaluedRoot, codeRoot := "Manyvalued", logicTargets := ["Manyvalued/Logics"] },
    { id := "unity-of-logic", rootPath := Config.unityOfLogicRoot, codeRoot := "RequestProject", logicTargets := ["RequestProject/Logics/Formulas.lean", "RequestProject/Logics/Calculi.lean", "RequestProject/Logics/Translations.lean", "RequestProject/Logics/Diagram.lean", "RequestProject/Relevance", "RequestProject/Semantics"] }
  ]

def sqlQuote (s : String) : String :=
  "'" ++ String.intercalate "''" (s.splitOn "'") ++ "'"

def sqlBool (value : Bool) : String := if value then "1" else "0"

def repoValues (row : RepoRow) : String :=
  "(" ++ String.intercalate ", " [sqlQuote row.id, sqlQuote row.codeRoot, sqlQuote row.remoteUrl, sqlQuote row.branch, sqlQuote row.commit, toString row.totalLeanFiles] ++ ")"

def fileValues (row : FileRow) : String :=
  "(" ++ String.intercalate ", " [sqlQuote row.repo, sqlQuote row.path, toString row.lineCount, sqlBool row.isLogic] ++ ")"

def declValues (id : Nat) (row : DeclRow) : String :=
  "(" ++ String.intercalate ", " [toString id, sqlQuote row.repo, sqlQuote row.path, toString row.line, sqlQuote row.kind, sqlQuote row.name, sqlQuote row.namespaceName] ++ ")"

def insertMany (tableName : String) (columns : List String) (rows : Array String) : String :=
  if rows.size == 0 then ""
  else
    "INSERT INTO " ++ tableName ++ " (" ++ String.intercalate ", " columns ++ ") VALUES\n" ++
      String.intercalate ",\n" rows.toList ++ ";\n"

def sortFiles (rows : Array FileRow) : Array FileRow :=
  rows.qsort (fun a b =>
    if decide (a.repo < b.repo) then true
    else if decide (b.repo < a.repo) then false
    else decide (a.path < b.path))

def sortDecls (rows : Array DeclRow) : Array DeclRow :=
  rows.qsort (fun a b =>
    if decide (a.repo < b.repo) then true
    else if decide (b.repo < a.repo) then false
    else if decide (a.path < b.path) then true
    else if decide (b.path < a.path) then false
    else if decide (a.line < b.line) then true
    else if decide (b.line < a.line) then false
    else if decide (a.kind < b.kind) then true
    else if decide (b.kind < a.kind) then false
    else if decide (a.name < b.name) then true
    else if decide (b.name < a.name) then false
    else decide (a.namespaceName < b.namespaceName))

def sqlMigration (fileName : String) (header : String) (statement : String) : String × String :=
  (fileName, header ++ "BEGIN TRANSACTION;\n" ++ statement ++ "COMMIT;\n")

def repoMigrationAllowlist : List String :=
  ["010-generated-repos.sql", "011-generated-repo_files.sql", "012-generated-declarations.sql"]

def humanMigrationAllowlist : List String :=
  ["020-generated-human.sql"]

def bibliographyMigrationAllowlist : List String :=
  [
    "034-generated-relation_citations.sql",
    "035-generated-relation_reference_parts.sql"
  ]

def declarationMigrationAllowlist : List String :=
  [
    "041-generated-grammars.sql",
    "042-generated-implementations.sql",
    "043-generated-evidence.sql"
  ]

def generatedMigrationAllowlist : List String :=
  repoMigrationAllowlist ++ humanMigrationAllowlist ++ bibliographyMigrationAllowlist ++
    declarationMigrationAllowlist

def writeSqlMigrations (directory : System.FilePath) (files : Array (String × String))
    (ownedFiles : List String) : IO Unit := do
  for file in files do
    if !ownedFiles.contains file.1 || !generatedMigrationAllowlist.contains file.1 then
      throw (.userError s!"Refusing to write unapproved migration file: {file.1}")
  IO.FS.createDirAll directory
  let writtenNames := files.map (fun file => file.1)
  for name in ownedFiles do
    if !writtenNames.contains name then
      let path := directory / name
      if (← path.pathExists) then IO.FS.removeFile path
  for file in files do
    IO.FS.writeFile (directory / file.1) file.2

def qualifiedDeclarationName (row : DeclRow) : String :=
  if row.namespaceName.isEmpty then row.name else row.namespaceName ++ "." ++ row.name

def declarationSymbol (row : DeclRow) : String :=
  if row.name.startsWith "_root_." then row.name else qualifiedDeclarationName row

def declarationMatches (request : DeclarationRequest) (row : DeclRow) : Bool :=
  row.repo == request.repoId &&
    (declarationSymbol row == request.symbol || qualifiedDeclarationName row == request.symbol ||
      row.name == request.symbol ||
      (if row.namespaceName.isEmpty then row.name
       else "_root_." ++ row.namespaceName ++ "." ++ row.name) == request.symbol)

def declarationRequestMatches (request : DeclarationRequest) (row : DeclRow) : Bool :=
  declarationMatches request row &&
    match request.file with
    | some file => row.path == file
    | none => true

def requestReferences (scans : Array RepoScan) (requests : Array DeclarationRequest) :
    IO (Array (String × String)) := do
  let mut result := #[]
  for request in requests do
    match request.file with
    | some file =>
        let reference := (request.repoId, file)
        if !result.contains reference then result := result.push reference
    | none => pure ()
    if request.resolution == "auto" then
      let mut matching := #[]
      for scan in scans do
        for row in scan.decls do
          if request.resolution == "auto" && declarationRequestMatches request row then
            matching := matching.push row
      if matching.size != 1 then
        let locations := String.intercalate ", "
          (matching.map (fun row => s!"{row.path}:{row.line}")).toList
        throw (.userError s!"Declaration symbol {request.repoId}/{request.symbol} resolved to {matching.size} declarations: {locations}")
      match matching.toList with
      | [row] =>
          let reference := (row.repo, row.path)
          if !result.contains reference then result := result.push reference
      | _ => throw (.userError s!"Could not select declaration {request.repoId}/{request.symbol}")
  return result

/-- Deterministically assign surrogate ids to all scanned declarations:
    1-based position in the global `sortDecls` order. Pure function of the
    scans, so the declarations migration and automatic reference resolution
    always agree on ids. -/
def declIdRows (scans : Array RepoScan) : Array (Nat × DeclRow) :=
  Id.run do
    let sorted := sortDecls (scans.flatMap fun scan => scan.decls)
    let mut result := #[]
    for row in sorted do
      result := result.push (result.size + 1, row)
    return result

/-- Resolve an automatic request to its surrogate declaration id and row.
    Uniqueness was already proved by `requestReferences`. -/
def resolveDeclarationId (idDecls : Array (Nat × DeclRow)) (request : DeclarationRequest) :
    Option (Nat × DeclRow) :=
  Id.run do
    let mut result : Option (Nat × DeclRow) := none
    for pair in idDecls do
      if request.resolution == "auto" && declarationRequestMatches request pair.2 then
        result := some pair
    return result

/-- Verify an override reference: file must exist in the scan and line must be in range.
    Does not require a declaration at that line — non-auto resolutions (doc, comment-block,
    proof-step, etc.) legitimately point to non-declaration lines. -/
def verifyOverrideReference (scans : Array RepoScan) (repoId : String) (file : String) (line : Nat)
    (context : String) : Except String Unit := do
  let mut fileFound := false
  let mut lineInRange := false
  let mut lineCount := 0
  for scan in scans do
    if scan.repo.id != repoId then continue
    for f in scan.files do
      if f.path == file then
        fileFound := true
        lineCount := f.lineCount
        if line >= 1 && line <= f.lineCount then
          lineInRange := true
  if !fileFound then
    throw s!"{context}: file {repoId}/{file} not found in scanned repositories"
  if !lineInRange then
    throw s!"{context}: line {line} is out of range for {repoId}/{file} ({lineCount} lines)"
  return ()

def repoMigrations (scans : Array RepoScan) (referencedFiles : Array (String × String)) :
    Array (String × String) := Id.run do
  let sortedScans := scans.qsort (fun a b => decide (a.repo.id < b.repo.id))
  let mut files := #[]
  let mut selectedPaths := #[]
  for scan in sortedScans do
    let selectedFiles := scan.files.filter (fun file =>
      file.isLogic || referencedFiles.contains (file.repo, file.path))
    files := files ++ selectedFiles
    for file in selectedFiles do
      selectedPaths := selectedPaths.push (file.repo, file.path)
  let idDecls := (declIdRows scans).filter (fun (_, row) =>
    selectedPaths.contains (row.repo, row.path))
  let repoRows := sortedScans.map (fun scan => repoValues scan.repo)
  let header := "-- AUTOGENERATED BY lake exe catalogue-creator; DO NOT EDIT.\n"
  let reposSql := insertMany "repos"
    ["id", "code_root", "remote_url", "branch", "commit_hash", "total_lean_files"] repoRows
  let filesSql := insertMany "repo_files" ["repo_id", "path", "line_count", "is_logic"] (sortFiles files |>.map fileValues)
  let declarationsSql := insertMany "declarations"
    ["id", "repo_id", "path", "line", "kind", "name", "namespace"]
    (idDecls.map fun (id, row) => declValues id row)
  return #[
    sqlMigration "010-generated-repos.sql" header reposSql,
    sqlMigration "011-generated-repo_files.sql" header filesSql,
    sqlMigration "012-generated-declarations.sql" header declarationsSql
  ]

def scanAllRepos : IO (Array RepoScan) := do
  let mut result := #[]
  for spec in repoSpecs do
    result := result.push (← scanRepo spec)
  return result

def writeRepoMigrations (directory : System.FilePath)
    (referencedFiles : Array (String × String)) (requests : Array DeclarationRequest) :
    IO (Array RepoScan) := do
  let scans ← scanAllRepos
  let requestRefs ← requestReferences scans requests
  let mut allReferences := referencedFiles
  for reference in requestRefs do
    if !allReferences.contains reference then allReferences := allReferences.push reference
  writeSqlMigrations directory (repoMigrations scans allReferences) repoMigrationAllowlist
  return scans

end CatalogueCreator
