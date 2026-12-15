import type { MetadataRoute } from 'next'
import { GROUPS_LIVE } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // Tant que les sites de groupe sont fermés, on interdit aussi /g/ au crawl.
  const disallow = ['/admin', '/api', ...(GROUPS_LIVE ? [] : ['/g/'])]
  return { rules: [{ userAgent: '*', allow: '/', disallow }] }
}
