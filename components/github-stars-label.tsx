'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

const repositoryApi = 'https://api.github.com/repos/prasunghimire404/ZenuroPackage';

export function GitHubStarsLabel() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;

    async function refreshStars() {
      controller?.abort();
      const requestController = new AbortController();
      controller = requestController;
      try {
        const response = await fetch(repositoryApi, {
          cache: 'no-store',
          headers: {
            Accept: 'application/vnd.github+json',
            'Cache-Control': 'no-cache',
          },
          signal: requestController.signal,
        });
        if (!response.ok) throw new Error('GitHub API request failed');
        const repository = await response.json() as { stargazers_count: number };
        if (active && Number.isFinite(repository.stargazers_count)) {
          setStars(repository.stargazers_count);
        }
      } catch {
        if (active && !requestController.signal.aborted) setStars(null);
      }
    }

    function refreshWhenVisible() {
      if (document.visibilityState === 'visible') void refreshStars();
    }

    void refreshStars();
    window.addEventListener('focus', refreshWhenVisible);
    document.addEventListener('visibilitychange', refreshWhenVisible);

    return () => {
      active = false;
      controller?.abort();
      window.removeEventListener('focus', refreshWhenVisible);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, []);

  if (stars === null) return null;

  return (
    <span className="inline-flex items-center gap-1.5">
      <Star className="size-4" aria-hidden="true" />
      <span>Stars</span>
      <span className="rounded-md bg-fd-accent px-1.5 py-0.5 text-xs tabular-nums" aria-label={`${stars} GitHub stars`}>
        {new Intl.NumberFormat().format(stars)}
      </span>
    </span>
  );
}
