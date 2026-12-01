// Draft-enabled collections: anonymous REST/GraphQL must not pass read access
// when callers use ?draft=true. Authenticated CMS users keep full read (frontend
// RSC uses overrideAccess on local API; see Payload findLocal defaults).
export const readPublishedUnlessAuthenticated = ({
  req: { user },
}: {
  req: { user?: unknown | null }
}) => {
  if (user) return true
  return { _status: { equals: 'published' as const } }
}