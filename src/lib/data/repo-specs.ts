import { REPO_ROOT_PATHS } from '../../config';
import type { RepoId } from './types';

export interface RepoSpec {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	logicTargets: string[];
	/** Exact files to index without recursively scanning their sibling directories. */
	logicFiles?: string[];
}

const FOUNDATION_TARGETS = [
	'Foundation/Logic',
	'Foundation/Propositional',
	'Foundation/FirstOrder',
	'Foundation/SecondOrder',
	'Foundation/ProvabilityLogic'
];

const FOUNDATION_PRE_855_TARGETS = [
	'Foundation/Logic',
	'Foundation/Propositional',
	'Foundation/FirstOrder',
	'Foundation/SecondOrder',
	'Foundation/LinearLogic',
	'Foundation/Semantics/CoherenceSpace'
];

export const REPO_SPECS: RepoSpec[] = [
	{
		id: 'CSwL',
		rootPath: REPO_ROOT_PATHS.CSwL,
		codeRoot: 'CSwL',
		logicTargets: ['CSwL/Logic', 'CSwL/ModelChecking.lean', 'CSwL/SeaBattle.lean']
	},
	{
		id: 'Foundation',
		rootPath: REPO_ROOT_PATHS.Foundation,
		codeRoot: 'Foundation',
		logicTargets: FOUNDATION_TARGETS
	},
	{
		id: 'Foundation-pre-855',
		rootPath: REPO_ROOT_PATHS['Foundation-pre-855'],
		codeRoot: 'Foundation',
		logicTargets: FOUNDATION_PRE_855_TARGETS
	},
	{
		id: 'alc',
		rootPath: REPO_ROOT_PATHS.alc,
		codeRoot: 'Alc',
		logicTargets: ['Alc']
	},
	{
		id: 'cslib',
		rootPath: REPO_ROOT_PATHS.cslib,
		codeRoot: 'Cslib',
		logicTargets: ['Cslib/Logics', 'Cslib/Foundations/Logic'],
		logicFiles: [
			'Cslib/Languages/CCS/Basic.lean',
			'Cslib/Languages/CombinatoryLogic/Defs.lean',
			'Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/Basic.lean',
			'Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean',
			'Cslib/Languages/StatefulProcesses/Basic.lean',
			'Cslib/Languages/Mech/Choreography/Basic.lean',
			'Cslib/Foundations/RelationAlgebra/Basic.lean'
		]
	},
	{
		id: 'cslib-frontier',
		rootPath: REPO_ROOT_PATHS['cslib-frontier'],
		codeRoot: 'CslibFrontier',
		logicTargets: [
			'CslibFrontier/Logics',
			'CslibFrontier/Foundations/Logic',
			'CslibFrontier/DataStructure/StateTransition/Hoare.lean',
			'CslibFrontier/DataStructure/StateTransition/CostHoare.lean',
			'CslibFrontier/DataStructure/StateTransition/WP.lean',
			'CslibFrontier/Computability/Program/WP.lean'
		],
		logicFiles: [
			'CslibFrontier/Computability/Languages/StarFree.lean',
			'CslibFrontier/Languages/LambdaCalculus/PureTypeSystem/Syntax.lean',
			'CslibFrontier/Languages/Imp/Syntax.lean',
			'CslibFrontier/Languages/SQL/Expr.lean',
			'CslibFrontier/Languages/CombinatoryLogic/PartialCombinatoryAlgebra.lean',
			'CslibFrontier/Languages/Probabilistic/OracleComp.lean',
			'CslibFrontier/Foundations/TermRewriting/CriticalPair.lean',
			'CslibFrontier/Computability/Complexity/Classes/P.lean',
			'CslibFrontier/Computability/Complexity/Classes/NP.lean',
			'CslibFrontier/Computability/Complexity/Classes/LogSpace.lean',
			'CslibFrontier/Computability/Complexity/Classes/PH.lean',
			'CslibFrontier/Computability/Complexity/Classes/Space.lean'
		]
	},
	{
		id: 'manyvalued',
		rootPath: REPO_ROOT_PATHS.manyvalued,
		codeRoot: 'Manyvalued',
		logicTargets: ['Manyvalued/Logics']
	},
	{
		id: 'unity-of-logic',
		rootPath: REPO_ROOT_PATHS['unity-of-logic'],
		codeRoot: 'RequestProject',
		logicTargets: [
			'RequestProject/Logics/Formulas.lean',
			'RequestProject/Logics/Calculi.lean',
			'RequestProject/Logics/Translations.lean',
			'RequestProject/Logics/Diagram.lean',
			'RequestProject/Relevance',
			'RequestProject/Semantics'
		]
	}
];
