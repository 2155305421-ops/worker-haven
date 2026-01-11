import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const truthDirectory = path.join(process.cwd(), 'content/truth');
const templatesDirectory = path.join(process.cwd(), 'content/templates');

export interface TruthArticle {
  slug: string;
  title: string;
  date: string;
  author: string;
  tags: string[];
  summary: string;
  content: string;
}

export interface Template {
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
}

// Get all truth articles
export function getAllTruthArticles(): TruthArticle[] {
  const fileNames = fs.readdirSync(truthDirectory);
  const articles = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(truthDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        date: data.date || '',
        author: data.author || '',
        tags: data.tags || [],
        summary: data.summary || '',
        content,
      };
    });

  // Sort by date (newest first)
  return articles.sort((a, b) => (a.date > b.date ? -1 : 1));
}

// Get single truth article by slug
export async function getTruthArticleBySlug(slug: string): Promise<TruthArticle | null> {
  try {
    const fullPath = path.join(truthDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Convert markdown to HTML
    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
      slug,
      title: data.title || '',
      date: data.date || '',
      author: data.author || '',
      tags: data.tags || [],
      summary: data.summary || '',
      content: contentHtml,
    };
  } catch (error) {
    return null;
  }
}

// Get all templates
export function getAllTemplates(): Template[] {
  const fileNames = fs.readdirSync(templatesDirectory);
  const templates = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(templatesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || '',
        category: data.category || '',
        description: data.description || '',
        content,
      };
    });

  return templates;
}

// Get single template by slug
export async function getTemplateBySlug(slug: string): Promise<Template | null> {
  try {
    const fullPath = path.join(templatesDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Convert markdown to HTML
    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
      slug,
      title: data.title || '',
      category: data.category || '',
      description: data.description || '',
      content: contentHtml,
    };
  } catch (error) {
    return null;
  }
}
