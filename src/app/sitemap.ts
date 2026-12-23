import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/content/seo';

/** Só as páginas canônicas; /classic e os redirecionamentos de /v2 ficam de fora. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/us` }];
}
