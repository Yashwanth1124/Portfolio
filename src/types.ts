export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  highlights: string[];
  features?: string[];
  tech: string[];
  links?: {
    demo?: string;
    github?: string;
    playStore?: string;
    caseStudy?: string;
  };
  mockImageMime?: string;
  bgColor?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  techUsed?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface HighlightStat {
  value: string;
  label: string;
  detail: string;
}
