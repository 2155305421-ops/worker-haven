import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: '关于 - 中国打工人的港湾',
  description: '了解我们的使命、内容来源与更新说明',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            关于我们
          </h1>
          <p className="text-lg text-gray-600">
            了解中国打工人的港湾的使命与原则
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>我们的使命</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed">
              中国打工人的港湾致力于为广大劳动者提供<strong>法律科普</strong>与<strong>信息服务</strong>。
              我们相信，每一个打工人都应该了解自己的权益，掌握维权的方法，获取真实的信息。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              我们的目标是通过整理公开的法律法规、政策文件和真实案例，帮助劳动者在面对劳动纠纷时，
              能够有据可依、有法可循，不再因为信息不对称而处于弱势地位。
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>内容来源原则</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">📚 法律法规</h3>
              <p className="text-gray-700 text-sm">
                所有法律援助内容均基于《中华人民共和国劳动法》《劳动合同法》《工伤保险条例》等现行法律法规。
                我们会尽量引用官方法条原文，并提供相关政策文件链接。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">🔍 公开信息</h3>
              <p className="text-gray-700 text-sm">
                真相与信息专栏的文章均基于公开可查的信息源，包括但不限于：政府公告、新闻报道、
                学术研究、统计数据等。我们会在文章中标注信息来源，方便读者核实。
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">⚖️ 客观中立</h3>
              <p className="text-gray-700 text-sm">
                我们坚持客观、中立的立场，不对具体案件下结论，不提供具体法律意见。
                所有内容使用"通常""一般""建议咨询"等措辞，提醒读者根据实际情况寻求专业帮助。
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>免责声明</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-900 leading-relaxed">
                <strong>重要提示：</strong>本站所有内容仅供参考学习，<strong>不构成法律意见或建议</strong>。
                劳动法律关系复杂，具体案件的处理需要结合实际情况和当地政策。
                我们强烈建议您在采取任何法律行动前，咨询专业律师或联系当地法律援助机构（12348法律服务热线）。
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>更新说明</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 text-sm leading-relaxed">
              我们会根据法律法规的变化、用户反馈和新的信息来源，持续更新网站内容。
              如果您发现任何错误或有改进建议，欢迎通过<a href="/contact" className="text-blue-600 hover:underline">联系页面</a>与我们沟通。
            </p>
            <p className="text-gray-500 text-xs mt-4">
              最后更新：2026年1月
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
