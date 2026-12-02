import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email', group: 'Admin', defaultColumns: ['email', 'role'] },
  access: {
    read: ({ req: { user }, id }) => {
      if (user?.role === 'admin') return true
      if (user?.id != null && id != null && String(user.id) === String(id)) return true
      return false
    },
    // Bootstrap case: allow creating a user with zero existing users (first admin),
    // otherwise require an existing admin. Without this nobody could ever create
    // the first account — Payload does not bypass custom access control for that.
    create: async ({ req }) => {
      if (req.user?.role === 'admin') return true
      const { totalDocs } = await req.payload.count({ collection: 'users' })
      if (totalDocs > 0) return false
      const secret = process.env.USER_BOOTSTRAP_SECRET
      if (!secret) return false
      return req.headers.get('x-bootstrap-secret') === secret
    },
    update: ({ req: { user } }) => user?.role === 'admin',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation !== 'create' || !data) return data
        if (req.user?.role === 'admin') return data
        const { totalDocs } = await req.payload.count({ collection: 'users' })
        if (totalDocs > 0) return data
        return { ...data, role: 'admin' }
      },
    ],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Editor', value: 'editor' },
        { label: 'Admin', value: 'admin' },
      ],
      access: {
        create: ({ req }) => req.user?.role === 'admin',
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
  ],
}