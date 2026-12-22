/**
 * Global site availability toggle.
 *
 * Flip DEFAULT_SITE_ON_HOLD to `false` (or set MAINTENANCE_MODE=false in env)
 * to restore the full Nirvana Kitchen website without deleting any source files.
 */
const DEFAULT_SITE_ON_HOLD = true

export const SITE_ON_HOLD =
  process.env.MAINTENANCE_MODE === 'false'
    ? false
    : process.env.MAINTENANCE_MODE === 'true'
      ? true
      : DEFAULT_SITE_ON_HOLD
