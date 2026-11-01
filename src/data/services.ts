export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
}

export const services: Service[] = [
  {
    id: "01",
    number: "01",
    title: "Residential Interiors",
    description:
      "Thoughtfully designed homes that reflect your personality and the way you live.",
    details: ["Living spaces", "Bedrooms", "Kitchens & dining"],
  },
  {
    id: "02",
    number: "02",
    title: "Commercial Interiors",
    description:
      "Distinctive environments that bring your brand identity and business vision to life.",
    details: ["Offices", "Retail spaces", "Hospitality"],
  },
  {
    id: "03",
    number: "03",
    title: "Space Planning",
    description:
      "Intelligent layouts that balance functionality, comfort and visual harmony.",
    details: ["Space optimization", "Layout design", "Furniture planning"],
  },
  {
    id: "04",
    number: "04",
    title: "Renovation & Styling",
    description:
      "Giving existing spaces a fresh perspective through considered details and materials.",
    details: ["Material selection", "Color palettes", "Interior styling"],
  },
];
