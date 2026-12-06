/**
 * 品牌与站点配置
 * ------------------------------------------------------------
 * 品牌、域名与联系信息统一在此维护。
 * 尚未确认的字段保持为空，页面会以「待配置」状态渲染，不会编造信息。
 */

export const site = {
  /** 品牌名称（页面标题、页脚、版权行） */
  brandName: '恒心于科技',
  /** 顶部导航 Wordmark（建议短小、全大写） */
  wordmark: 'QDHXY',
  /** 品牌副标 / 定位（页脚、Meta 中使用） */
  descriptor: 'Search Growth Studio',
  /** 正式域名，需与 astro.config.mjs 中的 site 保持一致 */
  siteUrl: 'https://qdhxy.tech',
  locale: 'zh-CN',

  /** 企业出海栏目的方形分享图（微信等平台的缩略图，800×800） */
  shareImage: '/images/global/share-global.jpg',

  seo: {
    title: '搜索增长、GEO 与独立站建设',
    description:
      '将搜索策略、内容架构与工程实现结合，提供程序化 SEO、生成式引擎优化（GEO）与高性能独立站建设服务。',
  },

  contact: {
    /** 商业邮箱，留空时页面显示「待配置」 */
    email: 'wanghengxian@qdhxy.tech',
    /** 联系电话，留空时页面显示「待配置」 */
    phone: '17554200155',
    /** 所在城市，留空时页面显示「待配置」 */
    location: '青岛 / 即墨',
    /** 预约表单 / 日历链接，留空时所有咨询按钮指向联系页面 */
    bookingUrl: '',
    /**
     * 表单接收地址（Formspree、Baserow、自建 API 等）。
     * 留空时表单不会假装提交成功，而是明确提示“尚未连接”。
     */
    formEndpoint: 'https://formspree.io/f/mwlelajl',
  },

  /**
   * 隐私政策与法律主体信息。
   * 主体信息依据公开工商年报补充；数据实践按当前实际配置维护。
   */
  legal: {
    entityName: '青岛恒心于科技有限公司',
    registrationInfo: '统一社会信用代码：91370282MA3NUE5234',
    /** 对外公开到区级，避免公开具体住宅地址 */
    address: '山东省青岛市即墨区',
    jurisdiction: '中华人民共和国（山东省青岛市）',
    effectiveDate: '2020年3月6日',
    privacyEmail: 'wanghengxian@qdhxy.tech',
    retentionPeriod: '180 天',
    /** 表单接收服务商 */
    formProcessor: 'Formspree',
    /** 网站托管服务商 */
    hostingProvider: 'Cloudflare',
    /** 访问分析工具，按实际配置填写 */
    analytics: 'Cloudflare Web Analytics',
    /** 当前跨境处理情况 */
    crossBorderTransfer: '是（通过 Cloudflare 全球网络处理）',
  },

  nav: [
    { label: '首页', href: '/' },
    { label: '服务', href: '/services/' },
    { label: '成功案例', href: '/work/' },
    { label: '洞察文章', href: '/insights/' },
    { label: '企业出海', href: '/global/' },
    { label: '关于我们', href: '/about/' },
  ],

  /** 预约按钮的文案，可统一修改 */
  cta: {
    nav: '预约策略咨询',
    heroPrimary: '预约策略咨询',
    heroSecondary: '探索我们的服务',
    final: '讨论你的项目',
  },
} as const;

export type SiteConfig = typeof site;
