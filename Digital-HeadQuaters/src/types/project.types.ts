// project data architecture.
export type ProjectStatus = 
| 'live'
| 'in-development'
| 'archived';

export type ProjectCategory = 
| 'web-development'
| 'software'
| 'networking'
| 'infrastructure'
| 'cybersecurity'
| 'research';

export interface ProjectLink {
    label: string;
    url: string;
    type: 'live' | 'github' | 'documentation' | 'demo';
};

export interface ProjectScreenshot {
    id: string;
    src: string;
    alt: string;
};

export interface Project {
    slug: string;
    name: string;
    tagline: string;
    description: string;
    category: ProjectCategory;
    status: ProjectStatus;
    features: boolean;
    years: number;
    technologies: string[];
    thumbnail: string;
    screenshots: ProjectScreenshot[];
    links: ProjectLink[];
};

