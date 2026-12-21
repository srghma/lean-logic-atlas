import SQLite
import CatalogueCreator.Basic

namespace CatalogueCreator

open SQLite

/-- Execute a SQL string against a database connection. -/
def execSql (db : SQLite) (sql : String) : IO Unit :=
  db.exec sql

/-- Execute a SQL file against a database connection. -/
def execSqlFile (db : SQLite) (path : System.FilePath) : IO Unit := do
  let content ← IO.FS.readFile path
  db.exec content

/-- Build the catalogue database from all SQL migration files. -/
def buildDatabase (migrationsDir dbPath : System.FilePath) : IO Unit := do
  if ← dbPath.pathExists then
    IO.FS.removeFile dbPath
  match dbPath.parent with
  | some parent => IO.FS.createDirAll parent
  | none => pure ()
  let db ← SQLite.open dbPath
  -- Enforce foreign keys during migration application so violations fail
  -- at the offending INSERT rather than only at final validation.
  db.exec "PRAGMA foreign_keys = ON;"
  let schemaPath := migrationsDir / "000-schema.sql"
  execSqlFile db schemaPath
  let migrations := [
    "010-generated-repos.sql",
    "011-generated-repo_files.sql",
    "012-generated-declarations.sql",
    "020-generated-human.sql",
    "034-generated-relation_citations.sql",
    "035-generated-relation_reference_parts.sql",
    "041-generated-grammars.sql",
    "042-generated-implementations.sql",
    "043-generated-evidence.sql"
  ]
  for migration in migrations do
    let path := migrationsDir / migration
    if ← path.pathExists then
      execSqlFile db path
    else
      throw (IO.userError s!"Missing migration: {path}")
  db.exec "PRAGMA user_version=1"
  IO.println s!"Database built at {dbPath}"

/-- Query a single string value from the database. -/
def queryScalarText (db : SQLite) (sql : String) : IO String := do
  let stmt ← db.prepare sql
  if ← stmt.step then
    stmt.columnText 0
  else
    throw (IO.userError s!"Query returned no rows: {sql}")

/-- Query a single integer value from the database. -/
def queryScalarInt (db : SQLite) (sql : String) : IO Int32 := do
  let stmt ← db.prepare sql
  if ← stmt.step then
    stmt.columnInt 0
  else
    throw (IO.userError s!"Query returned no rows: {sql}")

/-- Query all rows, returning each row as a list of column values. -/
def queryRows (db : SQLite) (sql : String) : IO (List (List String)) := do
  let stmt ← db.prepare sql
  let count := stmt.columnCount.toNat
  let mut rows : List (List String) := []
  while ← stmt.step do
    let mut row : List String := []
    for i in List.range count do
      let val ← stmt.columnText (Int32.ofNat i)
      row := val :: row
    rows := row.reverse :: rows
  return rows.reverse

/-- Escape a string for JSON output. -/
def jsonEscape (s : String) : String :=
  let s1 := s.replace "\\" "\\\\"
  let s2 := s1.replace "\"" "\\\""
  let s3 := s2.replace "\n" "\\n"
  let s4 := s3.replace "\r" "\\r"
  s4.replace "\t" "\\t"

/-- Build a JSON object from key-value pairs. -/
def jsonObject (pairs : List (String × String)) : String :=
  let fields := pairs.map (fun (k, v) => "\"" ++ k ++ "\":\"" ++ jsonEscape v ++ "\"")
  "{" ++ (String.intercalate "," fields) ++ "}"

/-- Export logics table to JSON array. -/
def exportLogics (db : SQLite) : IO String := do
  let rows ← queryRows db "SELECT label, subtitle, kind, language, family_id FROM logics ORDER BY label"
  let entries := rows.filterMap fun row =>
    match row with
    | [label, subtitle, kind, language, family] =>
      some (jsonObject [
        ("label", label),
        ("subtitle", subtitle),
        ("kind", kind),
        ("language", language),
        ("family", family)
      ])
    | _ => none
  return "[" ++ (String.intercalate "," entries) ++ "]"

/-- Export relations table to JSON array. -/
def exportRelations (db : SQLite) : IO String := do
  let rows ← queryRows db "SELECT kind, status, note, from_label, to_label, strict FROM relations ORDER BY kind, from_label, to_label"
  let entries := rows.filterMap fun row =>
    match row with
    | [kind, status, note, fromLabel, toLabel, strict] =>
      let fields := [
        ("kind", kind),
        ("status", status),
        ("note", note),
        ("from", fromLabel),
        ("to", toLabel)
      ]
      let fieldsJson := fields.map (fun (k, v) => "\"" ++ k ++ "\":\"" ++ jsonEscape v ++ "\"")
      let strictJson := "\"strict\":" ++ strict
      some ("{" ++ (String.intercalate "," (fieldsJson ++ [strictJson])) ++ "}")
    | _ => none
  return "[" ++ (String.intercalate "," entries) ++ "]"

/-- Export the full catalogue to JSON files. -/
def exportCatalogue (dbPath outputDir : System.FilePath) : IO Unit := do
  let db ← SQLite.open dbPath
  IO.FS.createDirAll outputDir
  let logicsJson ← exportLogics db
  IO.FS.writeFile (outputDir / "logics.json") logicsJson
  let relationsJson ← exportRelations db
  IO.FS.writeFile (outputDir / "relations.json") relationsJson
  IO.println s!"Exported catalogue to {outputDir}"

/-- Validate database consistency. Returns true if valid. -/
def validateDatabase (dbPath : System.FilePath) : IO Bool := do
  let db ← SQLite.open dbPath
  let integrity ← queryScalarText db "PRAGMA integrity_check"
  if integrity != "ok" then
    IO.println s!"Integrity check failed: {integrity}"
    return false
  let fkRows ← queryRows db "PRAGMA foreign_key_check"
  if !fkRows.isEmpty then
    IO.println s!"Foreign key violations: {fkRows.length} rows"
    return false
  let version ← queryScalarInt db "PRAGMA user_version"
  if version != 1 then
    IO.println s!"Expected user_version=1, found {version}"
    return false
  IO.println "Database validation passed"
  return true

end CatalogueCreator
