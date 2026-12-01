export function isSafeAppRelativePath(path: string): boolean {
  if (!path.startsWith('/') || path.startsWith('//')) return false
  if (path.includes('\\') || path.includes('\0')) return false
  return true
}