import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const appRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: appRoot, stdio: 'inherit' })
  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

// payload-types.ts is gitignored; Vercel clones do not include it, so types must be generated before `next build` typechecking.
run('npm', ['run', 'generate:types'])

run('next', ['build'])