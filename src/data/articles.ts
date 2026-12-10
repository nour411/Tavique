export interface Article {
  slug: string;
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
    slug: "the-beauty-of-less",
    category: "Design Philosophy",
    date: "October 12, 2026",
    title: "The Beauty of Less: Finding Balance in Minimalism",
    excerpt:
      "Discover how thoughtful simplicity can transform a space into something truly meaningful.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    readTime: "5 min read",
    content: [
      {
        heading: "The Beauty of Simplicity",
        paragraphs: [
          "Minimalism is more than simply removing unnecessary objects. It is about creating spaces where every element has a purpose.",
          "A thoughtfully designed interior allows light, materials, and proportions to work together in harmony."
        ]
      },
      {
        heading: "Finding the Right Balance",
        paragraphs: [
          "A minimalist space should never feel empty or cold. Natural materials, soft textures, and carefully selected furniture bring warmth and personality.",
          "The key is to focus on quality rather than quantity, choosing pieces that contribute to the atmosphere of the space."
        ]
      },
      {
        heading: "Living with Intention",
        paragraphs: [
          "When we simplify our surroundings, we create room for the things that truly matter. Every detail becomes more meaningful."
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "bringing-organic-materials-indoors",
    category: "Materials & Textures",
    date: "September 28, 2026",
    title: "A Natural Connection: Bringing Organic Materials Indoors",
    excerpt:
      "From warm wood to natural stone, explore materials that bring depth and character to interiors.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85",
    readTime: "4 min read",
    content: [
      {
        heading: "The Beauty of Natural Materials",
        paragraphs: [
          "Natural materials bring authenticity and warmth into interior spaces. Wood, stone, linen, and clay introduce subtle variations that make every room unique.",
          "Their organic textures create a connection between indoor environments and the natural world."
        ]
      },
      {
        heading: "Combining Textures",
        paragraphs: [
          "Combining different materials creates depth and visual interest. Warm wood can complement cool stone, while linen and other soft fabrics add comfort.",
          "The secret is maintaining a balanced palette and allowing each material to stand out naturally."
        ]
      },
      {
        heading: "Design That Lasts",
        paragraphs: [
          "Choosing timeless natural materials can create interiors that remain beautiful beyond temporary trends."
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "creating-spaces-that-feel-like-home",
    category: "Living Spaces",
    date: "September 10, 2026",
    title: "Creating Spaces That Feel Like Home",
    excerpt:
      "Why the most successful interiors are shaped around the people who live in them.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=85",
    readTime: "6 min read",
    content: [
      {
        heading: "Beyond Aesthetics",
        paragraphs: [
          "A beautiful interior is not defined by appearance alone. It should reflect the personality, habits, and everyday needs of the people who use it.",
          "The most successful spaces combine visual harmony with comfort and functionality."
        ]
      },
      {
        heading: "Designing Around Everyday Life",
        paragraphs: [
          "Understanding how people move, relax, work, and spend time together helps create spaces that feel natural and practical.",
          "Furniture placement, lighting, and storage all contribute to a more comfortable environment."
        ]
      },
      {
        heading: "A Personal Touch",
        paragraphs: [
          "Personal objects, meaningful details, and familiar textures give a space its identity. These elements transform an interior into a place that truly feels like home."
        ]
      }
    ]
  }
];
