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
  let g1Status ← sqlTextCell row 6 "g1_status"
  let g2Status ← sqlTextCell row 7 "g2_status"
  let noLeanImplementation ← sqlOptionalNatCell row 8 "no_lean_implementation"
  let notes ← sqlOptionalTextCell row 9 "notes"
  let description ← sqlTextCell row 10 "description"
  let differences ← sqlTextCell row 11 "differences"
  return #[
    label, subtitle, kind, language, familyId, essentiallyUndecidable,
    g1Status, g2Status, noLeanImplementation, notes, description, differences
  ]

def parseMatrixRepoCellSemanticsRow (row : Array String) : Except String (Array String) := do
  let logicLabel ← sqlTextCell row 0 "logic_label"
  let repoId ← sqlTextCell row 1 "repo_id"
  let status ← sqlOptionalTextCell row 2 "status"
  let note ← sqlOptionalTextCell row 3 "note"
  return #[logicLabel, repoId, status, note]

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
      "g1_status", "g2_status", "no_lean_implementation", "notes",
      "description", "differences"]
    parseLogicsRow
  let matrixCellSemanticsSql ← csvInsertSql inputDirectory "matrix_repo_cell_semantics"
    ["logic_label", "repo_id", "status", "note"] parseMatrixRepoCellSemanticsRow
  let worksSql ← worksInsertSql inputDirectory
  let relationsSql ← csvInsertSql inputDirectory "relations"
    ["kind", "status", "note", "from_label", "to_label", "strict", "strict_status"]
    parseRelationsRow
  let migration := sqlMigration "020-generated-human.sql" enhancementHeader
    (String.intercalate "\n"
      [categoriesSql, logicsSql, matrixCellSemanticsSql, worksSql, relationsSql] ++ "\n")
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

def resolvedGrammarRow (scans : Array RepoScan) (idDecls : Array (Nat × DeclRow))
    (row : GrammarSemanticsRow) : Except String (Array String) := do
  let mut kind := row.kind
  let mut declId : Option Nat := none
  let mut repoIdSql := sqlQuote row.repoId
  let mut fileSql := "NULL"
  let mut lineSql := "NULL"
  if row.resolution == "auto" then
    match resolveDeclarationId idDecls (grammarRequest row) with
    | none => throw s!"Could not resolve grammar declaration in {row.repoId}"
    | some (id, declaration) =>
        declId := some id
        kind := some declaration.kind
        -- Automatic rows carry no location of their own: repo_id/file/line
        -- stay NULL and are sourced from the declaration via decl_id.
        repoIdSql := "NULL"
  else
    let fileText ← optionTextOrError row.file "missing grammar file for override"
    let lineNumber ← optionNatOrError row.line "missing grammar line for override"
    verifyOverrideReference scans row.repoId fileText lineNumber
      s!"grammar override {row.logicLabel}/{row.repoId}"
    fileSql := sqlQuote fileText
    lineSql := toString lineNumber
  let kindText ← optionTextOrError kind "missing grammar kind"
  let declIdSql := match declId with
    | some id => toString id
    | none => "NULL"
  return #[
    sqlQuote row.logicLabel, repoIdSql, sqlQuote row.label, sqlQuote row.symbol,
    optionalTextSql row.declarationSymbol, sqlQuote kindText, fileSql,
    lineSql, sqlQuote row.gist, optionalTextSql row.status, sqlQuote row.resolution,
    declIdSql
  ]

