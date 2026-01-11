import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">关于我们</h3>
            <p className="text-sm">
              中国打工人的港湾致力于为劳动者提供法律科普与信息服务，帮助每一位打工人了解自己的权益。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/law" className="hover:text-white transition-colors">
                  法律援助
                </Link>
              </li>
              <li>
                <Link href="/truth" className="hover:text-white transition-colors">
                  真相与信息
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-white transition-colors">
                  模板下载
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  关于
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">联系我们</h3>
            <p className="text-sm mb-2">
              如有建议或投稿，请访问
              <Link href="/contact" className="text-blue-400 hover:text-blue-300 ml-1">
                联系页面
              </Link>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} 中国打工人的港湾. 本站内容仅供参考，不构成法律意见。</p>
        </div>
      </div>
    </footer>
  );
}
