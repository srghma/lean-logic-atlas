import Std

namespace CatalogueCreator

/-! Minimal RFC-4180-style CSV input for flat human-maintained tables. -/

inductive CsvState where
  | start
  | unquoted
  | quoted
  | quoteClosed

def csvFinishRow (rows : Array (Array String)) (row : Array String) (field : String) :
    Array (Array String) :=
  rows.push (row.push field)

partial def parseCsvGo (chars : List Char) (state : CsvState)
    (rows : Array (Array String)) (row : Array String) (field : String) :
    Except String (Array (Array String)) :=
  match chars with
  | [] =>
      match state with
      | .quoted => throw "unterminated quoted CSV field"
      | _ =>
          let finished := csvFinishRow rows row field
          return finished.filter (fun row => row.size != 1 || !(row[0]!.isEmpty))
  | '\r' :: '\n' :: rest =>
      match state with
      | .quoted => parseCsvGo rest .quoted rows row (field ++ "\r\n")
      | _ => parseCsvGo rest .start (csvFinishRow rows row field) #[] ""
  | '\r' :: rest =>
      match state with
      | .quoted => parseCsvGo rest .quoted rows row (field ++ "\r")
      | _ => parseCsvGo rest .start (csvFinishRow rows row field) #[] ""
  | '\n' :: rest =>
      match state with
      | .quoted => parseCsvGo rest .quoted rows row (field ++ "\n")
      | _ => parseCsvGo rest .start (csvFinishRow rows row field) #[] ""
  | char :: rest =>
      match state with
      | .start =>
          if char == ',' then
            parseCsvGo rest .start rows (row.push "") ""
          else if char == '"' then
            parseCsvGo rest .quoted rows row ""
          else
            parseCsvGo rest .unquoted rows row (String.ofList [char])
      | .unquoted =>
          if char == ',' then
            parseCsvGo rest .start rows (row.push field) ""
          else if char == '"' then
            throw "unexpected quote in unquoted CSV field"
          else
            parseCsvGo rest .unquoted rows row (field ++ String.ofList [char])
      | .quoted =>
          if char == '"' then
            parseCsvGo rest .quoteClosed rows row field
          else
            parseCsvGo rest .quoted rows row (field ++ String.ofList [char])
      | .quoteClosed =>
          if char == ',' then
            parseCsvGo rest .start rows (row.push field) ""
          else if char == '"' then
            parseCsvGo rest .quoted rows row (field ++ "\"")
          else
            throw "unexpected character after closing CSV quote"

def parseCsv (raw : String) : Except String (Array (Array String)) :=
  parseCsvGo raw.toList .start #[] #[] ""

def csvDataRows (rows : Array (Array String)) : Array (Array String) := Id.run do
  let mut result := #[]
  for index in *...rows.size do
    if index > 0 then result := result.push rows[index]!
  return result

def csvRowsWithHeader (rows : Array (Array String)) (expected : List String) :
    Except String (Array (Array String)) := do
  if rows.isEmpty then throw "CSV input is empty"
  if rows[0]! != expected.toArray then throw "CSV header does not match expected columns"
  return csvDataRows rows

def readCsvTable (path : System.FilePath) (expected : List String) :
    IO (Array (Array String)) := do
  let raw ← IO.FS.readFile path
  match parseCsv raw with
  | .error message => throw (.userError s!"Could not parse CSV {path}: {message}")
  | .ok rows =>
      match csvRowsWithHeader rows expected with
      | .error message => throw (.userError s!"Invalid CSV header in {path}: {message}")
      | .ok data => return data

def csvCell (row : Array String) (index : Nat) (name : String) : Except String String := do
  if index >= row.size then throw s!"missing CSV column: {name}"
  return row[index]!

def csvNatCell (row : Array String) (index : Nat) (name : String) : Except String Nat := do
  let contents ← csvCell row index name
  match contents.toNat? with
  | some value => return value
  | none => throw s!"invalid natural number in CSV column {name}: {contents}"

def csvOptionalStringCell (row : Array String) (index : Nat) (name : String) :
    Except String (Option String) := do
  let contents ← csvCell row index name
  if contents.isEmpty then return none
  else return some contents

def csvOptionalNatCell (row : Array String) (index : Nat) (name : String) :
    Except String (Option Nat) := do
  let contents ← csvCell row index name
  if contents.isEmpty then return none
  else
    match contents.toNat? with
    | some value => return some value
    | none => throw s!"invalid natural number in CSV column {name}: {contents}"

end CatalogueCreator
