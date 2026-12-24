export interface Project {
  name: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}

export const featuredProject: Project = {
  name: 'Twitcher',
  role: 'Independent Product',
  period: '2025 \u2013 Current',
  summary:
    'A bird identification app: upload a photo and Claude identifies the species, with a confidence score and alternatives. Built end to end \u2014 Next.js front end, Express.js back end, Clerk for authentication, Supabase for application data, and live ingestion from a Frigate NVR for camera-triggered sightings.',
  tags: ['Next.js', 'Express.js', 'Clerk', 'Supabase', 'Claude / AI', 'Frigate'],
  href: 'https://twitcher.cowell.ca',
  featured: true,
};

export const projects: Project[] = [
  {
    name: 'Roche Canada',
    role: 'Senior Full Stack Developer',
    period: 'Oct 2026 \u2013 Current',
    summary:
      'Working with Roche\u2019s Canadian team on navify\u00ae Mutation Profiler, an oncology research system used worldwide. My focus is the performance, reliability, and high availability of the Java microservices on AWS.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'AWS', 'ActiveMQ'],
  },
  {
    name: 'Innovation, Science and Economic Development Canada (ISED)',
    role: 'Senior Full Stack Developer',
    period: 'Nov 2024 \u2013 Oct 2026',
    summary:
      'Built a reporting portal for financial institutions to flag discrepancies in corporate registry data, integrating with Salesforce to auto-create investigation tickets. Used Apache Solr for fast search across a very large dataset and remediated security findings from static analysis.',
    tags: ['Java', 'Spring Boot', 'React', 'Salesforce API', 'Apache Solr'],
  },
  {
    name: 'PointClickCare',
    role: 'Senior Java Developer',
    period: 'Nov 2021 \u2013 May 2023',
    summary:
      'Developed a secure chat application for clinical staff in long-term care facilities, on a Kubernetes-deployed microservice architecture with a React + TypeScript + Redux front end and token-based role authorization.',
    tags: ['Java', 'Kubernetes', 'React', 'TypeScript', 'Redux'],
  },
  {
    name: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    role: 'Senior Java Developer / DevOps',
    period: 'Jul 2019 \u2013 Jun 2021',
    summary:
      'Contributed to the Government of Canada\u2019s passport modernization project, helping move paper and fillable-PDF processes into secure online applications. Built Spring Boot microservices for document collection, payments, application workflows, and PDF generation, with deployments designed for AWS and high availability.',
    tags: ['Spring Boot', 'AWS', 'Docker', 'JMS', 'Hibernate'],
  },
  {
    name: 'Nokia (formerly Alcatel-Lucent)',
    role: 'Senior Java Developer',
    period: 'Apr 2013 \u2013 Apr 2016',
    summary:
      'Built and supported web applications for configuring Nokia networking equipment worldwide, working directly with customers and modernizing legacy stacks onto Spring 4 and Thymeleaf.',
    tags: ['Java', 'Spring', 'MySQL'],
  },
];
