import { createElement as h } from 'react';
import { BookOpen } from 'lucide-react';
import { GitHubStarsLabel } from '@/components/github-stars-label';

export const repo = 'https://github.com/prasunghimire404/ZenuroPackage';
export const logo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.svg`;

const title = h(
  'span',
  { className: 'inline-flex items-center gap-0 text-xl font-bold tracking-tight' },
  h('span', { className: 'sr-only' }, 'Zenuro'),
  h('img', { src: logo, alt: '', 'aria-hidden': true, className: 'size-6 object-contain' }),
  h('span', { 'aria-hidden': true }, 'enuro'),
);

export const layoutOptions = {
  nav: { title },
  githubUrl: repo,
  links: [{
    // The icon sits inside the label because the desktop navbar shows only the label
    text: h('span', { className: 'inline-flex items-center gap-1.5' }, h(BookOpen, { className: 'size-4' }), 'Docs'),
    url: '/docs',
    active: 'nested-url' as const,
  }, {
    text: h(GitHubStarsLabel),
    url: repo,
    external: true,
  }],
};
