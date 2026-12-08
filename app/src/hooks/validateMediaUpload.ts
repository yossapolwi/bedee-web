import type { CollectionBeforeValidateHook } from 'payload'

import {
  isAllowedMediaMimeType,
  MAX_MEDIA_FILE_BYTES,
  MAX_MEDIA_FILE_MB,
} from '@/lib/mediaUploadPolicy'

export const validateMediaUpload: CollectionBeforeValidateHook = async ({
  data,
  operation,
  req,
}) => {
  if (operation !== 'create' && operation !== 'update') return data

  const mimeFromData = typeof data?.mimeType === 'string' ? data.mimeType : null
  const mimeFromFile = req.file?.mimetype || null
  const mime = mimeFromData || mimeFromFile

  if (mime && !isAllowedMediaMimeType(mime)) {
    throw new Error(
      `File type not allowed (${mime}). Use JPEG, PNG, WebP, GIF, AVIF, or HEIC — SVG is not permitted.`,
    )
  }

  const sizeFromData = typeof data?.filesize === 'number' ? data.filesize : null
  const sizeFromFile = typeof req.file?.size === 'number' ? req.file.size : null
  const filesize = sizeFromData ?? sizeFromFile

  if (filesize != null && filesize > MAX_MEDIA_FILE_BYTES) {
    throw new Error(`File too large (max ${MAX_MEDIA_FILE_MB} MB).`)
  }

  return data
}