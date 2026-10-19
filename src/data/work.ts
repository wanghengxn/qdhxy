export interface WorkCase {
  slug: string;
  index: string;
  title: string;
  /** 项目归属；自有项目不虚构客户名称。 */
  client: string;
  statusLabel: string;
  /** 线上站点地址与展示用域名。 */
  url: string;
  domain: string;
  summary: string;
  industry: string;
  services: string[];
  period: string;
  /** 项目背景：目标市场、业务模式与约束。 */
  context: string[];
  /** 启动阶段的关键判断。 */
  diagnosis: string[];
  /** 策略：针对问题做出的核心决策。 */
  strategy: {
    title: string;
    body: string;
  }[];
  /** 实施：按阶段记录实际完成的工作。 */
  implementation: {
    phase: string;
    title: string;
    body: string;
  }[];
  /** 结果：只填写可公开核对的事实，不估算流量与排名。 */
  results: {
    label: string;
    value: string;
    note: string;
  }[];
  disclaimer: string;
}

const sharedDisclaimer =
  '本案例依据网站公开可访问的页面结构整理，不包含未公开的流量、排名或收入数据。案例描述的是项目设计与实施范围，不代表对搜索结果的保证。';

/**
 * 案例数据源。新增案例时只需在此追加对象，
 * /work/ 列表页与 /work/[slug]/ 详情页会自动生成。
 */
