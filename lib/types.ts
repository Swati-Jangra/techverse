export type NavSection = {
  title: string;
  slug: string;
  description: string;
  categories: string[];
  image: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  section: string;
  category: string;
  author: string;
  authorRole?: string;
  publishedAt: string;
  readTime: string;
  image: string;
  featured?: boolean;
  body: string[];
  keyPoints: string[];
};

export type Video = {
  id: string;
  title: string;
  category: string;
  duration: string;
  publishedAt: string;
  description: string;
  thumbnail: string;
  views?: string;
};

export type Deal = {
  id: string;
  title: string;
  store: string;
  savings: string;
  price: string;
  category: string;
  expiresAt?: string;
};

export type CommunityPost = {
  id: string;
  title: string;
  author: string;
  replies: number;
  likes?: number;
  category: string;
  excerpt: string;
};
