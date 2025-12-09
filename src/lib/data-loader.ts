import type { NeteaseProject, StyleCategories } from '@/types/data';

export async function loadNeteaseProjects(): Promise<NeteaseProject[]> {
  const response = await fetch('/netease_projects.json');
  if (!response.ok) throw new Error('Failed to load netease projects');
  return response.json();
}

export async function loadStyleCategories(): Promise<StyleCategories> {
  const response = await fetch('/style_categories.json');
  if (!response.ok) throw new Error('Failed to load style categories');
  return response.json();
}

export function getUniqueProjects(data: NeteaseProject[]): string[] {
  return Array.from(new Set(data.map(item => item.project)));
}

export function getUniqueTypes(data: NeteaseProject[]): string[] {
  return Array.from(new Set(data.map(item => item.type).filter(Boolean)));
}

export function filterProjectsByProject(data: NeteaseProject[], project: string): NeteaseProject[] {
  return data.filter(item => item.project === project);
}

export function filterProjectsByType(data: NeteaseProject[], type: string): NeteaseProject[] {
  return data.filter(item => item.type === type);
}

export function searchProjects(data: NeteaseProject[], query: string): NeteaseProject[] {
  const lowerQuery = query.toLowerCase();
  return data.filter(item => 
    item.project.toLowerCase().includes(lowerQuery) ||
    item.keywords.toLowerCase().includes(lowerQuery) ||
    item.type.toLowerCase().includes(lowerQuery) ||
    item.tags.toLowerCase().includes(lowerQuery)
  );
}

export function searchStyleKeywords(categories: StyleCategories, query: string): StyleCategories {
  const lowerQuery = query.toLowerCase();
  const result: StyleCategories = {};
  
  Object.entries(categories).forEach(([category, keywords]) => {
    const filteredKeywords = keywords.filter(kw => 
      kw.cn.toLowerCase().includes(lowerQuery) ||
      kw.en.toLowerCase().includes(lowerQuery) ||
      category.toLowerCase().includes(lowerQuery)
    );
    
    if (filteredKeywords.length > 0) {
      result[category] = filteredKeywords;
    }
  });
  
  return result;
}
