'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface QueryRouterButtonProps {
  href: string;
  className?: string;
  onBeforeNavigate?: () => void;
  children: React.ReactNode;
}

export default function QueryRouterButton({
  href,
  className = '',
  onBeforeNavigate,
  children,
}: QueryRouterButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        onBeforeNavigate?.();
        router.push(href);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
