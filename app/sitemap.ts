import { MetadataRoute } from 'next';
import { getAllTruthArticles, getAllTemplates } from '@/lib/markdown';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://worker-haven.vercel.app';
  
  // Static pages
  const staticPages = [
    '',
    '/law',
    '/truth',
    '/templates',
    '/about',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Truth articles
  const articles = getAllTruthArticles();
  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/truth/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Templates
  const templates = getAllTemplates();
  const templatePages = templates.map((template) => ({
    url: `${baseUrl}/templates/${template.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages, ...templatePages];
}
