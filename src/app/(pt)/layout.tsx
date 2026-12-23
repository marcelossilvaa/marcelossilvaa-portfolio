import RootDocument from '@/components/RootDocument';
import { rootMetadata } from '@/content/seo';

export const metadata = rootMetadata;

export default function PortugueseRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="pt">{children}</RootDocument>;
}
