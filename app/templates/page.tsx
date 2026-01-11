import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllTemplates } from '@/lib/markdown';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: '模板下载 - 中国打工人的港湾',
  description: '劳动维权模板、证据清单、仲裁申请模板',
};

export default function TemplatesPage() {
  const templates = getAllTemplates();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            模板下载
          </h1>
          <p className="text-lg text-gray-600">
            实用的维权模板与工具，帮助您准备必要的文件和材料
          </p>
        </div>
      </section>

      {/* Templates List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {templates.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无模板</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Link key={template.slug} href={`/templates/${template.slug}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        {template.category}
                      </span>
                    </div>
                    <CardTitle className="line-clamp-2">{template.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {template.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" size="sm" className="w-full">
                      查看详情 →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Tips */}
      <section className="bg-yellow-50 border-t border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-lg font-semibold text-yellow-900 mb-2">💡 使用提示</h2>
          <ul className="text-sm text-yellow-800 space-y-1">
            <li>• 所有模板仅供参考，请根据实际情况调整</li>
            <li>• 建议在使用前咨询专业律师或法律援助机构</li>
            <li>• 模板内容应根据当地政策和最新法规进行核实</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
