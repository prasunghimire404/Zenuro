'use client';

import { useState } from 'react';
import { Check, Clipboard, GitBranch, Package } from 'lucide-react';
import { CodeBlockTab, CodeBlockTabs, CodeBlockTabsList, CodeBlockTabsTrigger } from 'fumadocs-ui/components/codeblock';

const repo = 'https://github.com/prasunghimire404/ZenuroPackage.git';

const options = [
  { id: 'cargo', label: 'Cargo', icon: Package, program: 'cargo', args: 'add zenuro' },
  { id: 'clone', label: 'Git clone', icon: GitBranch, program: 'git', args: `clone ${repo}` },
];

export function InstallCommand() {
  const [active, setActive] = useState('cargo');
  const [copied, setCopied] = useState(false);

  // Copies the command only, without the prompt
  function copy() {
    const option = options.find((o) => o.id === active)!;
    navigator.clipboard.writeText(`${option.program} ${option.args}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }, () => {});
  }

  return (
    <CodeBlockTabs value={active} onValueChange={setActive} className="not-prose overflow-hidden rounded-lg border bg-fd-card text-left">
      <CodeBlockTabsList className="gap-1 border-b px-2 font-mono">
        {options.map(({ id, label, icon: Icon }) => (
          <CodeBlockTabsTrigger key={id} value={id} className="px-2 py-2.5">
            <Icon aria-hidden="true" />{label}
          </CodeBlockTabsTrigger>
        ))}
      </CodeBlockTabsList>
      <div className="flex items-center gap-2 pr-2">
        <div className="min-w-0 flex-1">
          {options.map(({ id, program, args }) => (
            <CodeBlockTab key={id} value={id} className="m-0 overflow-x-auto whitespace-nowrap px-4 py-3 font-mono text-sm">
              <span className="select-none text-fd-muted-foreground">$ </span>
              <span className="text-fd-primary">{program}</span> {args}
            </CodeBlockTab>
          ))}
        </div>
        <button type="button" onClick={copy} aria-label={copied ? 'Copied' : 'Copy command'}
          className="rounded-md p-1.5 text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground">
          {copied ? <Check className="size-4" /> : <Clipboard className="size-4" />}
        </button>
      </div>
    </CodeBlockTabs>
  );
}
