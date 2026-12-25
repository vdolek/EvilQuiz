/** The build the app comes from; a local build knows only its version. Dates are ISO 8601 in UTC. */
export interface BuildInfo {
  version: string;
  commit: string | null;
  committedAt: string | null;
  builtAt: string | null;
}

// Replaced by the build (vite.config.ts).
declare const __BUILD__: BuildInfo;

export const build = __BUILD__;
