import roTubingRollsImg from '../assets/ro-tubing-rolls.webp'

/**
 * Replaceable hero product media configuration.
 * Swap `src` with updated studio photography or CDN URLs without modifying HeroSection.
 */
export const HERO_MEDIA = {
  tubingRolls: {
    src: roTubingRollsImg,
    alt: 'NovaFlow Industries coiled white and blue food-grade LLDPE RO water purifier tubing rolls',
    badgeLeft: 'White & Blue Coils',
    badgeRight: '1/4" & 3/8" OD • LLDPE',
  },
}

export const HERO_DATA = {
  smallLabel: 'RO Tubing Solutions',
  headlineStart: 'Precision Flow.',
  headlineHighlight: 'Reliable Connections.',
  subtitle:
    'Quality RO tubing designed for reliable water filtration connections and everyday performance.',
  primaryCta: {
    label: 'Explore Products',
    href: '#products',
  },
  secondaryCta: {
    label: 'Request a Quote',
    href: '#contact',
  },
  highlights: [
    {
      value: '1/4" & 3/8"',
      label: 'Standard RO Sizes',
    },
    {
      value: 'White & Blue',
      label: 'Filtration Colour Options',
    },
    {
      value: 'Flexible Fit',
      label: 'Smooth Water Routing',
    },
  ],
}
