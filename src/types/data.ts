export interface NeteaseProject {
  project: string;
  keywords: string;
  type: string;
  tags: string;
}

export interface StyleKeyword {
  cn: string;
  en: string;
}

export type StyleCategories = Record<string, StyleKeyword[]>;

export type TabType = 'projects' | 'styles';
