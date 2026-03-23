import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'Pasha',
  description:
    'a personal website for Muhammad Iqbal Pasha. Made by using the astro-erudite template, unstyled blogging template—built with Astro, Tailwind, and shadcn/ui.',
  href: 'https://pssha.vercel.app',
  author: 'Pasha',
  locale: 'id-ID',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/',
    label: 'home/',
  },
  {
    href: '/work',
    label: 'work/',
  },
  {
    href: '/about',
    label: 'about/',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://github.com/miqbalps',
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/iqbalpasha',
    label: 'LinkedIn',
  },
  {
    href: 'mailto:iqbalpasha.me@gmail.com',
    label: 'Email',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
}
