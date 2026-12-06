'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface QueryRouterButtonProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export default function QueryRouterButton({
  href,
  className = '',
  children,
}: QueryRouterButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(href)}
      className={className}
    >
      {children}
    </button>
  );
}
