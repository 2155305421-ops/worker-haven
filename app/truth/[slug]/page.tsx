import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getTruthArticleBySlug, getAllTruthArticles } from '@/lib/markdown';
import { Button } from '@/components/ui/button';

export async function generateStaticParams() {
  const articles = getAllTruthArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getTruthArticleBySlug(slug);
  
  if (!article) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: `${article.title} - 中国打工人的港湾`,
    description: article.summary,
  };
}

export default async function TruthArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getTruthArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/truth">
            <Button variant="outline" size="sm" className="mb-4">
              ← 返回文章列表
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.author}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article
          className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:leading-relaxed prose-p:mb-4 prose-ul:my-4 prose-li:my-2 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-700"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </section>

      {/* Footer CTA */}
      <section className="bg-blue-50 border-t border-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            需要法律援助？
          </h2>
          <p className="text-gray-600 mb-6">
            查看我们的法律援助指南和实用模板
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/law">
              <Button size="lg">
                法律援助
              </Button>
            </Link>
            <Link href="/templates">
              <Button size="lg" variant="outline">
                模板下载
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
