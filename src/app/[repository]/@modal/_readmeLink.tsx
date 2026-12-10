'use client';

import type { AnchorHTMLAttributes, MouseEventHandler } from 'react';

import ExternalLink from '@/components/externalLink';

export default function ReadmeLink(
  props: AnchorHTMLAttributes<HTMLAnchorElement>,
) {
  const internalLink = props.href?.startsWith('#');

  if (internalLink) return <a onClick={handleInternalLink} {...props} />;
  return <ExternalLink {...props} />;
}

const handleInternalLink: MouseEventHandler<HTMLAnchorElement> = (event) => {
  event.preventDefault();

  const elementSelector = event.currentTarget.getAttribute('href')!;
  const selectedElement = document.querySelector(elementSelector)!;

  selectedElement.scrollIntoView({ behavior: 'smooth' });
};
