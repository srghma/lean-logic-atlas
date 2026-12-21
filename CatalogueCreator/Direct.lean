import CatalogueCreator.Enhance

namespace CatalogueCreator

/-! Direct, deterministic SQL generation from human-maintained inputs.

No staging tables are needed: Lean parses CSV values and emits typed SQL literals.
Automatic declaration rows are resolved against the same repository scan used for
repo_files/declarations, so each semantic entity has only one persistent table.
-/

def sqlRow (values : Array String) : String :=
  "(" ++ String.intercalate ", " values.toList ++ ")"

def csvSortKey (row : Array String) : String :=
  let encoded := row.map (fun field => s!"{field.length}:{field}")
  String.intercalate ";" encoded.toList

def sortByKey (rows : Array α) (key : α → String) : Array α :=
  rows.qsort (fun a b => decide (key a < key b))

def sqlTextCell (row : Array String) (index : Nat) (name : String) : Except String String := do
  return sqlQuote (← csvCell row index name)

def sqlOptionalTextCell (row : Array String) (index : Nat) (name : String) :
    Except String String := do
  return optionalTextSql (← csvOptionalStringCell row index name)

def sqlNatCell (row : Array String) (index : Nat) (name : String) : Except String String := do
  return toString (← csvNatCell row index name)

def sqlOptionalNatCell (row : Array String) (index : Nat) (name : String) :
    Except String String := do
  return optionalNatSql (← csvOptionalNatCell row index name)

def csvInsertSql (inputDirectory : System.FilePath) (tableName : String)
    (columns : List String) (parseRow : Array String → Except String (Array String)) : IO String := do
  let path := inputDirectory / s!"{tableName}.csv"
  let rows ← readCsvTable path columns
  let mut values := #[]
  for row in sortByKey rows csvSortKey do
    match parseRow row with
    | .error message => throw (.userError s!"Invalid row in {path}: {message}")
    | .ok cells => values := values.push (sqlRow cells)
  return insertMany tableName columns values

def parseCategoriesRow (row : Array String) : Except String (Array String) := do
  let id ← sqlTextCell row 0 "id"
  let label ← sqlTextCell row 1 "label"
  let description ← sqlTextCell row 2 "description"
  let clusterId ← sqlTextCell row 3 "cluster_id"
  return #[id, label, description, clusterId]

def parseLogicsRow (row : Array String) : Except String (Array String) := do
  let label ← sqlTextCell row 0 "label"
  let subtitle ← sqlTextCell row 1 "subtitle"
  let kind ← sqlTextCell row 2 "kind"
  let language ← sqlTextCell row 3 "language"
  let familyId ← sqlTextCell row 4 "family_id"
  let essentiallyUndecidable ← sqlOptionalNatCell row 5 "essentially_undecidable"
  let g1Applicable ← sqlOptionalNatCell row 6 "g1_applicable"
  let g1Status ← sqlOptionalTextCell row 7 "g1_status"
  let g2Applicable ← sqlOptionalNatCell row 8 "g2_applicable"
  let g2Status ← sqlOptionalTextCell row 9 "g2_status"
  let noLeanImplementation ← sqlOptionalNatCell row 10 "no_lean_implementation"
  let notes ← sqlOptionalTextCell row 11 "notes"
  return #[
    label, subtitle, kind, language, familyId, essentiallyUndecidable,
    g1Applicable, g1Status, g2Applicable, g2Status, noLeanImplementation, notes
  ]

def parseMatrixLogicsRow (row : Array String) : Except String (Array String) := do
  let id ← sqlTextCell row 0 "id"
  let shortName ← sqlTextCell row 1 "short_name"
  let fullName ← sqlTextCell row 2 "full_name"
  let familyId ← sqlTextCell row 3 "family_id"
  let description ← sqlTextCell row 4 "description"
  let differences ← sqlTextCell row 5 "differences"
  let mappingStatus ← sqlTextCell row 6 "logic_mapping_status"
  return #[id, shortName, fullName, familyId, description, differences, mappingStatus]

