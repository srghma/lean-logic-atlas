PRAGMA encoding = 'UTF-8';
PRAGMA foreign_keys = ON;
PRAGMA ignore_check_constraints = OFF;
PRAGMA trusted_schema = OFF;
PRAGMA cell_size_check = ON;

-- SQLite enum domains are inline CHECK constraints. Built-in functions keep
-- the migration portable; no connection-local custom functions are required.
CREATE TABLE categories (
  id TEXT NOT NULL PRIMARY KEY CHECK (length(id) > 0),
  label TEXT NOT NULL CHECK (length(label) > 0),
  description TEXT NOT NULL,
  cluster_id TEXT NOT NULL CHECK (cluster_id IN (
    'arithmetic', 'fol-sol-hol', 'modal-provability',
    'propositional-linear', 'temporal-manyvalued'
  )),
  UNIQUE (label),
  CHECK (
    id NOT GLOB '*[^ -~]*' AND id = lower(id) AND instr(id, ' ') = 0
    AND id = trim(id, char(9,10,11,12,13,32))
  ),
  CHECK (
    label = trim(label, char(9,10,11,12,13,32))
    AND description = trim(description, char(9,10,11,12,13,32))
    AND cluster_id NOT GLOB '*[^ -~]*' AND cluster_id = lower(cluster_id)
    AND instr(cluster_id, ' ') = 0
    AND cluster_id = trim(cluster_id, char(9,10,11,12,13,32))
  )
) STRICT, WITHOUT ROWID;

CREATE TABLE repos (
  id TEXT NOT NULL PRIMARY KEY CHECK (length(id) > 0),
  code_root TEXT NOT NULL CHECK (code_root IN (
    'CSwL', 'Foundation', 'Alc', 'Cslib', 'CslibFrontier', 'Manyvalued', 'RequestProject'
  )),
  remote_url TEXT NOT NULL CHECK (length(remote_url) > 0),
  branch TEXT NOT NULL CHECK (length(branch) > 0),
  commit_hash TEXT NOT NULL CHECK (length(commit_hash) > 0),
  total_lean_files INTEGER NOT NULL CHECK (total_lean_files >= 0),
  CHECK (id IN (
    'CSwL', 'Foundation', 'Foundation-pre-855', 'alc', 'cslib',
    'cslib-frontier', 'manyvalued', 'unity-of-logic'
  )),
  CHECK (
    id NOT GLOB '*[^ -~]*' AND code_root NOT GLOB '*[^ -~]*'
    AND instr(id, ' ') = 0 AND instr(code_root, ' ') = 0
    AND id = trim(id, char(9,10,11,12,13,32))
    AND code_root = trim(code_root, char(9,10,11,12,13,32))
  ),
  CHECK (
    remote_url = trim(remote_url, char(9,10,11,12,13,32))
    AND branch = trim(branch, char(9,10,11,12,13,32))
    AND commit_hash = trim(commit_hash, char(9,10,11,12,13,32))
  )
) STRICT, WITHOUT ROWID;

