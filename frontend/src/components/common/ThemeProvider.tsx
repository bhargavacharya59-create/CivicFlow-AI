'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/store/themeStore';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dark = useThemeStore(s => s.dark);

  useEffect(() => {
    const html = document.documentElement;
    if (dark) html.classList.add('dark');
    else      html.classList.remove('dark');
  }, [dark]);

  return <>{children}</>;
}
