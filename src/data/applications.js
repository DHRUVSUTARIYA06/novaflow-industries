import commercialFiltrationImg from '../assets/applications/commercial-filtration.svg'
import compatibleFiltrationImg from '../assets/applications/compatible-filtration.svg'
import purificationConnectionsImg from '../assets/applications/purification-connections.svg'
import residentialRoPurifierImg from '../assets/applications/residential-ro-purifier.svg'

export const APPLICATIONS_COPY = {
  eyebrow: 'Applications',
  title: 'Where Our Tubing Connects',
  subtitle:
    'White and blue 1/4 inch and 3/8 inch RO tubing options built for clean, organized water filtration routing.',
}

/**
 * Centralized Applications data.
 * Swap placeholder images or copy here without touching layout components.
 */
export const APPLICATIONS = [
  {
    id: 'residential-ro-purifiers',
    title: 'Residential RO Water Purifiers',
    description:
      'Clean white and blue 1/4 inch tubing routes smoothly inside under-sink and wall-mounted household purifiers.',
    iconName: 'Home',
    image: residentialRoPurifierImg,
    imageAlt: 'Placeholder illustration for Residential RO Water Purifiers',
    tag: 'Home Filtration',
  },
  {
    id: 'commercial-water-filtration',
    title: 'Commercial Water Filtration',
    description:
      'Durable 3/8 inch and 1/4 inch tubing options support steady water routing across commercial purification setups.',
    iconName: 'Building2',
    image: commercialFiltrationImg,
    imageAlt: 'Placeholder illustration for Commercial Water Filtration',
    tag: 'Commercial Systems',
  },
  {
    id: 'water-purification-connections',
    title: 'Water Purification Connections',
    description:
      'Color-coded white and blue tubing helps keep feed, purified, and drain pathways organized between stages.',
    iconName: 'Workflow',
    image: purificationConnectionsImg,
    imageAlt: 'Placeholder illustration for Water Purification Connections',
    tag: 'Stage Routing',
  },
  {
    id: 'compatible-filtration-applications',
    title: 'Compatible Filtration Applications',
    description:
      'Practical tubing profiles suited for multi-stage filtration housings, dispenser feeds, and general RO line routing.',
    iconName: 'Droplets',
    image: compatibleFiltrationImg,
    imageAlt: 'Placeholder illustration for Compatible Filtration Applications',
    tag: 'General Filtration',
  },
]
