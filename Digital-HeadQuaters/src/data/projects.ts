// Project registry.
import type { Project } from '../types/project.types';
export const projects: Project[] = [
    //==================================
    //Project 1 .Astrid Downloader / Media Dock
    //==================================

    {
        slug: 'mediadock',
        name: 'Astrid Downloader / MediaDock',
        tagline: 'A personal media downloader management and downloading ecosystem.',
        description: 'A media managemment ecosystem build around  React frontend and Python FastAPI backend.',
        category: 'software',
        status: 'in-development',
        features: true,
        years: 2026,

        technologies: [
            'React',
            'Typescript',
            'Python',
            'FastAPI',
            'Supabase',
            'PostgreSQL',
            'FFmpeg',
        ],

        thumbnail: '/projects/mediadock/thumbnail.png',
        screenshots: [],
        links: []
    },

    //==================================
    //Project 2 E-commerce Luxe
    //==================================

    {

        slug: 'ecommerce-luxe',
        name: 'E-commerce Luxe',
        tagline: 'A modern e-commerce platform for luxury goods.',
        description: 'A full-stack e-commerce application built with React and TypeScript, incorporating Convex, payment integrations and production-oriented infrastructure.',
        category: 'web-development',
        status: 'live',
        features: true,
        years: 2026,
        technologies: [
            'React',
            'Typescript',
            'Vite',
            'Convex',
            'Docker',
            'Nginx',
            'M-PESA',
            'Paystack',
            'Cloudflare',
        ],
        thumbnail: 'projects/e-commerce-luxe/thumbnail.png',
        screenshots: [],
        links: [
            {
                label: 'Live Site',
                url: 'https://e-commerce-luxe.pages.dev/',
                type: 'live',
            }
        ]
    },

    //==================================
    //3.Project 3 Ynomtech billing.
    //==================================

    {

        slug: 'ynomtech-billing',
        name: 'Ynomtech Billing System',
        tagline: 'Network billing  and subscriber management.',
        description: 'A billing system developed for managing network services, with a frontend built using React, TypeScript and Vite.',
        category: 'networking',
        status: 'in-development',
        features: true,
        years: 2026,
        technologies: [
            'React',
            'Typescript',
            'Javascript',
            'Vite',
            'Convex',
        ],
        thumbnail: '/projects/ynomtech/thumbnail.png',
        screenshots: [],

        links: [
            {
                label: 'GitHub Repository',
                url: 'https://github.com/Andydennyz/YnomTech_Billing_system',
                type: 'github'
            }
        ]
    },
    // =====================================
  // 5. IPTV PLATFORM
  // =====================================

  {
    slug: 'iptv-platform',

    name: 'IPTV Platform',

    tagline: 'A multi-platform IPTV streaming ecosystem.',

    description:
      'An IPTV platform project designed around a web-based interface, with plans for browser streaming and dedicated applications for different devices.',

    category: 'software',

    status: 'in-development',

    features: true,

    years: 2026,

    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'Vite'
    ],

    thumbnail: '/projects/iptv/thumbnail.png',

    screenshots: [],

    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/Andydennyz/iptv_platform',
        type: 'github'
      }
    ]
  },


  // =====================================
  // 6. NETWORK BILLING & WIREGUARD
  // =====================================

  {
    slug: 'network-billing-infrastructure',

    name: 'Network Billing & WireGuard Infrastructure',

    tagline: 'Network infrastructure, VPN and billing automation.',

    description:
      'Network infrastructure work involving Ubuntu server administration, WireGuard VPN, FreeRADIUS, billing integration, server monitoring and automation.',

    category: 'infrastructure',

    status: 'in-development',

    features: true,

    years: 2026,

    technologies: [
      'Ubuntu',
      'WireGuard',
      'FreeRADIUS',
      'Bash',
      'SSH',
      'REST APIs'
    ],

    thumbnail: '/projects/network-infrastructure/thumbnail.png',

    screenshots: [],

    links: []
  },


  // =====================================
  // 7. CYMATIC FREQUENCY LANGUAGE
  // =====================================

  {
    slug: 'cymatic-frequency-language',

    name: 'Cymatic Frequency Language',

    tagline: 'An experimental constructed language based on frequency.',

    description:
      'An experimental language system built around an 88-frequency framework, 31 unique sounds, three octave realms and three consonant cycles.',

    category: 'research',

    status: 'in-development',

    features: true,

    years: 2026,

    technologies: [
      'Frequency Systems',
      'Linguistic Design',
      'HTML',
      'JavaScript'
    ],

    thumbnail: '/projects/cymatic-language/thumbnail.png',

    screenshots: [],

    links: []
  }

];