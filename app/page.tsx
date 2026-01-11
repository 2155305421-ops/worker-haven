import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          中国打工人的港湾
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl">
          每一个打工人都需要法律援助以及世界的真相
        </p>
        
        {/* Main Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link href="/law">
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
              进入法律援助
            </Button>
          </Link>
          <Link href="/truth">
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6">
              阅读真相
            </Button>
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-4">
          <Link href="/law#salary" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle>欠薪与合同急救包</CardTitle>
                <CardDescription>
                  了解如何应对欠薪问题，掌握劳动合同关键条款
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  证据收集、维权路径、法律依据一站式指南
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/law#injury" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle>工伤与社保指南</CardTitle>
                <CardDescription>
                  工伤认定流程、社保权益维护全解析
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  从事故发生到赔偿到位，每一步都有指引
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/truth" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle>信息与真相专栏</CardTitle>
                <CardDescription>
                  深度文章、政策解读、行业真相
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  基于公开信息的独立观察与分析
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-yellow-50 border-t border-yellow-200 px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-semibold text-yellow-900 mb-2">⚠️ 免责声明</h2>
          <p className="text-sm text-yellow-800">
            本站内容为科普与资料整理，<strong>不构成法律意见</strong>。具体案件请咨询专业律师或联系当地法律援助机构。
            我们建议您在采取任何法律行动前，寻求正式的法律咨询服务。
          </p>
        </div>
      </section>
    </div>
  );
}
