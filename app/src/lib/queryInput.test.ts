import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, it } from 'node:test'

import { MAX_LIST_PAGE, parseListPageParam, sanitizeSlugQueryValue } from './queryInput'

const here = path.dirname(fileURLToPath(import.meta.url))
const srcRoot = path.join(here, '..')

describe('parseListPageParam', () => {
  it('defaults invalid and injection-like page values to 1', () => {
    assert.equal(parseListPageParam(undefined), 1)
    assert.equal(parseListPageParam(''), 1)
    assert.equal(parseListPageParam('abc'), 1)
    assert.equal(parseListPageParam("1; DROP TABLE pages--"), 1)
    assert.equal(parseListPageParam('1 OR 1=1'), 1)
    assert.equal(parseListPageParam('-5'), 1)
  })

  it('accepts bounded positive integers', () => {
    assert.equal(parseListPageParam('3'), 3)
    assert.equal(parseListPageParam(' 12 '), 12)
    assert.equal(parseListPageParam(String(MAX_LIST_PAGE + 999)), MAX_LIST_PAGE)
  })
})

describe('sanitizeSlugQueryValue', () => {
  it('rejects classic SQL injection probes in slug query values', () => {
    const probes = [
      "' OR '1'='1",
      "x'; DROP TABLE users;--",
      'foo--bar',
      'union select null',
      '1; DELETE FROM posts',
      "a'||'b",
    ]
    for (const probe of probes) {
      assert.equal(sanitizeSlugQueryValue(probe), null, `expected reject: ${probe}`)
    }
  })

  it('allows normal CMS slugs including Thai', () => {
    assert.equal(sanitizeSlugQueryValue('telepharmacy'), 'telepharmacy')
    assert.equal(sanitizeSlugQueryValue('health-mall'), 'health-mall')
    assert.equal(sanitizeSlugQueryValue(encodeURIComponent('สุขภาพ')), 'สุขภาพ')
  })

  it('rejects null bytes and oversize values', () => {
    assert.equal(sanitizeSlugQueryValue('tele\0pharmacy'), null)
    assert.equal(sanitizeSlugQueryValue('a'.repeat(300)), null)
  })
})

describe('source SQL injection surface (static audit)', () => {
  const risky =
    /sql\.raw\s*\(|\.unsafe\s*\(|['"]\s*SELECT\s+.*\$\{|['"]\s*INSERT\s+.*\$\{|['"]\s*UPDATE\s+.*\$\{|['"]\s*DELETE\s+.*\$\{/i

  function walk(dir: string, out: string[] = []): string[] {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name)
      const st = statSync(full)
      if (st.isDirectory()) {
        if (name === 'migrations') continue
        walk(full, out)
      } else if (/\.(ts|tsx)$/.test(name) && !name.endsWith('.test.ts')) {
        out.push(full)
      }
    }
    return out
  }

  it('app/src has no sql.raw / string-built SQL outside migrations', () => {
    const files = walk(srcRoot)
    const hits: string[] = []
    for (const file of files) {
      const text = readFileSync(file, 'utf8')
      if (risky.test(text)) hits.push(path.relative(srcRoot, file))
    }
    assert.deepEqual(hits, [])
  })
})