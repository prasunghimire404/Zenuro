'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

const repositoryApi = 'https://api.github.com/repos/prasunghimire404/ZenuroPackage';

export function GitHubStarsLabel() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(repositoryApi, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error('GitHub API request failed');
        return response.json() as Promise<{ stargazers_count: number }>;
      })
      .then((repository) => setStars(repository.stargazers_count))
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5">
      <Star className="size-4" aria-hidden="true" />
      <span>Stars</span>
      {stars !== null && (
        <span className="rounded-md bg-fd-accent px-1.5 py-0.5 text-xs tabular-nums" aria-label={`${stars} GitHub stars`}>
          {new Intl.NumberFormat().format(stars)}
        </span>
      )}
    </span>
  );
}
