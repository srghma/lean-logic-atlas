import CatalogueCreator

def main : IO Unit := do
  let dataDirectory : System.FilePath := "data"
  let migrationDirectory : System.FilePath := "migrations"
  IO.FS.createDirAll migrationDirectory
  let grammarRows ← CatalogueCreator.readGrammarSemantics dataDirectory
  let implementationRows ← CatalogueCreator.readImplementationSemantics dataDirectory
  let evidenceRows ← CatalogueCreator.readEvidenceSemantics dataDirectory
  let requests := CatalogueCreator.declarationRequests grammarRows implementationRows evidenceRows
  let references ← CatalogueCreator.getReferencedFiles dataDirectory
  let scans ← CatalogueCreator.writeRepoMigrations migrationDirectory references requests
  CatalogueCreator.writeDirectHumanMigration dataDirectory migrationDirectory
  let (workCount, referenceCount) ←
    CatalogueCreator.writeBibliographyMigrations dataDirectory migrationDirectory
  CatalogueCreator.writeResolvedDeclarationMigrations scans migrationDirectory grammarRows
    implementationRows evidenceRows
  IO.println s!"Wrote generated repository migrations in migrations/ ({scans.size} repositories)"
  IO.println "Wrote one generated migration for flat human inputs"
  IO.println s!"Wrote generated bibliography migrations ({workCount} works, {referenceCount} relations)"
  IO.println s!"Wrote generated semantic migrations ({grammarRows.size} grammars, {implementationRows.size} implementations, {evidenceRows.size} evidence rows)"
  IO.println "Human-maintained CSV and JSONL inputs are unchanged"
  -- Build the SQLite database from migrations
  let dbPath : System.FilePath := ".catalogue/catalogue.db"
  IO.FS.createDirAll ".catalogue"
  CatalogueCreator.buildDatabase migrationDirectory dbPath
  -- Export JSON from the database
  let outputDir : System.FilePath := ".catalogue/export"
  CatalogueCreator.exportCatalogue dbPath outputDir
  -- Validate the database
  let valid ← CatalogueCreator.validateDatabase dbPath
  if !valid then
    throw (IO.userError "Database validation failed")
  -- Run catalog validation
  let validationResult ← CatalogueCreator.validateCatalog dbPath dataDirectory
  if validationResult.hasErrors then
    throw (IO.userError "Catalog validation failed with errors")
  IO.println "Pipeline complete"