CREATE TABLE repo_files (
  repo_id TEXT NOT NULL REFERENCES repos(id) ON DELETE CASCADE,
  path TEXT NOT NULL CHECK (length(path) > 0),
  line_count INTEGER NOT NULL CHECK (line_count >= 0),
  is_logic INTEGER NOT NULL CHECK (is_logic IN (0, 1)),
  PRIMARY KEY (repo_id, path),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (path = trim(path, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

-- logic_file_count is derived, not stored twice.
CREATE VIEW repos_with_counts AS
SELECT
  r.id, r.code_root, r.remote_url, r.branch, r.commit_hash, r.total_lean_files,
  (SELECT count(*) FROM repo_files AS f WHERE f.repo_id = r.id AND f.is_logic = 1) AS logic_file_count
FROM repos AS r;

CREATE TABLE logics (
  label TEXT NOT NULL PRIMARY KEY CHECK (length(label) > 0),
  subtitle TEXT NOT NULL CHECK (length(subtitle) > 0),
  kind TEXT NOT NULL CHECK (kind IN (
    'logic', 'theory', 'calculus', 'proof-system', 'semantics',
    'framework', 'pedagogical', 'tool'
  )),
  language TEXT NOT NULL CHECK (language IN (
    'propositional', 'first-order', 'second-order', 'higher-order',
    'modal', 'temporal', 'linear', 'many-valued', 'arithmetic',
    'set-theory', 'type-theory', 'program', 'description', 'process', 'other'
  )),
  family_id TEXT NOT NULL REFERENCES categories(id),
  essentially_undecidable INTEGER CHECK (
    essentially_undecidable IS NULL OR essentially_undecidable IN (0, 1)
  ),
  -- Boolean applicability and its verification tier are separate facts.
  g1_applicable INTEGER CHECK (g1_applicable IS NULL OR g1_applicable IN (0, 1)),
  g1_status TEXT CHECK (g1_status IS NULL OR g1_status IN (
    'lean-verified', 'partial', 'literature-only', 'unverified', 'unsupported'
  )),
  g2_applicable INTEGER CHECK (g2_applicable IS NULL OR g2_applicable IN (0, 1)),
  g2_status TEXT CHECK (g2_status IS NULL OR g2_status IN (
    'lean-verified', 'partial', 'literature-only', 'unverified', 'unsupported'
  )),
  no_lean_implementation INTEGER CHECK (
    no_lean_implementation IS NULL OR no_lean_implementation IN (0, 1)
  ),
  notes TEXT,
  CHECK (
    (g1_applicable IS NULL AND g1_status IS NULL)
    OR (g1_applicable IS NOT NULL AND g1_status = 'lean-verified')
    OR (g1_applicable IS NULL AND g1_status IN ('literature-only', 'unverified'))
  ),
  CHECK (
    (g2_applicable IS NULL AND g2_status IS NULL)
    OR (g2_applicable IS NOT NULL AND g2_status = 'lean-verified')
    OR (g2_applicable IS NULL AND g2_status IN ('literature-only', 'unverified'))
  ),
  CHECK (
    label = trim(label, char(9,10,11,12,13,32))
    AND subtitle = trim(subtitle, char(9,10,11,12,13,32))
  ),
  CHECK (notes IS NULL OR notes = trim(notes, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

CREATE TABLE matrix_logics (
  id TEXT NOT NULL PRIMARY KEY CHECK (length(id) > 0),
  short_name TEXT NOT NULL CHECK (length(short_name) > 0),
  full_name TEXT NOT NULL CHECK (length(full_name) > 0),
  family_id TEXT NOT NULL REFERENCES categories(id),
  description TEXT NOT NULL,
  differences TEXT NOT NULL,
  logic_mapping_status TEXT NOT NULL CHECK (logic_mapping_status IN ('mapped', 'excluded')),
  UNIQUE (short_name),
  CHECK (
    id NOT GLOB '*[^ -~]*' AND id = lower(id) AND instr(id, ' ') = 0
    AND id = trim(id, char(9,10,11,12,13,32))
  ),
  CHECK (
    short_name = trim(short_name, char(9,10,11,12,13,32))
    AND full_name = trim(full_name, char(9,10,11,12,13,32))
    AND description = trim(description, char(9,10,11,12,13,32))
    AND differences = trim(differences, char(9,10,11,12,13,32))
  )
) STRICT, WITHOUT ROWID;

-- Explicit many-to-many coverage between matrix rows and catalog logic nodes.
-- This replaces the legacy hardcoded ID mapping in the TypeScript UI validator.
CREATE TABLE matrix_logic_nodes (
  matrix_id TEXT NOT NULL REFERENCES matrix_logics(id) ON DELETE CASCADE,
  logic_label TEXT NOT NULL REFERENCES logics(label)
    ON UPDATE CASCADE ON DELETE CASCADE,
  PRIMARY KEY (matrix_id, logic_label),
  CHECK (
    matrix_id NOT GLOB '*[^ -~]*' AND matrix_id = lower(matrix_id)
    AND instr(matrix_id, ' ') = 0
    AND matrix_id = trim(matrix_id, char(9,10,11,12,13,32))
  ),
  CHECK (logic_label = trim(logic_label, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

-- One row per source declaration. The view derives both qualified and short names.
CREATE TABLE declarations (
  repo_id TEXT NOT NULL,
  path TEXT NOT NULL,
  line INTEGER NOT NULL CHECK (line > 0),
  kind TEXT NOT NULL CHECK (kind IN (
    'inductive', 'structure', 'class', 'abbrev', 'def', 'theorem',
    'lemma', 'instance', 'opaque', 'axiom'
  )),
  name TEXT NOT NULL CHECK (length(name) > 0),
  namespace TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (repo_id, path, line, kind, name, namespace),
  FOREIGN KEY (repo_id, path) REFERENCES repo_files(repo_id, path) ON DELETE CASCADE,
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (path = trim(path, char(9,10,11,12,13,32))),
  CHECK (
    name = trim(name, char(9,10,11,12,13,32))
    AND instr(name, ' ') = 0
  ),
  CHECK (
    namespace = trim(namespace, char(9,10,11,12,13,32))
    AND instr(namespace, ' ') = 0
  )
) STRICT, WITHOUT ROWID;

CREATE VIEW declaration_names AS
SELECT
  repo_id, path, line, kind, namespace, name AS short_name,
  CASE WHEN namespace = '' THEN name ELSE namespace || '.' || name END AS qualified_name,
  CASE
    WHEN substr(name, 1, 7) = '_root_.' THEN name
    WHEN namespace = '' THEN name
    ELSE namespace || '.' || name
  END AS declaration_symbol
FROM declarations;

-- Human implementation metadata. Lean resolves automatic declaration rows;
-- explicit overrides retain their source location and resolution kind.
CREATE TABLE implementations (
  logic_label TEXT NOT NULL,
  repo_id TEXT NOT NULL,
  symbol TEXT,
  file TEXT NOT NULL CHECK (length(file) > 0),
  line INTEGER NOT NULL CHECK (line > 0),
  status TEXT NOT NULL CHECK (status IN (
    'verified', 'partial', 'unverified', 'pedagogical'
  )),
  note TEXT,
  resolution TEXT NOT NULL DEFAULT 'auto' CHECK (resolution IN (
    'auto', 'comment-block', 'anonymous-instance'
  )),
  CHECK (
    (resolution = 'auto' AND symbol IS NOT NULL AND length(symbol) > 0)
    OR (resolution <> 'auto' AND symbol IS NULL)
  ),
  PRIMARY KEY (logic_label, repo_id, file, line),
  FOREIGN KEY (logic_label) REFERENCES logics(label)
    ON UPDATE CASCADE ON DELETE CASCADE,
  FOREIGN KEY (repo_id, file) REFERENCES repo_files(repo_id, path) ON DELETE CASCADE,
  CHECK (logic_label = trim(logic_label, char(9,10,11,12,13,32))),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (file = trim(file, char(9,10,11,12,13,32))),
  CHECK (note IS NULL OR note = trim(note, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

-- Human status/note overrides. Presence is deliberately not stored here.
CREATE TABLE matrix_repo_cell_semantics (
  logic_id TEXT NOT NULL REFERENCES matrix_logics(id) ON DELETE CASCADE,
  repo_id TEXT NOT NULL REFERENCES repos(id) ON DELETE CASCADE,
  status TEXT CHECK (status IS NULL OR status IN (
    'complete', 'partial', 'todo', 'removed', 'pedagogical'
  )),
  note TEXT,
  PRIMARY KEY (logic_id, repo_id),
  CHECK (
    logic_id NOT GLOB '*[^ -~]*' AND logic_id = lower(logic_id) AND instr(logic_id, ' ') = 0
    AND logic_id = trim(logic_id, char(9,10,11,12,13,32))
  ),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (note IS NULL OR note = trim(note, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

-- Human repository directory paths. Matrix presence is derived by the server
-- from these rows and matrix_repo_cell_semantics.
CREATE TABLE matrix_repo_dirs (
  logic_id TEXT NOT NULL,
  repo_id TEXT NOT NULL,
  path TEXT NOT NULL CHECK (length(path) > 0),
  PRIMARY KEY (logic_id, repo_id, path),
  FOREIGN KEY (logic_id) REFERENCES matrix_logics(id) ON DELETE CASCADE,
  FOREIGN KEY (repo_id) REFERENCES repos(id) ON DELETE CASCADE,
  CHECK (
    logic_id NOT GLOB '*[^ -~]*' AND logic_id = lower(logic_id) AND instr(logic_id, ' ') = 0
    AND logic_id = trim(logic_id, char(9,10,11,12,13,32))
  ),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (path = trim(path, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

-- Human grammar metadata. Lean resolves automatic declaration rows;
-- doc, comment-block, and kind-drift rows retain explicit overrides.
CREATE TABLE grammars (
  logic_id TEXT NOT NULL,
  repo_id TEXT NOT NULL,
  label TEXT NOT NULL CHECK (length(label) > 0),
  symbol TEXT NOT NULL CHECK (length(symbol) > 0),
  declaration_symbol TEXT,
  kind TEXT NOT NULL CHECK (kind IN (
    'inductive', 'structure', 'class', 'abbrev', 'def', 'theorem',
    'lemma', 'instance', 'opaque', 'axiom', 'doc'
  )),
  file TEXT NOT NULL CHECK (length(file) > 0),
  line INTEGER NOT NULL CHECK (line > 0),
  gist TEXT NOT NULL,
  status TEXT CHECK (status IS NULL OR status IN (
    'complete', 'partial', 'todo', 'removed', 'pedagogical'
  )),
  resolution TEXT NOT NULL DEFAULT 'auto' CHECK (resolution IN (
    'auto', 'doc', 'comment-block', 'kind-drift'
  )),
  CHECK (
    (resolution = 'auto' AND declaration_symbol IS NOT NULL AND length(declaration_symbol) > 0)
    OR (resolution <> 'auto' AND declaration_symbol IS NULL)
  ),
  PRIMARY KEY (logic_id, repo_id, file, line, label, symbol),
  FOREIGN KEY (logic_id) REFERENCES matrix_logics(id) ON DELETE CASCADE,
  FOREIGN KEY (repo_id) REFERENCES repos(id) ON DELETE CASCADE,
  FOREIGN KEY (repo_id, file) REFERENCES repo_files(repo_id, path) ON DELETE CASCADE,
  CHECK (
    logic_id NOT GLOB '*[^ -~]*' AND logic_id = lower(logic_id) AND instr(logic_id, ' ') = 0
    AND logic_id = trim(logic_id, char(9,10,11,12,13,32))
  ),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (
    label = trim(label, char(9,10,11,12,13,32))
    AND symbol = trim(symbol, char(9,10,11,12,13,32))
    AND gist = trim(gist, char(9,10,11,12,13,32))
    AND file = trim(file, char(9,10,11,12,13,32))
  )
) STRICT, WITHOUT ROWID;

-- Relations use natural logic labels as endpoints. For weaker-than,
-- from_label is the weaker logic and to_label is the stronger logic.
CREATE TABLE relations (
  kind TEXT NOT NULL CHECK (kind IN (
    'equivalent', 'weaker-than', 'translation', 'glivenko-translation',
    'conservative-extension', 'axiomatic-extension', 'interpretation',
    'formulated-in', 'specialization', 'fragment-of', 'proof-calculus-for',
    'p-simulates', 'separates', 'provability-logic-of', 'assertion-language',
    'algebraic-classification', 'uses-predicates-over', 'captures'
  )),
  status TEXT NOT NULL CHECK (status IN (
    'lean-verified', 'partial', 'literature-only', 'unverified', 'unsupported'
  )),
  note TEXT NOT NULL CHECK (length(note) > 0),
  from_label TEXT NOT NULL,
  to_label TEXT NOT NULL,
  strict INTEGER NOT NULL DEFAULT 0 CHECK (typeof(strict) = 'integer' AND strict IN (0, 1)),
  strict_status TEXT CHECK (strict_status IS NULL OR strict_status IN (
    'lean-verified', 'partial', 'literature-only', 'unverified', 'unsupported'
  )),
  PRIMARY KEY (kind, from_label, to_label),
  FOREIGN KEY (from_label) REFERENCES logics(label) ON UPDATE CASCADE,
  FOREIGN KEY (to_label) REFERENCES logics(label) ON UPDATE CASCADE,
  CHECK (from_label <> to_label),
  CHECK (
    kind != 'glivenko-translation' OR
    (from_label = 'CPC / LK' AND to_label = 'IPC / LJ')
  ),
  CHECK (
    (kind = 'weaker-than' AND strict IN (0, 1))
    OR (kind <> 'weaker-than' AND strict = 0 AND strict_status IS NULL)
  ),
  CHECK (strict = 1 OR strict_status IS NULL),
  CHECK (
    from_label = trim(from_label, char(9,10,11,12,13,32))
    AND to_label = trim(to_label, char(9,10,11,12,13,32))
  ),
  CHECK (note = trim(note, char(9,10,11,12,13,32)))
) STRICT, WITHOUT ROWID;

CREATE TABLE works (
  id INTEGER NOT NULL PRIMARY KEY,
  author TEXT NOT NULL CHECK (length(author) > 0),
  work TEXT NOT NULL CHECK (length(work) > 0),
  year INTEGER NOT NULL CHECK (typeof(year) = 'integer' AND year > 0),
  UNIQUE (author, work, year),
  CHECK (
    author = trim(author, char(9,10,11,12,13,32))
    AND work = trim(work, char(9,10,11,12,13,32))
  )
) STRICT;

CREATE TABLE relation_citations (
  relation_kind TEXT NOT NULL,
  relation_from_label TEXT NOT NULL,
  relation_to_label TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('reference', 'strictness')),
  work_id INTEGER NOT NULL REFERENCES works(id),
  PRIMARY KEY (relation_kind, relation_from_label, relation_to_label, role),
  FOREIGN KEY (relation_kind, relation_from_label, relation_to_label)
    REFERENCES relations(kind, from_label, to_label)
    ON UPDATE CASCADE ON DELETE CASCADE
) STRICT, WITHOUT ROWID;

-- Ordered display components preserve free-text notes and multiple works without
-- duplicating their structured bibliography rows. Literal components may contain
-- intentional separator whitespace, so they are not trim-constrained.
CREATE TABLE relation_reference_parts (
  relation_kind TEXT NOT NULL,
  relation_from_label TEXT NOT NULL,
  relation_to_label TEXT NOT NULL,
  position INTEGER NOT NULL CHECK (position >= 0),
  work_id INTEGER REFERENCES works(id),
  text TEXT,
  PRIMARY KEY (relation_kind, relation_from_label, relation_to_label, position),
  FOREIGN KEY (relation_kind, relation_from_label, relation_to_label)
    REFERENCES relations(kind, from_label, to_label)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CHECK (
    (work_id IS NOT NULL AND text IS NULL)
    OR (work_id IS NULL AND text IS NOT NULL AND length(text) > 0)
  )
) STRICT, WITHOUT ROWID;

-- Human evidence metadata. Lean resolves automatic declaration rows;
-- complex references retain their source location and explicit resolution.
CREATE TABLE evidence (
  relation_kind TEXT NOT NULL,
  relation_from_label TEXT NOT NULL,
  relation_to_label TEXT NOT NULL,
  repo_id TEXT NOT NULL,
  file TEXT NOT NULL CHECK (length(file) > 0),
  line INTEGER NOT NULL CHECK (line > 0),
  definition_only INTEGER CHECK (definition_only IS NULL OR definition_only IN (0, 1)),
  symbol TEXT,
  resolution TEXT NOT NULL DEFAULT 'auto' CHECK (resolution IN (
    'auto', 'anonymous-instance', 'anonymous-instance-infer', 'block-comment',
    'line-comment', 'doc-comment', 'proof-step', 'command', 'other'
  )),
  PRIMARY KEY (
    relation_kind, relation_from_label, relation_to_label, repo_id, file, line
  ),
  FOREIGN KEY (relation_kind, relation_from_label, relation_to_label)
    REFERENCES relations(kind, from_label, to_label)
    ON UPDATE CASCADE ON DELETE CASCADE,
  FOREIGN KEY (repo_id, file) REFERENCES repo_files(repo_id, path) ON DELETE CASCADE,
  CHECK (
    relation_from_label = trim(relation_from_label, char(9,10,11,12,13,32))
    AND relation_to_label = trim(relation_to_label, char(9,10,11,12,13,32))
  ),
  CHECK (
    repo_id NOT GLOB '*[^ -~]*' AND instr(repo_id, ' ') = 0
    AND repo_id = trim(repo_id, char(9,10,11,12,13,32))
  ),
  CHECK (file = trim(file, char(9,10,11,12,13,32))),
  CHECK (symbol IS NULL OR symbol = trim(symbol, char(9,10,11,12,13,32))),
  CHECK (
    (resolution = 'auto' AND symbol IS NOT NULL AND length(symbol) > 0)
    OR (resolution <> 'auto' AND symbol IS NULL)
  )
) STRICT, WITHOUT ROWID;

CREATE INDEX idx_repo_files_logic ON repo_files(repo_id, is_logic);
CREATE INDEX idx_declarations_name ON declarations(repo_id, name);
CREATE INDEX idx_implementations_repo ON implementations(repo_id, logic_label);
CREATE INDEX idx_relations_endpoints ON relations(from_label, to_label);
CREATE INDEX idx_relation_citations_work ON relation_citations(work_id);
CREATE INDEX idx_reference_parts_work ON relation_reference_parts(work_id);
CREATE INDEX idx_evidence_repo ON evidence(repo_id, file, line);

-- Equivalence is symmetric. Preserve the stored orientation while preventing
-- both directions of the same semantic edge from being inserted.
CREATE UNIQUE INDEX idx_relations_equivalent_unordered
ON relations (min(from_label, to_label), max(from_label, to_label))
WHERE kind = 'equivalent';
