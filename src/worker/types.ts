import type { AuthUser } from '../shared/types';

export interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  APP_NAME?: string;
  SESSION_TTL_HOURS?: string;
}

export interface AppVariables {
  user: AuthUser | null;
}

export interface AppBindings {
  Bindings: Env;
  Variables: AppVariables;
}
