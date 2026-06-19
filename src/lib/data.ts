export interface Project {
  id: string;
  number: string;
  title: string;
  location: string;
  area: string;
  style: string;
  year: string;
  description: string;
  image: string;
}

export interface Material {
  name: string;
  application: string;
  mood: string;
  color: string;
  roughness: number;
  metalness: number;
}

export interface Room {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  annotations: string[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "project-01",
    number: "01",
    title: "Modern Luxury Villa",
    location: "Zurich, Switzerland",
    area: "850 sqm",
    style: "Architectural Minimalism",
    year: "2025",
    description: "A calm residence shaped through monolithic stone slabs, structural timber, soft ambient light, and rigorous proportion.",
    image: "/images/projects/villa.png",
  },
  {
    id: "project-02",
    number: "02",
    title: "Palace-Inspired Residence",
    location: "Como, Italy",
    area: "1,200 sqm",
    style: "Heritage Modernity",
    year: "2024",
    description: "A timeless interior language inspired by heritage architecture, grand vaults, and modern tactile finishes.",
    image: "/images/projects/living.png",
  },
  {
    id: "project-03",
    number: "03",
    title: "Travertine Bath Residence",
    location: "Milan, Italy",
    area: "320 sqm",
    style: "Tactile Monolithic",
    year: "2025",
    description: "A refined urban sanctuary crafted around a central monolithic travertine block, detailed with burnished brass and soft limewash.",
    image: "/images/projects/bathroom.png",
  },
  {
    id: "project-04",
    number: "04",
    title: "Premium Farmhouse Interior",
    location: "Tuscany, Italy",
    area: "620 sqm",
    style: "Organic Elegance",
    year: "2024",
    description: "A spacious residence designed around natural textures, limestone floors, rough-sawn timber beams, and floating glass dividers.",
    image: "/images/projects/farmhouse.png",
  }
];

export const materials: Material[] = [
  {
    name: "Italian Marble",
    application: "Flooring, Sculptural Islands, Feature Walls",
    mood: "Timeless, monolithic, commanding, cold structural elegance",
    color: "#e5e2e1",
    roughness: 0.1,
    metalness: 0.1,
  },
  {
    name: "Travertine",
    application: "Cladding, Columns, Custom Baths",
    mood: "Porous tactile depth, earthy, composed, quiet stability",
    color: "#d8c3a5",
    roughness: 0.8,
    metalness: 0.0,
  },
  {
    name: "Champagne Brass",
    application: "Cabinet Inlays, Frame Joinery, Fittings",
    mood: "Warm architectural glow, metallic precision, rare details",
    color: "#C9A86A",
    roughness: 0.3,
    metalness: 0.9,
  },
  {
    name: "Walnut Veneer",
    application: "Bespoke Millwork, Wall Panels, Pivot Doors",
    mood: "Deep organic warmth, linear grain alignment, tactile comfort",
    color: "#4e3629",
    roughness: 0.6,
    metalness: 0.0,
  },
  {
    name: "Oak Veneer",
    application: "Wardrobe Shutters, Kitchen Linings, Slats",
    mood: "Muted luxury, sandy hues, structural alignment",
    color: "#bba895",
    roughness: 0.5,
    metalness: 0.0,
  },
  {
    name: "Fluted Glass",
    application: "Wardrobe Inlays, Pocket Doors, Dividers",
    mood: "Translucent shadowplay, geometric distortion, soft privacy",
    color: "#a4b3b6",
    roughness: 0.2,
    metalness: 0.3,
  }
];