def parseMatrixRepoDirsRow (row : Array String) : Except String (Array String) := do
  let logicId ← sqlTextCell row 0 "logic_id"
  let repoId ← sqlTextCell row 1 "repo_id"
  let path ← sqlTextCell row 2 "path"
  return #[logicId, repoId, path]

def parseMatrixRepoCellSemanticsRow (row : Array String) : Except String (Array String) := do
  let logicId ← sqlTextCell row 0 "logic_id"
  let repoId ← sqlTextCell row 1 "repo_id"
  let status ← sqlOptionalTextCell row 2 "status"
  let note ← sqlOptionalTextCell row 3 "note"
  return #[logicId, repoId, status, note]

def parseMatrixLogicNodesRow (row : Array String) : Except String (Array String) := do
  let matrixId ← sqlTextCell row 0 "matrix_id"
  let logicLabel ← sqlTextCell row 1 "logic_label"
  return #[matrixId, logicLabel]

def parseRelationsRow (row : Array String) : Except String (Array String) := do
  let kind ← sqlTextCell row 0 "kind"
  let status ← sqlTextCell row 1 "status"
  let note ← sqlTextCell row 2 "note"
  let fromLabel ← sqlTextCell row 3 "from_label"
  let toLabel ← sqlTextCell row 4 "to_label"
  let strict ← sqlNatCell row 5 "strict"
  let strictStatus ← sqlOptionalTextCell row 6 "strict_status"
  return #[kind, status, note, fromLabel, toLabel, strict, strictStatus]

def workSqlRow (row : WorkRow) : String :=
  sqlRow #[toString row.id, sqlQuote row.author, sqlQuote row.work, toString row.year]

def worksInsertSql (inputDirectory : System.FilePath) : IO String := do
  let rows ← readWorks inputDirectory
  let sorted := rows.qsort (fun a b => decide (a.id < b.id))
  return insertMany "works" ["id", "author", "work", "year"] (sorted.map workSqlRow)

/-- One generated migration for all flat human-owned tables. -/
def writeDirectHumanMigration (inputDirectory outputDirectory : System.FilePath) : IO Unit := do
  let categoriesSql ← csvInsertSql inputDirectory "categories"
    ["id", "label", "description", "cluster_id"] parseCategoriesRow
  let logicsSql ← csvInsertSql inputDirectory "logics"
    ["label", "subtitle", "kind", "language", "family_id", "essentially_undecidable",
      "g1_applicable", "g1_status", "g2_applicable", "g2_status", "no_lean_implementation", "notes"]
    parseLogicsRow
  let matrixLogicsSql ← csvInsertSql inputDirectory "matrix_logics"
    ["id", "short_name", "full_name", "family_id", "description", "differences",
      "logic_mapping_status"] parseMatrixLogicsRow
  let matrixRepoDirsSql ← csvInsertSql inputDirectory "matrix_repo_dirs"
    ["logic_id", "repo_id", "path"] parseMatrixRepoDirsRow
  let matrixCellSemanticsSql ← csvInsertSql inputDirectory "matrix_repo_cell_semantics"
    ["logic_id", "repo_id", "status", "note"] parseMatrixRepoCellSemanticsRow
  let matrixLogicNodesSql ← csvInsertSql inputDirectory "matrix_logic_nodes"
    ["matrix_id", "logic_label"] parseMatrixLogicNodesRow
  let worksSql ← worksInsertSql inputDirectory
  let relationsSql ← csvInsertSql inputDirectory "relations"
    ["kind", "status", "note", "from_label", "to_label", "strict", "strict_status"]
    parseRelationsRow
  let migration := sqlMigration "020-generated-human.sql" enhancementHeader
    (String.intercalate "\n"
      [categoriesSql, logicsSql, matrixLogicsSql, matrixRepoDirsSql,
        matrixCellSemanticsSql, matrixLogicNodesSql, worksSql, relationsSql] ++ "\n")
  writeSqlMigrations outputDirectory #[migration] humanMigrationAllowlist

