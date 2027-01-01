'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

const repositoryApi = 'https://api.github.com/repos/prasunghimire404/ZenuroPackage';

export function GitHubStarsLabel() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    // No custom headers and one request per load: unauthenticated GitHub calls are rate limited
    fetch(repositoryApi, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((repo) => { if (typeof repo?.stargazers_count === 'number') setStars(repo.stargazers_count); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  // The label always shows; only the count depends on GitHub answering
  return (
    <span className="inline-flex items-center gap-1.5">
      <Star className="size-4" aria-hidden="true" />
      <span>Star</span>
      {stars !== null && (
        <span className="rounded-md bg-fd-accent px-1.5 py-0.5 text-xs tabular-nums" aria-label={`${stars} GitHub stars`}>
          {new Intl.NumberFormat().format(stars)}
        </span>
      )}
    </span>
  );
}