export const rooms: Room[] = [
  {
    id: "entrance",
    name: "Entrance Gallery",
    tag: "Atrium",
    description: "An expansive spatial threshold featuring double-height travertine walls, a custom bronze pivot door, and a single floating limestone console.",
    image: "/images/projects/living.png",
    annotations: ["Bespoke Bronze Pivot Door", "Unfilled Travertine Wall Cladding", "Floating Limestone Plinth"]
  },
  {
    id: "living",
    name: "Grand Salon",
    tag: "Living Room",
    description: "Designed for quiet contemplation and gatherings. Low-profile charcoal mohair sofas interface with an integrated champagne gold fireplace.",
    image: "/images/projects/living.png",
    annotations: ["Champagne Gold Fireplace Centerpiece", "Acoustic Limewash Plaster Ceilings", "Italian Marble Slab Flooring"]
  },
  {
    id: "dining",
    name: "Refectory Space",
    tag: "Dining Room",
    description: "A heavy monolithic concrete table stands aligned below sculptural linear lighting, creating a high-contrast ritual space.",
    image: "/images/projects/farmhouse.png",
    annotations: ["Monolithic Concrete Table", "Satin Brass Linear Pendant", "Dark Oak Wall Paneling"]
  },
  {
    id: "kitchen",
    name: "Stealth Kitchen",
    tag: "Kitchen",
    description: "A culinary stage where high-performance components remain hidden behind floor-to-ceiling brushed oak pocket shutters.",
    image: "/images/kitchen/island.png",
    annotations: ["Brushed Oak Sliding Shutters", "Integrated Induction Cooktop", "Volcanic Stone Island Counter"]
  },
  {
    id: "suite",
    name: "Nocturnal Suite",
    tag: "Bedroom",
    description: "A sensory sanctuary wrapped in textured linen wall coverings, illuminated by indirect low-level architectural wash lights.",
    image: "/images/projects/bedroom.png",
    annotations: ["Linen Wrapped Wall Panels", "Low-Profile Oak Platform Bed", "Bespoke Dressing Wardrobe"]
  }
];

export const services: Service[] = [
  {
    id: "serv-01",
    number: "01",
    title: "Luxury Residential Interiors",
    description: "Composing full-scale private residences, villas, and apartments from concept blueprints to final custom installations.",
    image: "/images/projects/living.png"
  },
  {
    id: "serv-02",
    number: "02",
    title: "Bespoke Culinary Spaces",
    description: "Engineering architectural kitchens that conceal operational zones while prioritizing furniture-grade sculpture islands.",
    image: "/images/kitchen/island.png"
  },
  {
    id: "serv-03",
    number: "03",
    title: "Custom Wardrobes & Joinery",
    description: "Designing floor-to-ceiling dressers, integrated walk-in closets, and fluted glass partitions featuring smart backlighting.",
    image: "/images/projects/bedroom.png"
  },
  {
    id: "serv-04",
    number: "04",
    title: "Material & Atmosphere Curation",
    description: "Sourcing rare stone monoliths, custom metal textures, and hand-burnished wood grains to create tactile consistency.",
    image: "/images/projects/farmhouse.png"
  }
];

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep exploration of lifestyle patterns, spatial requirements, site context, and the emotional intent of the residence."
  },
  {
    number: "02",
    title: "Concept",
    description: "Shaping the primary spatial storyline, architectural volume layouts, and the material mood composition."
  },
  {
    number: "03",
    title: "Visualization",
    description: "Developing photorealistic 3D environments and sensory virtual walkthroughs to align spatial scale."
  },
  {
    number: "04",
    title: "Materials",
    description: "Sourcing Italian marbles, custom travertine blocks, walnut veneers, champagne brass and lighting fixtures."
  },
  {
    number: "05",
    title: "Execution",
    description: "Rigorous site coordination, structural wall framing, custom millwork engineering, and micro-precision assembly."
  },
  {
    number: "06",
    title: "Handover",
    description: "Delivering a fully styled, tactilely coherent, quiet luxury sanctuary that is completely prepared for residence."
  }
];

export const testimonials = [
  {
    name: "Victoria & Robert Sterling",
    project: "Zurich Lakefront Villa",
    quote: "Nesta Architects understood that we weren't looking for a decorated house, but a composed sanctuary. The silence in the spaces is palpable.",
    image: "/images/projects/living.png"
  },
  {
    name: "Enzo Moretti",
    project: "Como Lakehouse",
    quote: "Every light reflection, every stone vein was calculated. The spatial hierarchy feels incredibly natural and expensive.",
    image: "/images/projects/bedroom.png"
  }
];

export const kitchenConfiguratorOptions = {
  finishes: [
    { id: "dark-walnut", name: "Dark Walnut", value: "#4e3629" },
    { id: "brushed-oak", name: "Brushed Oak", value: "#bba895" },
    { id: "matte-obsidian", name: "Matte Obsidian", value: "#1a1a1a" }
  ],
  countertops: [
    { id: "calacatta", name: "Calacatta Marble", value: "#e5e2e1" },
    { id: "silver-travertine", name: "Silver Travertine", value: "#8e9192" },
    { id: "volcanic-basalt", name: "Volcanic Basalt", value: "#2c2d2d" }
  ],
  handles: [
    { id: "brushed-gold", name: "Champagne Gold", value: "#C9A86A" },
    { id: "antique-bronze", name: "Antique Bronze", value: "#70543e" },
    { id: "stealth-recessed", name: "Stealth Recessed", value: "transparent" }
  ]
};