def grammarRequest (row : GrammarSemanticsRow) : DeclarationRequest :=
  {
    repoId := row.repoId
    symbol := match row.declarationSymbol with
      | some symbol => symbol
      | none => ""
    resolution := row.resolution
    file := row.file
  }

def implementationRequest (row : ImplementationSemanticsRow) : DeclarationRequest :=
  {
    repoId := row.repoId
    symbol := match row.symbol with
      | some symbol => symbol
      | none => ""
    resolution := row.resolution
    file := row.file
  }

def evidenceRequest (row : EvidenceSemanticsRow) : DeclarationRequest :=
  {
    repoId := row.repoId
    symbol := match row.symbol with
      | some symbol => symbol
      | none => ""
    resolution := row.resolution
    file := if row.resolution == "auto" then none else some row.file
  }

def declarationRequests (grammarRows : Array GrammarSemanticsRow)
    (implementationRows : Array ImplementationSemanticsRow)
    (evidenceRows : Array EvidenceSemanticsRow) : Array DeclarationRequest :=
  (grammarRows.map grammarRequest) ++ (implementationRows.map implementationRequest) ++
    (evidenceRows.map evidenceRequest)

def optionTextOrError (value : Option String) (message : String) : Except String String :=
  match value with
  | some contents => return contents
  | none => throw message

def optionNatOrError (value : Option Nat) (message : String) : Except String Nat :=
  match value with
  | some contents => return contents
  | none => throw message

def resolvedGrammarRow (scans : Array RepoScan) (row : GrammarSemanticsRow) :
    Except String (Array String) := do
  let mut kind := row.kind
  let mut file := row.file
  let mut line := row.line
  if row.resolution == "auto" then
    match resolveDeclaration scans (grammarRequest row) with
    | none => throw s!"Could not resolve grammar declaration in {row.repoId}"
    | some declaration =>
        kind := some declaration.kind
        file := some declaration.path
        line := some declaration.line
  else
    let fileText ← optionTextOrError file "missing grammar file for override"
    let lineNumber ← optionNatOrError line "missing grammar line for override"
    verifyOverrideReference scans row.repoId fileText lineNumber
      s!"grammar override {row.logicId}/{row.repoId}"
  let kindText ← optionTextOrError kind "missing grammar kind"
  let fileText ← optionTextOrError file "missing grammar file"
  let lineNumber ← optionNatOrError line "missing grammar line"
  return #[
    sqlQuote row.logicId, sqlQuote row.repoId, sqlQuote row.label, sqlQuote row.symbol,
    optionalTextSql row.declarationSymbol, sqlQuote kindText, sqlQuote fileText,
    toString lineNumber, sqlQuote row.gist, optionalTextSql row.status, sqlQuote row.resolution
  ]

def resolvedImplementationRow (scans : Array RepoScan) (row : ImplementationSemanticsRow) :
    Except String (Array String) := do
  let mut file := row.file
  let mut line := row.line
  if row.resolution == "auto" then
    match resolveDeclaration scans (implementationRequest row) with
    | none => throw s!"Could not resolve implementation declaration in {row.repoId}"
    | some declaration =>
        file := some declaration.path
        line := some declaration.line
  else
    let fileText ← optionTextOrError file "missing implementation file for override"
    let lineNumber ← optionNatOrError line "missing implementation line for override"
    verifyOverrideReference scans row.repoId fileText lineNumber
      s!"implementation override {row.logicLabel}/{row.repoId}"
  let fileText ← optionTextOrError file "missing implementation file"
  let lineNumber ← optionNatOrError line "missing implementation line"
  return #[
    sqlQuote row.logicLabel, sqlQuote row.repoId, optionalTextSql row.symbol,
    sqlQuote fileText, toString lineNumber, sqlQuote row.status, optionalTextSql row.note,
    sqlQuote row.resolution
  ]

