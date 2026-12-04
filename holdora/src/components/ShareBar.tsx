import { useState } from 'react';

/** Social sharing controls. Shares the current page URL only; no user data is sent anywhere. */
export function ShareBar({ title, description }: { title: string; description?: string }) {
  const [copied, setCopied] = useState(false);
  const getUrl = () => window.location.href;

  const shareTargets = [
    {
      label: 'WhatsApp',
      href: () => `https://wa.me/?text=${encodeURIComponent(`${title} — ${getUrl()}`)}`,
    },
    {
      label: 'Facebook',
      href: () => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getUrl())}`,
    },
    {
      label: 'Pinterest',
      href: () =>
        `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(getUrl())}&description=${encodeURIComponent(
          description ?? title,
        )}`,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, text: description ?? title, url: getUrl() });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this product">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-navy/50">Share</span>
      {shareTargets.map((t) => (
        <a
          key={t.label}
          href={t.href()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-navy/10 px-3.5 py-1.5 text-xs font-semibold text-navy transition hover:border-royal hover:text-royal"
        >
          {t.label}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-navy/10 px-3.5 py-1.5 text-xs font-semibold text-navy transition hover:border-royal hover:text-royal"
      >
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <button
          type="button"
          onClick={nativeShare}
          className="rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-royal"
        >
          More…
        </button>
      )}
    </div>
  );
}
