import { Mail, TriangleAlert } from 'lucide-react';
import Link from 'next/link';

const email = 'prasunghimire05@gmail.com';
const repo = 'https://github.com/prasunghimire404/ZenuroPackage';

const links = [
  ['Documentation', '/docs'],
  ['GitHub', repo],
  ['crates.io', 'https://crates.io/crates/zenuro'],
  ['Report an issue', `${repo}/issues`],
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-fd-card text-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
        <div className="flex gap-3 rounded-lg border border-(--brand)/40 bg-(--brand)/10 p-4">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-fd-primary" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Zenuro is still in development.</strong> Some features may not work as expected, and APIs may change.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${email}?subject=Zenuro%20feedback`} className="inline-flex items-center gap-2 hover:text-fd-primary">
            <Mail className="size-4" aria-hidden="true" />
            Send feedback: {email}
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-fd-muted-foreground">
            {links.map(([label, href]) => (
              <Link key={label} href={href} className="hover:text-fd-foreground">{label}</Link>
            ))}
          </nav>
        </div>
        <p className="text-xs text-fd-muted-foreground">© 2027 Zenuro. Licensed under MIT or Apache-2.0.</p>
      </div>
    </footer>
  );
}
