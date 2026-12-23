import RootDocument from '@/components/RootDocument';
import { rootMetadata } from '@/content/seo';

export const metadata = rootMetadata;

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