def resolvedEvidenceRow (scans : Array RepoScan) (row : EvidenceSemanticsRow) :
    Except String (Array String) := do
  let mut repoId := row.repoId
  let mut file := row.file
  let mut line := row.line
  if row.resolution == "auto" then
    match resolveDeclaration scans (evidenceRequest row) with
    | none => throw s!"Could not resolve evidence declaration in {row.repoId}"
    | some declaration =>
        repoId := declaration.repo
        file := declaration.path
        line := declaration.line
  else
    verifyOverrideReference scans row.repoId row.file row.line
      s!"evidence override {row.relationKind} {row.fromLabel}→{row.toLabel}"
  return #[
    sqlQuote row.relationKind, sqlQuote row.fromLabel, sqlQuote row.toLabel,
    sqlQuote repoId, sqlQuote file, toString line, optionalNatSql row.definitionOnly,
    optionalTextSql row.symbol, sqlQuote row.resolution
  ]

def optionalStringKey (value : Option String) : String :=
  match value with
  | some contents => contents
  | none => ""

def optionalNatKey (value : Option Nat) : String :=
  match value with
  | some contents => toString contents
  | none => ""

def grammarSortKey (row : GrammarSemanticsRow) : String :=
  csvSortKey #[
    row.logicId, row.repoId, row.label, row.symbol, optionalStringKey row.declarationSymbol,
    optionalStringKey row.kind, optionalStringKey row.file, optionalNatKey row.line,
    row.gist, optionalStringKey row.status, row.resolution
  ]

def implementationSortKey (row : ImplementationSemanticsRow) : String :=
  csvSortKey #[
    row.logicLabel, row.repoId, optionalStringKey row.symbol, optionalStringKey row.file,
    optionalNatKey row.line, row.status, optionalStringKey row.note, row.resolution
  ]

def evidenceSortKey (row : EvidenceSemanticsRow) : String :=
  csvSortKey #[
    row.relationKind, row.fromLabel, row.toLabel, row.repoId, row.file, toString row.line,
    optionalNatKey row.definitionOnly, optionalStringKey row.symbol, row.resolution
  ]

def resolvedInsertSql (tableName : String) (columns : List String)
    (rows : Array (Array String)) : String :=
  insertMany tableName columns (rows.map (fun row => sqlRow row))

/-- Generate the three single-table semantic projections directly from parsed rows. -/
def writeResolvedDeclarationMigrations (scans : Array RepoScan)
    (outputDirectory : System.FilePath) (grammarRows : Array GrammarSemanticsRow)
    (implementationRows : Array ImplementationSemanticsRow)
    (evidenceRows : Array EvidenceSemanticsRow) : IO Unit := do
  let mut grammarValues := #[]
  for row in sortByKey grammarRows grammarSortKey do
    match resolvedGrammarRow scans row with
    | .error message => throw (.userError s!"Invalid grammar row: {message}")
    | .ok values => grammarValues := grammarValues.push values
  let mut implementationValues := #[]
  for row in sortByKey implementationRows implementationSortKey do
    match resolvedImplementationRow scans row with
    | .error message => throw (.userError s!"Invalid implementation row: {message}")
    | .ok values => implementationValues := implementationValues.push values
  let mut evidenceValues := #[]
  for row in sortByKey evidenceRows evidenceSortKey do
    match resolvedEvidenceRow scans row with
    | .error message => throw (.userError s!"Invalid evidence row: {message}")
    | .ok values => evidenceValues := evidenceValues.push values
  let migrations := #[
    sqlMigration "041-generated-grammars.sql" enhancementHeader
      (resolvedInsertSql "grammars"
        ["logic_id", "repo_id", "label", "symbol", "declaration_symbol", "kind", "file",
          "line", "gist", "status", "resolution"] grammarValues),
    sqlMigration "042-generated-implementations.sql" enhancementHeader
      (resolvedInsertSql "implementations"
        ["logic_label", "repo_id", "symbol", "file", "line", "status", "note", "resolution"]
        implementationValues),
    sqlMigration "043-generated-evidence.sql" enhancementHeader
      (resolvedInsertSql "evidence"
        ["relation_kind", "relation_from_label", "relation_to_label", "repo_id", "file",
          "line", "definition_only", "symbol", "resolution"] evidenceValues)
  ]
  writeSqlMigrations outputDirectory migrations declarationMigrationAllowlist

end CatalogueCreator