export const workCases: WorkCase[] = [
  {
    slug: 'desheddingtools',
    index: '01',
    title: 'Deshedding Tools：宠物除毛内容站',
    client: '自有项目',
    statusLabel: '已上线 · 持续运营',
    url: 'https://desheddingtools.com/',
    domain: 'desheddingtools.com',
    summary:
      '面向英文养宠人群的除毛主题内容站。以犬、猫、马三类物种拆出独立入口，用一篇完整的除毛刷指南承接核心搜索，再把使用问题、工具选择与购买建议分散到可扩展的页面层级。',
    industry: '宠物护理 / 宠物用品',
    services: [
      '细分领域研究',
      '关键词与意图分组',
      '内容架构',
      '英文内容生产',
      'Affiliate 内容',
      '技术 SEO',
    ],
    period: '近期上线 · 持续运营',
    context: [
      '宠物除毛是一个需求稳定但意图分散的领域：用户会搜索具体的工具名称，也会问不同物种的掉毛原因、梳毛频率以及工具是否会伤害皮肤。',
      '项目以英语市场为目标，采用内容站 + Affiliate 的方式：先用信息型内容建立主题相关性，再在具备购买意图的页面提供工具参考。',
      '约束条件是新域名、没有品牌搜索，也没有历史内容积累；页面必须从上线第一天起就承担明确的关键词任务，否则很难在索引后获得测试流量。',
    ],
    diagnosis: [
      '核心难点不是缺少关键词，而是关键词分属不同层级：工具词、物种词与问题词需要不同的页面承接，不能指望一篇文章同时覆盖。',
      '如果只做一篇大而全的文章，页面会同时争夺多个意图，标题、结构和内链都难以聚焦；如果按每个关键词单独建页，又容易产生内容重叠与薄页。',
      '更合理的路径是先确定一个核心工具主题，再按物种与使用场景拆分支持页面，让首页与支柱页承担主题定义，长尾页承担具体问题。',
    ],
    strategy: [
      {
        title: '以物种作为第一层入口',
        body: '首页之外分别建立犬、猫、马三个物种页面，对应 “dog deshedding tool”“cat shedding brush”“horse shedding blade” 等具体搜索。物种是用户最自然的分类方式，也让后续内容有稳定归属。',
      },
      {
        title: '用一篇支柱指南承接核心词',
        body: '以 “Deshedding Brush: The Complete Guide for Dogs, Cats & Horses” 作为主题支柱，集中解释工具类型、适用毛发、使用方法和注意事项，并通过内链把权重分配给物种页与博客文章。',
      },
      {
        title: '信息内容与商业内容分层',
        body: '使用与护理问题保持信息型写法；涉及工具推荐的段落说明选择标准、适用条件与局限，并放置 Affiliate 披露。避免在纯信息页面强行堆叠购买链接。',
      },
    ],
    implementation: [
      {
        phase: '01',
        title: '主题与页面地图',
        body: '确定首页、三个物种页、博客与政策页的职责；为每一类页面标注目标意图、核心问题、内链入口与更新方式，避免同一关键词由多个页面竞争。',
      },
      {
        phase: '02',
        title: '支柱内容与支持文章',
        body: '完成除毛刷完整指南，并从犬类场景扩展出基础使用与工具选择文章。正文统一使用可扫描的结构：适用对象、判断标准、步骤、常见错误与 FAQ。',
      },
      {
        phase: '03',
        title: '技术基础与信任页面',
        body: '配置页面标题与描述、规范化 URL、站点地图和移动端布局；补齐 Affiliate 披露、Cookie 政策与投稿说明，让商业关系对用户和搜索引擎都清晰可见。',
      },
    ],
    results: [
      {
        label: '站点状态',
        value: '已上线',
        note: '公开页面、站点地图与政策页均可访问；项目处于持续运营阶段。',
      },
      {
        label: '内容结构',
        value: '3 个物种入口',
        note: '犬、猫、马三个物种页，加一篇支柱指南与支持文章。',
      },
      {
        label: '自然流量',
        value: '未披露',
        note: '没有提供可核对的 Search Console 或分析数据，因此不使用估算值。',
      },
      {
        label: '排名表现',
        value: '未披露',
        note: '不引用第三方工具的估算排名、流量或收入数据。',
      },
    ],
    disclaimer: sharedDisclaimer,
  },
  {
    slug: 'hat-hangers',
    index: '02',
    title: 'Hat Hangers：帽子收纳指南站',
    client: '自有项目',
    statusLabel: '已上线 · 持续运营',
    url: 'https://hat-hangers.com/',
    domain: 'hat-hangers.com',
    summary:
      '围绕帽子收纳建立的英文内容站。以帽子类型、安装位置与产品对比组织页面，覆盖从「如何收纳不变形」到「买哪一款挂架」的完整决策路径。',
    industry: '家居收纳 / 帽子配件',
    services: [
      '关键词与意图分组',
      '购买指南与评测',
      '对比页设计',
      'Affiliate 内容',
      '技术 SEO',
    ],
    period: '近期上线 · 持续运营',
    context: [
      '帽子收纳同时包含信息需求和购买需求：用户会问如何保存棒球帽、牛仔帽和礼帽，也会直接比较挂架、挂钩、帽架与收纳盒。',
      '项目采用购买指南 + 对比 + 使用教程的内容组合，以 Amazon Affiliate 作为主要变现方式。',
      '作为新站，项目没有品牌搜索和用户评价积累，需要依靠具体场景、清晰的选择标准和可核对的产品信息建立可信度。',
    ],
    diagnosis: [
      '如果只做 “best hat hangers” 这类商业词，新站会直接进入竞争最激烈的页面类型，且缺少支持内容来证明主题相关性。',
      '如果只写收纳技巧，流量与购买意图之间又缺少承接页面，变现路径不完整。',
      '需要把「帽子类型 × 安装方式 × 使用场景」拆成可组合的页面结构，让教程、对比和榜单各自承担一个明确阶段。',
    ],
    strategy: [
      {
        title: '按帽型与安装方式拆分',
        body: '建立棒球帽、牛仔帽、衣柜、墙面、门后等页面，分别对应 “hat hanger for baseball caps”“hat hanger for wall” 等具体搜索。分类维度来自用户描述问题的方式，而不是内部产品目录。',
      },
      {
        title: '榜单与对比承接购买决策',
        body: '购买指南给出统一的评估标准：承重、帽型适配、安装方式、空间占用与价格区间；对比页则解释两类方案分别适合谁，避免只罗列产品链接。',
      },
      {
        title: '用教程内容建立主题深度',
        body: '补充「如何挂帽子不损伤形状」「小衣柜如何收纳」等问题型文章，与产品页双向内链，让信息内容为商业页面提供上下文。',
      },
    ],
    implementation: [
      {
        phase: '01',
        title: '搜索意图分组',
        body: '将关键词分为 how-to、best、versus、for + 帽型或位置四类，分别映射到教程、榜单、对比和场景页；同一个查询意图只保留一个主页面。',
      },
      {
        phase: '02',
        title: '页面模板与内容生产',
        body: '统一购买指南的表格、优缺点与适用人群模块；对比页聚焦差异与取舍；教程页使用步骤化结构，并在相关位置链接到具体方案。',
      },
      {
        phase: '03',
        title: '上线与披露',
        body: '完成站点地图、页面元信息与移动端适配；在显著位置放置 Affiliate 披露、隐私与关于页面，明确内容来源与利益关系。',
      },
    ],
    results: [
      {
        label: '站点状态',
        value: '已上线',
        note: '公开页面与站点地图可访问，内容按主题持续补充。',
      },
      {
        label: '内容结构',
        value: '16 个公开 URL',
        note: '覆盖首页、榜单、对比、帽型与位置页、教程和博客。',
      },
      {
        label: '自然流量',
        value: '未披露',
        note: '没有提供可核对的 Search Console 或分析数据，因此不使用估算值。',
      },
      {
        label: '变现方式',
        value: 'Affiliate',
        note: '通过购买指南与产品对比承接 Amazon Affiliate；转化数据未公开。',
      },
    ],
    disclaimer: sharedDisclaimer,
  },
  {
    slug: 'petmemorylane',
    index: '03',
    title: 'Pet Memory Lane：宠物纪念内容站',
    client: '自有项目',
    statusLabel: '已上线 · 持续运营',
    url: 'https://petmemorylane.com/',
    domain: 'petmemorylane.com',
    summary:
      '面向宠物离世场景的英文站点。以纪念礼品、吊坠、骨灰盒、墓碑与纪念石分类承接产品需求，同时用内容页解释材质、定制与选择方式。',
    industry: '宠物纪念 / 礼品与纪念品',
    services: [
      '细分领域研究',
      '信息架构',
      '分类页内容',
      '购买指南',
      'Affiliate 内容',
      '技术 SEO',
    ],
    period: '近期上线 · 持续运营',
    context: [
      '宠物纪念是一个情绪敏感、决策周期较长的领域。用户通常在失去宠物后搜索纪念方式、产品类型、定制细节与价格范围。',
      '项目以分类页承接明确的产品需求，以内容页回答「如何选择」「是否适合户外」「如何保存」等问题，采用 Affiliate 与产品推荐的方式。',
      '新域名意味着没有品牌信任基础；在这个主题下，语气、信息准确性和商业披露的重要性高于普通消费品网站。',
    ],
    diagnosis: [
      '直接销售的产品页难以单独建立信任，尤其在用户处于悲伤状态时；但只有情感内容也无法帮助用户完成具体选择。',
      '纪念产品差异很大：吊坠、骨灰盒、墓碑、纪念石在材质、尺寸、定制方式和适用场景上并不通用，无法用单一页面覆盖。',
      '需要同时处理信息意图与商业意图，并避免在敏感主题上过度承诺、制造焦虑，或使用不准确的材质与保存说明。',
    ],
    strategy: [
      {
        title: '按纪念形式建立分类',
        body: '首页导航分为 Gifts、Pendants、Urns、Grave Markers、Stones，并为狗、猫纪念与失去宠物后的礼物建立专题入口，对应不同的搜索表达。',
      },
      {
        title: '用选择指南降低决策成本',
        body: '分类页不只展示产品，还解释材质、尺寸、个性化方式、户外耐久性与配送、刻字等实际问题，让用户在比较时有统一标准。',
      },
      {
        title: '克制语气与清晰披露',
        body: '内容保持平静、事实性的表达，不对哀伤过程作出承诺；Affiliate 关系与编辑原则独立说明，避免商业信息混入情感表达。',
      },
    ],
    implementation: [
      {
        phase: '01',
        title: '信息架构与分类',
        body: '确定五类产品入口、狗与猫纪念专题、失宠礼物与编辑内容的关系；为每个分类定义目标查询、页面职责和内部链接路径。',
      },
      {
        phase: '02',
        title: '分类内容与购买指南',
        body: '为分类页补充选择标准、常见问题与对比信息；在适合的页面加入产品参考与 Affiliate 链接，并保持编辑说明与商业内容的边界。',
      },
      {
        phase: '03',
        title: '信任页面与上线',
        body: '补齐 About、Contact、Editorial Policy、Affiliate Disclosure 与 Privacy Policy；配置站点地图、元信息、移动端布局并提交搜索引擎。',
      },
    ],
    results: [
      {
        label: '站点状态',
        value: '已上线',
        note: '公开页面与站点地图可访问，项目处于持续运营阶段。',
      },
      {
        label: '内容结构',
        value: '5 个产品分类',
        note: 'Gifts、Pendants、Urns、Grave Markers、Stones，另有狗猫纪念与失宠礼物入口。',
      },
      {
        label: '自然流量',
        value: '未披露',
        note: '没有提供可核对的 Search Console 或分析数据，因此不使用估算值。',
      },
      {
        label: '变现方式',
        value: 'Affiliate',
        note: '通过产品分类与指南承接推荐链接；转化数据未公开。',
      },
    ],
    disclaimer: sharedDisclaimer,
  },
  {
    slug: 'haiyongchang',
    index: '04',
    title: 'Haiyongchang Electronics：连接器 B2B 站',
    client: '青岛海永昌电子有限公司',
    statusLabel: '已上线 · 持续运营',
    url: 'https://haiyongchang.tech/',
    domain: 'haiyongchang.tech',
    summary:
      '面向海外采购与工程师的英文 B2B 站点。以产品目录、兼容替代页、应用场景页与技术文章组织 63 个公开页面，把型号选型、替代与询价意图分别落到对应页面。',
    industry: '电子连接器 / 端子制造',
    services: [
      '英文 B2B 站点建设',
      '产品信息架构',
      '兼容替代页策略',
      '应用场景内容',
      '技术 SEO',
      '结构化数据',
    ],
    period: '近期上线 · 持续运营',
    context: [
      '电子连接器是典型的 B2B 采购品类：海外买家会搜索具体型号、兼容替代、应用场景和认证要求，决策链通常同时包含工程师与采购。',
      '项目需要把一家中国制造商的产能、认证与产品信息，组织成海外买家可以理解和核验的英文页面，而不是只呈现一份产品目录。',
      '站点覆盖连接器、端子、护套、风扇叶轮与注塑件等品类。公开信息显示，企业自 2003 年起从事相关制造，并具备 ISO 9001、ISO 14001、RoHS、REACH 与部分 UL 认证。',
    ],
    diagnosis: [
      '产品型号与品类名称分散，单靠首页或产品列表无法承接「型号 + 兼容 + 应用」的组合搜索。',
      'B2B 买家不仅搜索产品名称，也会搜索 JST、Molex、TE 等品牌的兼容替代型号；这类需求需要独立页面解释尺寸、参数与替换边界。',
      '认证、产能与应用信息如果只集中在 About 页面，采购方难以在选型阶段建立信任，需要把信任信息放到决策路径附近。',
    ],
    strategy: [
      {
        title: '三层产品结构',
        body: '以产品目录作为总入口，向下建立具体品类与型号页面，再通过兼容替代和应用场景页承接更长尾的搜索。每一层只回答一类问题，避免同一关键词由多个页面竞争。',
      },
      {
        title: '用兼容替代页承接型号搜索',
        body: '围绕 JST、Molex、TE 等常见系列建立 compatible / alternative 页面，集中说明尺寸、间距、材料与适用边界，并统一使用兼容或替代表述，降低采购方的判断成本。',
      },
      {
        title: '应用场景连接产品与行业',
        body: '按冰箱、洗衣机、空调、洗碗机、HVAC 与汽车建立应用页，把产品参数放回具体装配环境，并为技术文章与产品页提供内链上下文。',
      },
    ],
    implementation: [
      {
        phase: '01',
        title: '产品目录与页面模型',
        body: '梳理 LBS 系列、环形端子、U 型端子、2.8/4.8/6.3mm 连接器、护套、风扇叶轮与注塑件等品类，建立统一的产品页字段：规格、材料、认证、适配范围与询价入口。',
      },
      {
        phase: '02',
        title: '替代型号与行业应用',
        body: '完成 JST、Molex、TE 等兼容替代页，以及家电、HVAC、汽车等应用页；统一参数表、说明文字与交叉内链，让工程师可以快速核对，也让采购可以继续询价。',
      },
      {
        phase: '03',
        title: '技术 SEO 与信任页面',
        body: '配置 canonical、hreflang、Organization 与 WebSite 结构化数据、站点地图与移动端布局；补充认证页与技术博客，并用询价表单承接商业意图。',
      },
    ],
    results: [
      {
        label: '站点状态',
        value: '已上线',
        note: '公开页面、站点地图与询价入口均可访问；项目处于持续运营阶段。',
      },
      {
        label: '内容规模',
        value: '63 个公开 URL',
        note: '包含产品、兼容替代、应用、认证、博客与政策页面。',
      },
      {
        label: '自然流量',
        value: '未披露',
        note: '没有提供可核对的 Search Console 或分析数据，因此不使用估算值。',
      },
      {
        label: '询盘转化',
        value: '未披露',
        note: '不引用未经核对的询盘量、成交额或广告数据。',
      },
    ],
    disclaimer: sharedDisclaimer,
  },
];
