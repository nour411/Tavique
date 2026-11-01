export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  size: "large" | "small";
}

export const projects: Project[] = [
  {
    id: 1,
    title: "The Quiet Residence",
    category: "Residential Interior",
    location: "Copenhagen, Denmark",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "The Art of Simplicity",
    category: "Living Space",
    location: "Paris, France",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 3,
    title: "A Natural Balance",
    category: "Residential Interior",
    location: "Milan, Italy",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    size: "large",
  },
];
