'use client';
import { CodeBlockTab, CodeBlockTabs, CodeBlockTabsList, CodeBlockTabsTrigger } from 'fumadocs-ui/components/codeblock';
import { Boxes, Package } from 'lucide-react';
import type { ComponentProps } from 'react';

const icons: Record<string, typeof Package> = {
  'Individual packages': Package,
  'Umbrella crate': Boxes,
};

// Plain tab bar: the terminal and code blocks below keep their own cards
export function Tabs(props: ComponentProps<typeof CodeBlockTabs>) {
  return <CodeBlockTabs {...props} className="rounded-none border-0 bg-transparent" />;
}

export function TabsList(props: ComponentProps<typeof CodeBlockTabsList>) {
  return <CodeBlockTabsList {...props} className="mb-3 border-b px-0" />;
}

export function TabsTrigger({ children, ...props }: ComponentProps<typeof CodeBlockTabsTrigger>) {
  const Icon = icons[String(props.value)];
  return (
    <CodeBlockTabsTrigger {...props}>
      {Icon && <Icon aria-hidden />}
      {children}
    </CodeBlockTabsTrigger>
  );
}

export function Tab(props: ComponentProps<typeof CodeBlockTab>) {
  return <CodeBlockTab {...props} className="flex flex-col gap-3 [&>figure]:m-0 [&>figure]:rounded-xl [&>figure]:bg-fd-card" />;
}
