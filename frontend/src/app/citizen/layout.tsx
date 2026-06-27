import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CivicFlow — Citizen Portal',
};

export default function CitizenLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
