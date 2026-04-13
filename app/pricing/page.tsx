import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "定价方案",
  description:
    "聚道云 AI 提供免费版、专业版和企业版三种方案，满足不同规模企业的 AI 数字员工需求。",
};

const plans = [
  {
    name: "免费版",
    price: "0",
    unit: "永久免费",
    desc: "适合个人用户和小团队体验",
    features: [
      "1 个数字员工",
      "基础对话功能",
      "50+ 免费技能",
      "1 个知识库 (50MB)",
      "5 个工作流",
      "社区支持",
    ],
    cta: "免费开始",
    highlight: false,
  },
  {
    name: "专业版",
    price: "299",
    unit: "元/月",
    desc: "适合中小企业，满足日常 AI 办公需求",
    features: [
      "10 个数字员工",
      "所有对话功能",
      "全部 655+ 技能",
      "5 个知识库 (2GB)",
      "无限工作流",
      "协作团队功能",
      "定时任务",
      "数据仪表盘",
      "邮件支持",
    ],
    cta: "开始试用",
    highlight: true,
  },
  {
    name: "企业版",
    price: "定制",
    unit: "按需定价",
    desc: "适合大型企业，提供完整的管控和定制能力",
    features: [
      "无限数字员工",
      "全部功能",
      "全部 655+ 技能",
      "无限知识库 (不限容量)",
      "无限工作流",
      "多渠道接入",
      "监控中心",
      "SSO 单点登录",
      "数据隔离与私有部署",
      "专属客户经理",
      "SLA 保障",
    ],
    cta: "联系销售",
    highlight: false,
  },
];

const faqs = [
  {
    q: "免费版有使用期限吗？",
    a: "免费版永久免费，没有试用期限制。您可以随时升级到专业版或企业版以获取更多功能。",
  },
  {
    q: "Token 费用如何计算？",
    a: "Token 费用根据您实际使用的 AI 模型和消耗量按需计费。平台上实时显示 Token 消耗和费用，让您对成本一目了然。不同模型的 Token 单价不同，您可以根据任务需求选择性价比最优的模型。",
  },
  {
    q: "支持哪些付款方式？",
    a: "我们支持支付宝、微信支付和银行转账。企业版客户还可以选择按月或按年付款，年付享受优惠。",
  },
  {
    q: "可以随时升级或降级方案吗？",
    a: "可以。您可以在账户设置中随时调整方案。升级立即生效，降级在当前计费周期结束后生效。",
  },
  {
    q: "企业版是否支持私有部署？",
    a: "是的。企业版支持私有部署，确保数据完全在您的控制之下。我们提供完整的部署文档和技术支持。",
  },
  {
    q: "如何获取技术支持？",
    a: "免费版用户可通过社区论坛获取帮助；专业版提供邮件支持，工作日 24 小时内响应；企业版提供专属客户经理和优先技术支持。",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            定价方案
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            选择适合您的方案，开始构建 AI 数字员工团队
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 flex flex-col ${
                  plan.highlight
                    ? "bg-primary text-white ring-4 ring-primary/30 scale-105"
                    : "bg-white border border-gray-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold mb-2 ${plan.highlight ? "text-white" : "text-dark"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${plan.highlight ? "text-white/70" : "text-gray-500"}`}
                >
                  {plan.desc}
                </p>
                <div className="mb-6">
                  <span
                    className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-dark"}`}
                  >
                    {plan.price === "定制" ? "" : "¥"}
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ml-1 ${plan.highlight ? "text-white/60" : "text-gray-400"}`}
                  >
                    {plan.unit}
                  </span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <svg
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlight ? "text-white/80" : "text-accent-green"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span
                        className={
                          plan.highlight ? "text-white/90" : "text-gray-600"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#"
                  className={`block text-center py-3 rounded-lg font-medium transition-colors ${
                    plan.highlight
                      ? "bg-white text-primary hover:bg-gray-100"
                      : "bg-primary text-white hover:bg-primary-dark"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-dark text-center mb-12">
            常见问题
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group border border-gray-200 rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-dark font-medium hover:bg-gray-50">
                  {faq.q}
                  <svg
                    className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div className="px-6 pb-4 text-sm text-gray-500 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            还有疑问？联系我们
          </h2>
          <p className="text-white/70 text-lg mb-8">
            我们的团队随时为您解答，帮您找到最合适的方案
          </p>
          <Link
            href="#"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            联系销售团队
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "聚道云 AI",
            description: "企业级 AI 数字员工平台",
            offers: plans
              .filter((p) => p.price !== "定制")
              .map((p) => ({
                "@type": "Offer",
                name: p.name,
                price: p.price,
                priceCurrency: "CNY",
                description: p.desc,
              })),
          }),
        }}
      />
    </>
  );
}
