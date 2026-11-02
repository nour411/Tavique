
export type ProjectCategory = "Residential" | "Commercial" | "Living Spaces";

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  image: string;
  gallery: string[];
  size: "large" | "small";
  description: string;
  challenge: string;
  approach: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "the-quiet-residence",
    title: "The Quiet Residence",
    category: "Residential",
    location: "Copenhagen, Denmark",
    year: "2026",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "large",
    description: "A calm and welcoming home shaped around natural textures, soft light and understated elegance.",
    challenge: "Create a comfortable family home that feels open and connected while maintaining a sense of privacy.",
    approach: "We used a restrained palette, natural materials and carefully considered furniture layouts to create a harmonious living environment.",
  },
  {
    id: 2,
    slug: "the-art-of-simplicity",
    title: "The Art of Simplicity",
    category: "Living Spaces",
    location: "Paris, France",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "small",
    description: "An elegant living space where simplicity, proportion and carefully selected details take centre stage.",
    challenge: "Bring a sense of calm and visual continuity to a compact urban interior.",
    approach: "A warm neutral palette, thoughtful storage and sculptural furniture create a space that feels both functional and refined.",
  },
  {
    id: 3,
    slug: "a-natural-balance",
    title: "A Natural Balance",
    category: "Residential",
    location: "Milan, Italy",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "large",
    description: "A contemporary residence inspired by natural materials and a connection to the outdoors.",
    challenge: "Balance modern design with warmth and a relaxed atmosphere.",
    approach: "Natural finishes, organic forms and a considered lighting scheme bring the interior together.",
  },
  {
    id: 4,
    slug: "the-modern-workspace",
    title: "The Modern Workspace",
    category: "Commercial",
    location: "Amsterdam, Netherlands",
    year: "2026",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "small",
    description: "A modern workplace designed to support focus, collaboration and everyday comfort.",
    challenge: "Create a flexible office environment that supports different working styles.",
    approach: "We combined collaborative zones, quiet work areas and warm finishes to create a balanced workplace.",
  },
  {
    id: 5,
    slug: "a-softer-perspective",
    title: "A Softer Perspective",
    category: "Living Spaces",
    location: "Stockholm, Sweden",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "large",
    description: "A soft, inviting interior built around light, texture and a sense of everyday ease.",
    challenge: "Give the living area a distinctive identity without making it feel visually busy.",
    approach: "Layered textures, subtle contrasts and carefully chosen furniture create a relaxed atmosphere.",
  },
  {
    id: 6,
    slug: "the-creative-studio",
    title: "The Creative Studio",
    category: "Commercial",
    location: "Berlin, Germany",
    year: "2025",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    ],
    size: "small",
    description: "A creative studio designed to encourage new ideas, connection and productive work.",
    challenge: "Make a shared workspace feel inspiring while keeping it practical for daily use.",
    approach: "Open layouts, flexible furniture and distinct collaborative areas give the studio its character.",
  },
];
