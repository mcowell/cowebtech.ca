export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages & Backend',
    items: ['Java (8\u201323)', 'Spring / Spring Boot', 'Node.js / Express', 'Hibernate / JPA', 'REST & SOAP APIs'],
  },
  {
    category: 'Front End',
    items: ['React', 'TypeScript', 'Redux', 'Next.js', 'JavaScript / HTML / CSS'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Kubernetes', 'Docker', 'AWS', 'Jenkins / Bamboo', 'CI/CD Pipelines'],
  },
  {
    category: 'Data & Search',
    items: ['PostgreSQL / MySQL', 'Oracle / SQL Server', 'Apache Solr', 'Supabase'],
  },
  {
    category: 'Security & Practice',
    items: ['OAuth', 'Test-Driven Development', 'Code Review / Mentoring', 'Top Secret Cleared'],
  },
];
