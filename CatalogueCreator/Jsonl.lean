import Std
import Lean.Data.Json

namespace CatalogueCreator

/-! Small JSONL input helpers. Each non-empty line is one JSON object. -/

def jsonStringField (row : Lean.Json) (key : String) : Except String String := do
  let value ← row.getObjVal? key
  value.getStr?

def jsonNatField (row : Lean.Json) (key : String) : Except String Nat := do
  let value ← row.getObjVal? key
  value.getNat?

def jsonOptionalField (row : Lean.Json) (key : String) : Except String (Option Lean.Json) := do
  let object ← row.getObj?
  match object.get? key with
  | none => return none
  | some value =>
      if value.isNull then return none
      else return some value

def jsonOptionalStringField (row : Lean.Json) (key : String) : Except String (Option String) := do
  let value ← jsonOptionalField row key
  match value with
  | none => return none
  | some contents => return some (← contents.getStr?)

def jsonOptionalNatField (row : Lean.Json) (key : String) : Except String (Option Nat) := do
  let value ← jsonOptionalField row key
  match value with
  | none => return none
  | some contents => return some (← contents.getNat?)

def readJsonl (path : System.FilePath) : IO (Array Lean.Json) := do
  let raw ← IO.FS.readFile path
  let mut rows := #[]
  let mut lineNumber := 0
  for line in raw.splitOn "\n" do
    lineNumber := lineNumber + 1
    let clean := match line.splitOn "\r" with
      | first :: _ => first
      | [] => line
    if (String.Internal.trim clean).isEmpty then
      continue
    match Lean.Json.parse clean with
    | .error message =>
        throw (.userError s!"Could not parse JSONL {path} at line {lineNumber}: {message}")
    | .ok value => rows := rows.push value
  return rows

end CatalogueCreator
