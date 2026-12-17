import { realpathSync } from 'node:fs'

// Canonical paths keep the Windows junction and the Vite optimizer cache aligned.
process.chdir(realpathSync(process.cwd()))
await import('../node_modules/vite/bin/vite.js')
