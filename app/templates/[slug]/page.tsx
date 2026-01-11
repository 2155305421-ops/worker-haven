'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface Template {
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
}

export default function TemplateDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    // Fetch template data from API
    fetch(`/api/templates/${slug}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Template not found');
        }
        return res.json();
      })
      .then((data) => {
        setTemplate(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [slug]);

  const handleCopy = async () => {
    if (!template) return;
    
    try {
      await navigator.clipboard.writeText(template.content);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      alert('复制失败，请手动选择文本复制');
    }
  };

  const handleDownload = () => {
    if (!template) return;

    const blob = new Blob([template.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.title}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  if (!template) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link href="/templates">
            <Button variant="outline" size="sm" className="mb-4">
              ← 返回模板列表
            </Button>
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
              {template.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {template.title}
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            {template.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleCopy} size="lg">
              {copySuccess ? '✓ 已复制' : '📋 复制到剪贴板'}
            </Button>
            <Button onClick={handleDownload} variant="outline" size="lg">
              💾 下载文件
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono leading-relaxed">
            {template.content}
          </pre>
        </div>
      </section>

      {/* Tips */}
      <section className="bg-yellow-50 border-t border-yellow-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-lg font-semibold text-yellow-900 mb-2">⚠️ 使用提示</h2>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>• 本模板仅供参考，请根据实际情况调整内容</li>
            <li>• 建议在使用前咨询专业律师或法律援助机构</li>
            <li>• 填写时请确保信息真实、准确、完整</li>
            <li>• 涉及金额、日期等关键信息请仔细核对</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
