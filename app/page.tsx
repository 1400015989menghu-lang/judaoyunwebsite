import Link from "next/link";

const painPoints = [
  { title: "技术门槛高", desc: "AI 模型众多，选型困难，开发成本高，人才稀缺", icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
  { title: "集成成本大", desc: "与现有业务系统对接复杂，耗时耗力，周期长", icon: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" },
  { title: "管理无抓手", desc: "缺乏统一管理平台，难以监控和优化 AI 效果", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { title: "知识不沉淀", desc: "企业知识散落各处，AI 无法有效利用企业数据", icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" },
];

const capabilities = [
  { title: "智能对话", desc: "多模型驱动，技能自动调用，让 AI 真正理解并执行你的任务", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
  { title: "协作团队", desc: "多 AI 智能体组成协作团队，各司其职，像真实团队一样工作", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
  { title: "可视化工作流", desc: "拖拽式编排复杂业务流程，支持 AI、工具、人工审核等节点", icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" },
  { title: "企业知识库", desc: "上传企业文档，AI 自动解析建立索引，实现 RAG 智能问答", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
  { title: "技能生态", desc: "655+ 技能连接钉钉、飞书、企微、小红书、抖音等主流平台", icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" },
  { title: "运营管理", desc: "仪表盘、监控中心、定时任务，全方位掌控数字员工团队", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
];

const useCases = [
  { title: "内容营销自动化", desc: "AI 自动创作公众号文章、小红书种草文案、抖音脚本，配合工作流实现多平台内容分发", items: ["公众号文章创作与改写", "小红书/抖音内容生成", "多平台自动分发", "工作流全流程自动化"] },
  { title: "企业办公智能提效", desc: "日报周报自动生成、数据分析可视化、会议纪要整理、代码审查辅助，全面提升办公效率", items: ["日报/周报自动生成", "数据分析与可视化", "会议纪要智能整理", "代码审查与开发辅助"] },
  { title: "智能客户服务", desc: "基于企业知识库的智能客服，7x24 全天候响应，多渠道统一接入，人工审核保障质量", items: ["知识库智能问答", "7x24 自动响应", "多渠道统一接入", "人工审核质量保障"] },
];

const stats = [
  { num: "10x", label: "效率提升", desc: "AI 数字员工 7x24 不间断工作" },
  { num: "80%", label: "成本降低", desc: "替代大量重复性人工操作" },
  { num: "<1天", label: "上线周期", desc: "开箱即用，快速部署" },
  { num: "655+", label: "技能生态", desc: "覆盖主流平台和工具" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-primary-light/20 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              企业级 AI 数字员工平台
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              让 AI 成为你的
              <br />
              <span className="text-primary-light">超级员工</span>
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed mb-8 max-w-2xl">
              聚道云 AI 是一站式企业级 AI 数字员工平台，集智能对话、工作流编排、知识库管理、
              技能生态于一体，帮助企业零代码快速构建和管理 AI 数字员工团队。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#" className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
                免费试用
              </Link>
              <Link href="/features" className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg font-medium hover:border-primary-light hover:text-primary-light transition-colors">
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="bg-dark-alt py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">企业 AI 落地面临的四大挑战</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">尽管 AI 技术飞速发展，但企业在实际落地过程中仍面临诸多困难</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.map((p) => (
              <div key={p.title} className="bg-dark-card rounded-xl p-6 border border-gray-800 hover:border-primary/40 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary-light">
                  <Icon d={p.icon} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">六大核心能力</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">从智能对话到运营管理，聚道云 AI 为企业提供全方位的 AI 数字员工解决方案</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c) => (
              <div key={c.title} className="group rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <Icon d={c.icon} />
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">{c.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/features" className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors">
              查看全部功能
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark mb-4">应用场景</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">聚道云 AI 助力企业在多种场景下实现智能化升级</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {useCases.map((uc, i) => (
              <div key={uc.title} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-primary mb-2">场景 {["一", "二", "三"][i]}</div>
                <h3 className="text-xl font-bold text-dark mb-3">{uc.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{uc.desc}</p>
                <ul className="space-y-2">
                  {uc.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-accent-green flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">聚道云 AI 为企业带来的价值</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center bg-dark-card rounded-xl p-6 border border-gray-800">
                <div className="text-4xl md:text-5xl font-bold text-primary-light mb-2">{s.num}</div>
                <div className="text-white font-semibold mb-1">{s.label}</div>
                <div className="text-sm text-gray-500">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">开启您的 AI 数字员工之旅</h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">零代码上手，分钟级部署，655+ 技能生态，让 AI 成为您企业的超级员工</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="#" className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors">免费试用</Link>
            <Link href="/docs" className="px-8 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors">查看文档</Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "聚道云 AI",
            applicationCategory: "BusinessApplication",
            description: "企业级 AI 数字员工平台",
            offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
          }),
        }}
      />
    </>
  );
}
