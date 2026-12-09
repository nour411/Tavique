export interface Article {
  slug: any;
  id: number;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  content: {
    heading: string;
    paragraphs: string[];
  }[];
}

// export interface ArticleSection {
//   heading: string;
//   paragraphs: string[];
// }

// export const articles: Article[] = [
//   {
//     id: 1,
//     category: "Design Philosophy",
//     date: "October 12, 2026",
//     title: "The Beauty of Less: Finding Balance in Minimalism",
//     excerpt:
//       "Discover how thoughtful simplicity can transform a space into something truly meaningful.",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
//     readTime: "5 min read",
//   },
//   {
//     id: 2,
//     category: "Materials & Textures",
//     date: "September 28, 2026",
//     title: "A Natural Connection: Bringing Organic Materials Indoors",
//     excerpt:
//       "From warm wood to natural stone, explore materials that bring depth and character to interiors.",
//     image:
//       "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
//     readTime: "4 min read",
//   },
//   {
//     id: 3,
//     category: "Living Spaces",
//     date: "September 10, 2026",
//     title: "Creating Spaces That Feel Like Home",
//     excerpt:
//       "Why the most successful interiors are shaped around the people who live in them.",
//     image:
//       "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=85",
//     readTime: "6 min read",
//   },
// ];


export const articles: Article[] = [
  {
    id: 1,
    category: "Design Philosophy",
    date: "October 12, 2026",
    title: "The Beauty of Less: Finding Balance in Minimalism",
    excerpt:
      "Discover how thoughtful simplicity can transform a space into something truly meaningful.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    readTime: "5 min read",
  },
  {
    id: 2,
    category: "Materials & Textures",
    date: "September 28, 2026",
    title: "A Natural Connection: Bringing Organic Materials Indoors",
    excerpt:
      "From warm wood to natural stone, explore materials that bring depth and character to interiors.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
    readTime: "4 min read",
  },
  {
    id: 3,
    category: "Living Spaces",
    date: "September 10, 2026",
    title: "Creating Spaces That Feel Like Home",
    excerpt:
      "Why the most successful interiors are shaped around the people who live in them.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=85",
    readTime: "6 min read",
  },
];
