import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "产品功能",
  description:
    "聚道云 AI 提供智能对话、协作团队、可视化工作流、企业知识库、技能生态、运营管理六大核心能力，全面赋能企业 AI 数字化转型。",
};

function Icon({ d }: { d: string }) {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

const features = [
  {
    id: "chat",
    title: "智能对话",
    subtitle: "多模型驱动，技能自动调用",
    desc: "让 AI 真正理解并执行你的任务。支持多轮对话、上下文记忆和多媒体交互，配合技能自动调用实现一句话完成复杂任务。",
    highlights: [
      {
        title: "多模型支持",
        desc: "Claude、Gemini、GPT 等主流模型自由切换，根据任务选择最优模型",
      },
      {
        title: "技能自动调用",
        desc: "对话中自动识别意图，调用最合适的技能完成任务",
      },
      {
        title: "多媒体交互",
        desc: "支持图片、视频、音频、文档、代码等多种文件上传与处理",
      },
      {
        title: "费用透明",
        desc: "实时显示 Token 消耗和费用，成本可控",
      },
    ],
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
  {
    id: "team",
    title: "数字员工协作团队",
    subtitle: "多 AI 智能体，像真实团队一样协作",
    desc: "创建多个 AI 数字员工组成协作团队，各司其职，通过角色分工和团队讨论完成复杂任务，就像真实的工作团队一样。",
    highlights: [
      {
        title: "多 Agent 协作",
        desc: "内容编辑、分析师、批评家、创意师等多角色协作",
      },
      {
        title: "角色自定义",
        desc: "自定义数字员工的能力、性格和专业领域",
      },
      {
        title: "团队模板",
        desc: "内容创作团队、代码审查团队等预设模板一键创建",
      },
      {
        title: "多角色讨论",
        desc: "数字员工之间可以进行多轮讨论，碰撞出更好的结果",
      },
    ],
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    id: "market",
    title: "数字员工市场",
    subtitle: "丰富的预置角色，即装即用",
    desc: "从全栈工程师到模拟面试官，从英语外教到旅行规划师，数字员工市场提供丰富的预置角色，一键安装即可使用。",
    highlights: [
      {
        title: "一键安装",
        desc: "浏览市场，发现适合的数字员工角色，一键安装到工作台",
      },
      {
        title: "分类丰富",
        desc: "官方推荐、专业咨询、创意文化、教育辅导、生活顾问、职场助手",
      },
      {
        title: "社区贡献",
        desc: "用户可以创建并发布自己的数字员工角色，分享给社区",
      },
      {
        title: "持续扩展",
        desc: "市场角色持续更新，覆盖更多行业和场景",
      },
    ],
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  },
  {
    id: "workflow",
    title: "可视化工作流",
    subtitle: "拖拽编排，让复杂流程自动化",
    desc: "像搭积木一样构建 AI 工作流。通过可视化拖拽编辑器，将 AI 调用、工具执行、人工审核、条件分支等节点串联，实现复杂业务流程自动化。",
    highlights: [
      {
        title: "拖拽编辑",
        desc: "可视化画布，拖拽节点和连线即可编排工作流",
      },
      {
        title: "丰富节点",
        desc: "触发、AI、工具、人工审核、条件、循环、等待、输出等 8 种节点",
      },
      {
        title: "人工审核",
        desc: "关键环节加入人工审核节点，保障输出质量和安全",
      },
      {
        title: "定时触发",
        desc: "支持 Cron 定时触发，工作流自动定时执行",
      },
    ],
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  },
  {
    id: "knowledge",
    title: "企业知识库",
    subtitle: "让 AI 基于你的知识回答问题",
    desc: "上传企业文档，AI 自动解析并建立向量索引。基于 RAG 技术，让数字员工能够基于企业私有知识进行精准问答，告别幻觉。",
    highlights: [
      {
        title: "多格式支持",
        desc: "PDF、Word、PPT、Excel、TXT、图片、音频、视频等全格式支持",
      },
      {
        title: "自动解析",
        desc: "上传即自动解析为知识片段，建立向量索引",
      },
      {
        title: "RAG 增强检索",
        desc: "检索增强生成，确保 AI 回答基于真实企业知识",
      },
      {
        title: "检索测试",
        desc: "内置检索测试功能，验证知识库检索效果",
      },
    ],
    icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    id: "skills",
    title: "技能生态",
    subtitle: "655+ 技能，无限扩展 AI 能力边界",
    desc: "连接钉钉、飞书、企微、微信公众号、小红书、抖音、微博等主流平台，655+ 技能覆盖信息获取、开发工具、创意工具等 8 大类别，支持用户自定义技能上传。",
    highlights: [
      {
        title: "655+ 技能",
        desc: "539 个免费技能 + 116 个付费技能，覆盖 8 大类别",
      },
      {
        title: "主流平台集成",
        desc: "钉钉、飞书、企微、小红书、抖音、微博、京东、淘宝等",
      },
      {
        title: "自定义技能",
        desc: "支持用户上传自定义技能，扩展 AI 能力边界",
      },
      {
        title: "热门技能",
        desc: "网页搜索、代码解释器、天气查询等高频技能开箱即用",
      },
    ],
    icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z",
  },
  {
    id: "operations",
    title: "运营管理",
    subtitle: "全方位掌控你的数字员工团队",
    desc: "仪表盘总览、监控中心、定时任务三大模块，从数字员工使用量、Token 消耗、响应时间到错误率，全面掌控 AI 数字员工团队运行状况。",
    highlights: [
      {
        title: "数据仪表盘",
        desc: "数字员工数、对话数、Token 消耗、任务完成等核心指标一目了然",
      },
      {
        title: "监控中心",
        desc: "总对话数、平均响应时间、错误率、Top 用户、技能安装排行",
      },
      {
        title: "定时任务",
        desc: "Cron 表达式配置定时任务，AI 自动按计划执行",
      },
      {
        title: "多渠道接入",
        desc: "支持多种渠道接入，统一管理企业 AI 服务",
      },
    ],
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            产品功能
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            从智能对话到运营管理，聚道云 AI
            为企业提供全方位的 AI 数字员工解决方案
          </p>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((f, i) => {
        const isReversed = i % 2 === 1;
        const bgClass = i % 2 === 0 ? "bg-white" : "bg-gray-50";
        return (
          <section key={f.id} id={f.id} className={`${bgClass} py-20`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`flex flex-col lg:flex-row gap-12 items-center ${isReversed ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Text side */}
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    <Icon d={f.icon} />
                    {f.subtitle}
                  </div>
                  <h2 className="text-3xl font-bold text-dark mb-4">
                    {f.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    {f.desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {f.highlights.map((h) => (
                      <div
                        key={h.title}
                        className="border border-gray-200 rounded-lg p-4 hover:border-primary/30 transition-colors"
                      >
                        <h4 className="font-semibold text-dark mb-1">
                          {h.title}
                        </h4>
                        <p className="text-sm text-gray-500">{h.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Visual side */}
                <div className="flex-1">
                  <div className="bg-dark rounded-2xl p-8 aspect-[4/3] flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="w-10 h-10 text-primary-light"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={f.icon}
                          />
                        </svg>
                      </div>
                      <p className="text-primary-light font-semibold text-lg">
                        {f.title}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">
                        {f.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            立即体验全部功能
          </h2>
          <p className="text-white/70 text-lg mb-8">
            零代码上手，分钟级部署，开启您的 AI 数字员工之旅
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#"
              className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              免费试用
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              查看定价
            </Link>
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
            featureList: features.map((f) => f.title).join(", "),
          }),
        }}
      />
    </>
  );
}
