import type { PageServerLoad } from './$types';
import { loadSqliteWebPayload } from '../lib/server/sqlite-web-payload';

export const load: PageServerLoad = () => loadSqliteWebPayload();