def resolvedImplementationRow (scans : Array RepoScan) (idDecls : Array (Nat × DeclRow))
    (row : ImplementationSemanticsRow) : Except String (Array String) := do
  let mut declId : Option Nat := none
  let mut repoIdSql := sqlQuote row.repoId
  let mut fileSql := "NULL"
  let mut lineSql := "NULL"
  if row.resolution == "auto" then
    match resolveDeclarationId idDecls (implementationRequest row) with
    | none => throw s!"Could not resolve implementation declaration in {row.repoId}"
    | some (id, _) =>
        declId := some id
        -- Automatic rows carry no location of their own (see resolvedGrammarRow).
        repoIdSql := "NULL"
  else
    let fileText ← optionTextOrError row.file "missing implementation file for override"
    let lineNumber ← optionNatOrError row.line "missing implementation line for override"
    verifyOverrideReference scans row.repoId fileText lineNumber
      s!"implementation override {row.logicLabel}/{row.repoId}"
    fileSql := sqlQuote fileText
    lineSql := toString lineNumber
  let declIdSql := match declId with
    | some id => toString id
    | none => "NULL"
  return #[
    sqlQuote row.logicLabel, repoIdSql, optionalTextSql row.symbol,
    fileSql, lineSql, sqlQuote row.status, optionalTextSql row.note,
    sqlQuote row.resolution, declIdSql
  ]

def resolvedEvidenceRow (scans : Array RepoScan) (idDecls : Array (Nat × DeclRow))
    (row : EvidenceSemanticsRow) : Except String (Array String) := do
  let mut declId : Option Nat := none
  let mut repoIdSql := sqlQuote row.repoId
  let mut fileSql := sqlQuote row.file
  let mut lineSql := toString row.line
  if row.resolution == "auto" then
    match resolveDeclarationId idDecls (evidenceRequest row) with
    | none => throw s!"Could not resolve evidence declaration in {row.repoId}"
    | some (id, _) =>
        declId := some id
        -- Automatic rows carry no location of their own (see resolvedGrammarRow).
        repoIdSql := "NULL"
        fileSql := "NULL"
        lineSql := "NULL"
  else
    verifyOverrideReference scans row.repoId row.file row.line
      s!"evidence override {row.relationKind} {row.fromLabel}→{row.toLabel}"
  let declIdSql := match declId with
    | some id => toString id
    | none => "NULL"
  return #[
    sqlQuote row.relationKind, sqlQuote row.fromLabel, sqlQuote row.toLabel,
    repoIdSql, fileSql, lineSql, optionalNatSql row.definitionOnly,
    optionalTextSql row.symbol, sqlQuote row.resolution, declIdSql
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
    row.logicLabel, row.repoId, row.label, row.symbol, optionalStringKey row.declarationSymbol,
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
  let idDecls := declIdRows scans
  let mut grammarValues := #[]
  for row in sortByKey grammarRows grammarSortKey do
    match resolvedGrammarRow scans idDecls row with
    | .error message => throw (.userError s!"Invalid grammar row: {message}")
    | .ok values => grammarValues := grammarValues.push values
  let mut implementationValues := #[]
  for row in sortByKey implementationRows implementationSortKey do
    match resolvedImplementationRow scans idDecls row with
    | .error message => throw (.userError s!"Invalid implementation row: {message}")
    | .ok values => implementationValues := implementationValues.push values
  let mut evidenceValues := #[]
  for row in sortByKey evidenceRows evidenceSortKey do
    match resolvedEvidenceRow scans idDecls row with
    | .error message => throw (.userError s!"Invalid evidence row: {message}")
    | .ok values => evidenceValues := evidenceValues.push values
  let migrations := #[
    sqlMigration "041-generated-grammars.sql" enhancementHeader
      (resolvedInsertSql "grammars"
        ["logic_label", "repo_id", "label", "symbol", "declaration_symbol", "kind", "file",
          "line", "gist", "status", "resolution", "decl_id"] grammarValues),
    sqlMigration "042-generated-implementations.sql" enhancementHeader
      (resolvedInsertSql "implementations"
        ["logic_label", "repo_id", "symbol", "file", "line", "status", "note", "resolution",
          "decl_id"] implementationValues),
    sqlMigration "043-generated-evidence.sql" enhancementHeader
      (resolvedInsertSql "evidence"
        ["relation_kind", "relation_from_label", "relation_to_label", "repo_id", "file",
          "line", "definition_only", "symbol", "resolution", "decl_id"] evidenceValues)
  ]
  writeSqlMigrations outputDirectory migrations declarationMigrationAllowlist

end CatalogueCreator
