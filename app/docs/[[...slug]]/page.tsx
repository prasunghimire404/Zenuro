import { DocsBody, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import defaultComponents, { createRelativeLink } from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';
import { Code } from '@/components/code';
import { Tab, Tabs, TabsList, TabsTrigger } from '@/components/code-tabs';
import { InstallCommand } from '@/components/install-command';
import type { Metadata } from 'next';
import { absoluteSiteUrl, ogImageUrl } from '@/lib/seo';
import { source } from '@/lib/source';

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  const { body: MDX, toc } = await page.data.load();
  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody>
        <MDX components={{ ...defaultComponents, InstallCommand, pre: Code, a: createRelativeLink(source, page),
          CodeBlockTabs: Tabs, CodeBlockTabsList: TabsList, CodeBlockTabsTrigger: TabsTrigger, CodeBlockTab: Tab }} />
      </DocsBody>
    </DocsPage>
  );
}

export const generateStaticParams = () => source.generateParams();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = source.getPage((await params).slug);
  if (!page) return {};

  const title = page.data.title;
  const description = page.data.description ?? `${title} documentation for the Zenuro Rust machine learning framework.`;
  const path = page.url.replace(/^\/+|\/+$/g, '');
  const canonical = absoluteSiteUrl(`${path}/`);
  const socialTitle = `${title} | Zenuro`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: 'Zenuro',
      title: socialTitle,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Zenuro, a modular Rust machine learning framework' }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [ogImageUrl] },
  };
}
