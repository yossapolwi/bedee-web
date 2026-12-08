import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin } from '../access/isEditorOrAdmin'
import { validateMediaUpload } from '../hooks/validateMediaUpload'
import { ALLOWED_MEDIA_MIME_TYPES, MAX_MEDIA_FILE_MB } from '../lib/mediaUploadPolicy'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Content',
    defaultColumns: ['filename', 'alt', 'caption'],
    description: `Raster images only (max ${MAX_MEDIA_FILE_MB} MB). SVG uploads are blocked.`,
  },
  access: { read: () => true, create: isEditorOrAdmin, update: isEditorOrAdmin, delete: isEditorOrAdmin },
  hooks: {
    beforeValidate: [validateMediaUpload],
  },
  upload: {
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 300 },
      { name: 'card', width: 768, height: 432 },
      { name: 'hero', width: 1920 },
    ],
    mimeTypes: [...ALLOWED_MEDIA_MIME_TYPES],
  },
  fields: [
    { name: 'alt', type: 'text', required: true, localized: true },
    { name: 'caption', type: 'text', localized: true },
    { name: 'wpAttachmentId', type: 'number', admin: { position: 'sidebar' } },
    {
      name: 'sourceUrl',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}
