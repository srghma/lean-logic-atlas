import CatalogueCreator.Csv

namespace CatalogueCreator

/-! Input discovery for repository scanning. Human CSV inputs are preserved. -/

def evidenceReferenceRow (row : Array String) : Except String (String × String) := do
  return ((← csvCell row 3 "repo_id"), (← csvCell row 4 "file"))

def readEvidenceReferences (directory : System.FilePath) : IO (Array (String × String)) := do
  let path := directory / "evidence.csv"
  let rows ← readCsvTable path
    ["relation_kind", "relation_from_label", "relation_to_label", "repo_id", "file", "line", "definition_only", "symbol", "resolution"]
  let mut result := #[]
  for row in rows do
    match evidenceReferenceRow row with
    | .error message => throw (.userError s!"Invalid evidence reference in {path}: {message}")
    | .ok reference =>
        if !result.contains reference then result := result.push reference
  return result

def getReferencedFiles (directory : System.FilePath) : IO (Array (String × String)) :=
  readEvidenceReferences directory

end CatalogueCreator
