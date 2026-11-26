'use client';

import { useState, useEffect } from 'react';

export default function FooterYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Render a stable placeholder during SSR/prerender; hydrate with real year on client
  return <>{year ?? 2025}</>;
}
