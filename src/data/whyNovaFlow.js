import manufacturingPlaceholderImg from '../assets/manufacturing-placeholder.svg'

/**
 * Editable configuration for the "Why NovaFlow Industries" section.
 * Update copy, feature cards, icons, or swap the manufacturing visual
 * here without modifying the section layout component.
 */
export const WHY_NOVAFLOW_COPY = {
  eyebrow: 'Why NovaFlow Industries',
  title: 'Built for Quality. Designed for Flow.',
  subtitle:
    'Focused manufacturing practices crafted for consistent everyday water filtration connections.',
}

export const WHY_NOVAFLOW_VISUAL = {
  src: manufacturingPlaceholderImg,
  alt: 'Placeholder illustration of NovaFlow Industries RO tubing manufacturing and coiling process',
  badge: 'Manufacturing Process',
  caption: 'Placeholder manufacturing visual — easy to swap with real plant photography.',
}

export const WHY_NOVAFLOW_FEATURES = [
  {
    id: 'quality-materials',
    title: 'Quality Materials',
    description:
      'Produced with clean, consistent polymer materials chosen for dependable everyday water filtration routing.',
    iconName: 'Layers',
    surface: 'lightBlue',
  },
  {
    id: 'flexible-tubing',
    title: 'Flexible Tubing',
    description:
      'Smooth flexibility makes routing simple around purifier housings, under-sink corners, and compact cabinets.',
    iconName: 'Spline',
    surface: 'white',
  },
  {
    id: 'reliable-connections',
    title: 'Reliable Connections',
    description:
      'Uniform round tubing form supports neat, secure seating across standard push-fit and compression ports.',
    iconName: 'Link2',
    surface: 'white',
  },
  {
    id: 'ro-tubing-solutions',
    title: 'RO Tubing Solutions',
    description:
      'Practical white and blue 1/4 inch and 3/8 inch tubing options tailored for household and commercial filtration setups.',
    iconName: 'Droplets',
    surface: 'lightBlue',
  },
]
