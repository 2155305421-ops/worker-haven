'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('感谢您的留言！\n\n由于本站暂未配置后端服务，请将您的内容发送至：\ncontact@worker-haven.example.com\n\n（这是一个示例邮箱，请在实际部署时替换为真实邮箱）');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            联系与投稿
          </h1>
          <p className="text-lg text-gray-600">
            欢迎提供建议、投稿或分享您的经验
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle>联系方式</CardTitle>
              <CardDescription>
                我们欢迎各种形式的交流与合作
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">📧 投稿邮箱</h3>
                <p className="text-sm text-gray-700">
                  contact@worker-haven.example.com
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  （示例邮箱，实际部署时请替换）
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">📝 投稿内容</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• 劳动维权经验分享</li>
                  <li>• 法律法规解读</li>
                  <li>• 行业观察与分析</li>
                  <li>• 网站改进建议</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">⚠️ 注意事项</h3>
                <p className="text-xs text-gray-600">
                  为保护隐私，请勿在投稿中包含真实姓名、身份证号、具体公司名称等敏感信息。
                  我们会对所有投稿内容进行审核和编辑。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>在线留言</CardTitle>
              <CardDescription>
                填写表单快速联系我们
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    姓名 / 昵称
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    主题
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">请选择</option>
                    <option value="contribute">投稿</option>
                    <option value="suggestion">建议</option>
                    <option value="question">咨询</option>
                    <option value="other">其他</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    留言内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <Button type="submit" className="w-full">
                  提交留言
                </Button>
                <p className="text-xs text-gray-500 text-center">
                  由于暂无后端服务，提交后请将内容发送至邮箱
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
