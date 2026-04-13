import Link from "next/link";

const footerLinks = [
  {
    title: "产品",
    links: [
      { label: "产品功能", href: "/features" },
      { label: "定价方案", href: "/pricing" },
      { label: "技能商店", href: "/features#skills" },
      { label: "数字员工市场", href: "/features#market" },
    ],
  },
  {
    title: "资源",
    links: [
      { label: "帮助文档", href: "/docs" },
      { label: "博客", href: "/blog" },
      { label: "API 参考", href: "/docs/api-reference" },
      { label: "常见问题", href: "/docs/faq" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于我们", href: "#" },
      { label: "联系我们", href: "#" },
      { label: "隐私政策", href: "#" },
      { label: "服务条款", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">J</span>
              </div>
              <span className="text-lg font-bold text-white">
                聚道云 AI
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              企业级 AI 数字员工平台
              <br />
              让 AI 成为你的超级员工
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold text-sm mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-primary-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} 聚道云 AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <Link href="#" className="hover:text-primary-light">
              隐私政策
            </Link>
            <Link href="#" className="hover:text-primary-light">
              服务条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
