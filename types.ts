
export interface NewsItem {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
}

export interface ProgramItem {
  id: number;
  title: string;
  accreditation: string;
  description: string;
  icon: string;
}

export interface ResearchItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  linkText: string;
}
