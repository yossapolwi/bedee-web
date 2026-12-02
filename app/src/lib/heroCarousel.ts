type HeroSlide = { image?: { url?: string | null } | null }
type LayoutBlock = { blockType?: string; slides?: HeroSlide[] | null; backgroundImage?: { url?: string | null } | null }

export function firstHeroSlideImageUrl(layout: LayoutBlock[] | null | undefined): string | undefined {
  const hero = layout?.find((b) => b.blockType === 'heroCarousel')
  if (!hero) return undefined
  return hero.slides?.[0]?.image?.url ?? hero.backgroundImage?.url ?? undefined
}