export const MAX_MEDIA_FILE_BYTES = 12 * 1024 * 1024

export const ALLOWED_MEDIA_MIME_TYPES = [
  'image/avif',
  'image/gif',
  'image/heic',
  'image/heif',
  'image/jpeg',
  'image/png',
  'image/webp',
] as const

const allowedMimeSet = new Set<string>(ALLOWED_MEDIA_MIME_TYPES)

export function isAllowedMediaMimeType(mimeType: string): boolean {
  return allowedMimeSet.has(mimeType.toLowerCase())
}

export const MAX_MEDIA_FILE_MB = MAX_MEDIA_FILE_BYTES / (1024 * 1024)