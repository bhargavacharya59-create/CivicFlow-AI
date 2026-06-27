import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CivicFlow — Government Portal',
};

export default function GovLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
