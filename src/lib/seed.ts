import { DatabaseSchema } from "@/types";

export function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();

  return {
    siteInfo: {
      companyName: "ApexPrecision Industrial Co., Ltd.",
      companyNameZh: "锐精工业精密制造有限公司",
      tagline: "ISO 9001 Certified Precision Manufacturing & Export Partner",
      taglineZh: "ISO 9001 认证源头工厂 · 精密工业零部件制造与出口伙伴",
      logoUrl: "",
      heroTitle: "Precision Industrial Components Built for Global Supply Chains",
      heroTitleZh: "专注精密工业零部件制造，直供全球供应链",
      heroSubtitle:
        "Direct manufacturer with 18+ years of OEM/ODM experience. Delivering CNC machined parts, hydraulic manifolds, and industrial valves to 45+ countries with strict quality inspection.",
      heroSubtitleZh:
        "深耕外贸制造 18 年以上的源头工厂，专注五轴 CNC 精密加工件、高压液压阀块及工业控制阀，出口全球 45+ 国家和地区，全批次严格质检。",
      heroImageUrl: "/demo/hero-factory.svg",
      aboutTitle: "Factory-Direct Manufacturing You Can Verify",
      aboutTitleZh: "看得见的实体工厂与可追溯品质管控",
      aboutDescription:
        "Founded in 2008, ApexPrecision operates an 18,000 m² modern manufacturing base equipped with 5-axis CNC machining centers, automated testing benches, and a dedicated CMM inspection lab. Every shipment is backed by full material traceability, CE/ISO certification, and responsive engineering support.",
      aboutDescriptionZh:
        "创立于 2008 年，拥有 18,000 平方米现代化生产基地，配备 32 台五轴 CNC 加工中心、自动化液压耐压测试台及蔡司三坐标检测实验室。每批出货均附带材质追溯报告与完整质检单，支持 CE/ISO 认证及快速工程响应。",
      stats: [
        {
          label: "Years of Export Experience",
          labelZh: "年外贸出口制造经验",
          value: "18+",
        },
        {
          label: "Modern Factory Area",
          labelZh: "现代化厂房面积",
          value: "18,000 m²",
        },
        {
          label: "Countries Exported",
          labelZh: "出口国家与地区",
          value: "45+",
        },
        {
          label: "On-Time Delivery Rate",
          labelZh: "订单准时交付率",
          value: "99.2%",
        },
      ],
      advantages: [
        {
          title: "OEM & ODM Customization",
          titleZh: "支持 OEM / ODM 来图来样定制",
          description:
            "Send your STEP/DWG drawings or physical samples. Rapid prototyping within 7–10 working days.",
          descriptionZh:
            "支持 STEP/DWG 图纸或实样开发，7~10 个工作日快速出样，提供免费可制造性评估。",
        },
        {
          title: "100% QC Inspection",
          titleZh: "100% 全检出货与报告追溯",
          description:
            "Every critical dimension is verified with Zeiss CMM, pressure tested, and shipped with inspection reports.",
          descriptionZh:
            "关键尺寸经蔡司三坐标检测，高压产品逐件试压，随货提供完整材质证明与检验报告。",
        },
        {
          title: "Flexible MOQ & Stable Lead Time",
          titleZh: "灵活起订量与稳定交期保障",
          description:
            "Support trial orders for new partners and scheduled monthly deliveries for long-term distributors.",
          descriptionZh:
            "支持新客户小批量试单，同时为长期海外经销商提供稳定月度排产与安全库存方案。",
        },
      ],
      email: "sales@apexprecision-mfg.com",
      phone: "+86 574 8820 6688",
      whatsapp: "8613800138000",
      address: "No. 168 Binhai Industrial Park, Ningbo, Zhejiang, China",
      addressZh: "中国浙江省宁波市滨海工业园区 168 号",
      workingHours: "Mon – Sat: 08:30 – 18:00 (GMT+8)",
      workingHoursZh: "周一至周六：08:30 – 18:00（北京时间 GMT+8）",
    },
    products: [
      {
        id: "prod-cnc-manifold",
        name: "High-Pressure Hydraulic Manifold Block",
        nameZh: "高压精密液压阀块（420 Bar）",
        modelCode: "AP-HM420",
        category: "Hydraulic Components",
        categoryZh: "液压核心部件",
        summary:
          "5-axis CNC machined alloy steel hydraulic manifold rated up to 420 bar, engineered for heavy construction and agricultural machinery.",
        summaryZh:
          "五轴 CNC 精密加工合金钢液压阀块，最高承压 420 Bar，专为重型工程机械与农业装备打造。",
        description:
          "Manufactured from forged 42CrMo4 alloy steel or 6061-T6 aerospace aluminum, our hydraulic manifold blocks feature burr-free internal cross-drilling, precision cartridge cavities, and 100% hydrostatic pressure testing before shipment.",
        descriptionZh:
          "采用锻造 42CrMo4 合金钢或 6061-T6 航空级铝合金制造，内部交叉油道经热能去毛刺与超声波清洗处理，精密插装阀孔精度稳定，出厂前 100% 进行静水压防漏测试。",
        images: ["/demo/product-hydraulic.svg", "/demo/factory-cnc-line.svg"],
        highlights: [
          "Working pressure up to 420 bar with 100% hydrostatic leak test",
          "Tolerance controlled within ±0.005 mm via 5-axis CNC machining",
          "Thermal deburring & ultrasonic cleaning for zero internal contamination",
          "Supports Sun, HydraForce, and Rexroth standard cartridge cavities",
          "Custom surface treatment: zinc-nickel plating, anodizing, or phosphating",
        ],
        highlightsZh: [
          "工作压力高达 420 Bar，出厂前 100% 静压耐压保压测试",
          "五轴 CNC 一次装夹加工，关键公差稳定控制在 ±0.005 mm",
          "热能去毛刺 + 超声波精密清洗，杜绝内部油道铁屑残留",
          "兼容 Sun、HydraForce、Rexroth 等国际主流插装阀孔标准",
          "支持镀锌镍、硬质阳极氧化、发黑磷化等多种防锈表面处理",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "AP-HM420", valueZh: "AP-HM420" },
          {
            label: "Material Options",
            labelZh: "可选材质",
            value: "42CrMo4 Steel / 6061-T6 Aluminum / Ductile Iron",
            valueZh: "42CrMo4 合金钢 / 6061-T6 铝合金 / 球墨铸铁",
          },
          {
            label: "Max Working Pressure",
            labelZh: "最大工作压力",
            value: "420 Bar (6,090 PSI)",
            valueZh: "420 Bar (6,090 PSI)",
          },
          {
            label: "Machining Tolerance",
            labelZh: "加工精度",
            value: "±0.005 mm",
            valueZh: "±0.005 mm",
          },
          {
            label: "Port Standards",
            labelZh: "油口标准",
            value: "BSPP / SAE / NPT / Metric",
            valueZh: "BSPP / SAE / NPT / 公制螺纹",
          },
          {
            label: "Certification",
            labelZh: "认证标准",
            value: "ISO 9001:2015 / CE / RoHS",
            valueZh: "ISO 9001:2015 / CE / RoHS",
          },
        ],
        applications: [
          "Excavators & Heavy Construction Equipment",
          "Agricultural Harvesters",
          "Industrial Hydraulic Presses",
          "Marine Deck Winches",
        ],
        applicationsZh: [
          "挖掘机与重型工程机械",
          "大型农业联合收割机",
          "工业液压成型压机",
          "船用甲板绞车系统",
        ],
        moq: "20 Pieces (Sample orders accepted)",
        moqZh: "20 件起订（支持小批量打样）",
        leadTime: "15–20 Days",
        leadTimeZh: "15–20 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-precision-valve",
        name: "Stainless Steel Pneumatic Control Valve",
        nameZh: "不锈钢气动控制阀（SS316L）",
        modelCode: "AP-SV316",
        category: "Industrial Valves",
        categoryZh: "工业阀门系列",
        summary:
          "Corrosion-resistant SS316L flanged control valve designed for chemical processing, food-grade lines, and automated water treatment.",
        summaryZh:
          "耐腐蚀 316L 不锈钢法兰气动控制阀，适用于化工管路、食品级产线及自动化水处理系统。",
        description:
          "Engineered for harsh industrial environments, the AP-SV316 series combines investment-cast SS316L bodies with PTFE/Viton high-cycle seals, ensuring over 500,000 leak-free actuations.",
        descriptionZh:
          "专为严苛工业介质环境设计，AP-SV316 系列采用硅溶胶精密铸造 316L 阀体搭配增强 PTFE/氟橡胶密封件，启闭寿命超过 50 万次无泄漏。",
        images: ["/demo/product-valve.svg", "/demo/factory-workshop.svg"],
        highlights: [
          "Investment-cast SS316L body with EN 10204 3.1 material certificate",
          "Bubble-tight shutoff (Class VI) with reinforced PTFE seat",
          "ISO 5211 direct mounting pad for pneumatic or electric actuators",
          "Wide operating temperature range from -20°C to +180°C",
        ],
        highlightsZh: [
          "精密铸造 SS316L 阀体，可提供 EN 10204 3.1 材质证明",
          "增强型 PTFE 阀座密封，达到 VI 级零气泡关断标准",
          "符合 ISO 5211 直接安装平台，便捷适配气动/电动执行器",
          "耐温范围广（-20°C 至 +180°C），适应多种腐蚀性介质",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "AP-SV316", valueZh: "AP-SV316" },
          {
            label: "Body Material",
            labelZh: "阀体材质",
            value: "ASTM A351 CF8M (SS316L)",
            valueZh: "ASTM A351 CF8M (316L 不锈钢)",
          },
          {
            label: "Nominal Size",
            labelZh: "公称通径",
            value: "DN15 – DN200 (1/2\" – 8\")",
            valueZh: "DN15 – DN200 (1/2\" – 8\")",
          },
          {
            label: "Pressure Rating",
            labelZh: "压力等级",
            value: "PN16 / PN40 / ANSI Class 150–300",
            valueZh: "PN16 / PN40 / 美标 150–300 磅",
          },
          {
            label: "Connection Type",
            labelZh: "连接方式",
            value: "Flanged / Tri-Clamp / Threaded",
            valueZh: "法兰 / 快装卡盘 / 螺纹连接",
          },
          {
            label: "Life Cycle",
            labelZh: "启闭寿命",
            value: "> 500,000 Cycles",
            valueZh: "> 500,000 次",
          },
        ],
        applications: [
          "Chemical & Petrochemical Processing",
          "Automated Water Treatment Plants",
          "Food & Beverage Production Lines",
          "Pharmaceutical Clean Rooms",
        ],
        applicationsZh: [
          "化工与石化流程管路",
          "自动化水处理工程",
          "食品饮料灌装产线",
          "制药洁净车间系统",
        ],
        moq: "50 Pieces",
        moqZh: "50 套起订",
        leadTime: "12–18 Days",
        leadTimeZh: "12–18 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-planetary-gearbox",
        name: "High-Torque Planetary Reducer Gearbox",
        nameZh: "高扭矩精密斜齿行星减速机",
        modelCode: "AP-PG120",
        category: "Power Transmission",
        categoryZh: "传动与减速设备",
        summary:
          "Low-backlash helical planetary gearbox for servo motors, robotic arms, and precision packaging automation lines.",
        summaryZh:
          "低背隙高精度斜齿行星减速机，专为伺服电机、工业机械臂及高速包装自动化产线设计。",
        description:
          "Case-hardened 20CrMnTi helical gears ground to DIN Class 5 precision deliver quiet operation (< 58 dB), high torsional rigidity, and maintenance-free lifetime synthetic grease lubrication.",
        descriptionZh:
          "采用 20CrMnTi 渗碳淬火精密磨齿（DIN 5 级），运行噪音低于 58 分贝，扭转刚性高，内置合成长效润滑脂与 IP65 密封结构，终身免维护。",
        images: ["/demo/product-gearbox.svg", "/demo/factory-cnc-line.svg"],
        highlights: [
          "Ultra-low backlash down to ≤ 3 arcmin for precision positioning",
          "Helical gear profile reduces operating noise below 58 dB",
          "IP65 sealed housing with lifetime synthetic lubrication",
          "Compatible with mainstream servo motor flanges worldwide",
        ],
        highlightsZh: [
          "超低背隙低至 ≤ 3 弧分，满足高精度伺服定位需求",
          "斜齿啮合设计，满载运行噪音低于 58 dB",
          "IP65 防护密封设计，出厂预注长效润滑脂终身免更换",
          "输入法兰全面兼容松下、安川、西门子、台达等主流伺服电机",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "AP-PG120", valueZh: "AP-PG120" },
          {
            label: "Frame Sizes",
            labelZh: "机座规格",
            value: "60 / 90 / 120 / 160 mm",
            valueZh: "60 / 90 / 120 / 160 mm",
          },
          {
            label: "Gear Ratios",
            labelZh: "速比范围",
            value: "3:1 to 100:1 (1-Stage & 2-Stage)",
            valueZh: "3:1 至 100:1（一级与二级减速）",
          },
          {
            label: "Rated Output Torque",
            labelZh: "额定输出扭矩",
            value: "45 – 850 Nm",
            valueZh: "45 – 850 Nm",
          },
          {
            label: "Precision Backlash",
            labelZh: "背隙精度",
            value: "≤ 3 arcmin (P1) / ≤ 5 arcmin (P2)",
            valueZh: "≤ 3 弧分 (P1) / ≤ 5 弧分 (P2)",
          },
          {
            label: "Protection Grade",
            labelZh: "防护等级",
            value: "IP65",
            valueZh: "IP65",
          },
        ],
        applications: [
          "Industrial Robotics & Gantry Systems",
          "Automated Packaging & Labeling Machinery",
          "CNC Routers & Laser Cutting Equipment",
          "Lithium Battery Production Lines",
        ],
        applicationsZh: [
          "工业机器人与桁架机械手",
          "高速自动包装与贴标机",
          "数控雕刻与激光切割设备",
          "新能源锂电自动化产线",
        ],
        moq: "10 Units",
        moqZh: "10 台起订",
        leadTime: "10–15 Days",
        leadTimeZh: "10–15 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-cnc-housing",
        name: "Custom 5-Axis CNC Machined Motor Housing",
        nameZh: "五轴 CNC 定制铝合金电机壳体",
        modelCode: "AP-CH7075",
        category: "Custom CNC Parts",
        categoryZh: "非标 CNC 定制件",
        summary:
          "Lightweight 7075-T6 aluminum motor & sensor enclosure with integrated cooling fins and hard-anodized finish.",
        summaryZh:
          "轻量化 7075-T6 航空铝一体成型散热电机壳体，支持高密度薄壁散热鳍片与硬质阳极氧化。",
        description:
          "Built strictly to customer drawings for EV powertrains, drones, and industrial automation sensors. Full DFM engineering review provided prior to production.",
        descriptionZh:
          "严格按照客户 3D 图纸定制生产，广泛用于新能源汽车电驱、工业伺服电机及无人机驱动模块，生产前 24 小时内提供专业 DFM 工艺评估。",
        images: ["/demo/product-cnc.svg", "/demo/factory-workshop.svg"],
        highlights: [
          "One-piece billet machining with thin-wall cooling fin precision",
          "Type III hard anodizing for superior wear and salt-spray resistance",
          "Free DFM manufacturability feedback within 24 hours of drawing receipt",
          "Full CMM dimensional report included with every batch",
        ],
        highlightsZh: [
          "整块铝坯五轴一体铣削，薄壁散热鳍片不变形",
          "支持三级硬质阳极氧化，具备优异耐磨与抗盐雾腐蚀性能",
          "收到图纸 24 小时内免费提供 DFM 工艺优化建议",
          "每批次随货附带三坐标（CMM）全尺寸检测报告",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "AP-CH7075", valueZh: "AP-CH7075" },
          {
            label: "Material",
            labelZh: "常用材质",
            value: "Aluminum 6061-T6 / 7075-T6",
            valueZh: "铝合金 6061-T6 / 7075-T6",
          },
          {
            label: "Surface Finish",
            labelZh: "表面处理",
            value: "Bead Blasting + Hard Anodizing (Black/Clear)",
            valueZh: "喷砂 + 硬质阳极氧化（黑色/本色）",
          },
          {
            label: "Flatness / Concentricity",
            labelZh: "平面度/同轴度",
            value: "0.01 mm",
            valueZh: "0.01 mm",
          },
          {
            label: "Accepted Drawing Formats",
            labelZh: "支持图纸格式",
            value: "STEP, IGES, X_T, DWG, PDF",
            valueZh: "STEP, IGES, X_T, DWG, PDF",
          },
        ],
        applications: [
          "Electric Vehicle Drive Units",
          "Industrial Servo Motors",
          "UAV & Autonomous Robotics",
          "Medical Diagnostic Devices",
        ],
        applicationsZh: [
          "新能源电动车驱动系统",
          "工业伺服电机外壳",
          "无人机与特种机器人",
          "精密医疗诊断设备",
        ],
        moq: "50 Pieces (Prototypes from 1 pc)",
        moqZh: "50 件起订（打样 1 件起接）",
        leadTime: "7–14 Days",
        leadTimeZh: "7–14 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    gallery: [
      {
        id: "gal-1",
        title: "18,000 m² Automated Assembly & Machining Facility",
        titleZh: "18,000 m² 现代化恒温加工与装配车间",
        category: "factory",
        imageUrl: "/demo/factory-workshop.svg",
        description:
          "Clean, temperature-controlled production workshop organized under 6S lean manufacturing standards.",
        descriptionZh:
          "严格执行 6S 精益生产管理标准的恒温洁净车间，覆盖下料、精加工、清洗装配到出口包装全流程。",
        createdAt: now,
      },
      {
        id: "gal-2",
        title: "DMG & Mazak 5-Axis CNC Machining Line",
        titleZh: "32 台五轴 CNC 自动化精密加工产线",
        category: "equipment",
        imageUrl: "/demo/factory-cnc-line.svg",
        description:
          "32 high-precision CNC machining centers running 24/7 with automated pallet changers for stable mass production.",
        descriptionZh:
          "配备进口德玛吉与马扎克五轴加工中心，搭载自动托盘交换系统，实现 24 小时连续稳定批量生产。",
        createdAt: now,
      },
      {
        id: "gal-3",
        title: "ISO 9001:2015 Quality Management Certificate",
        titleZh: "ISO 9001:2015 国际质量管理体系认证",
        category: "certificate",
        imageUrl: "/demo/cert-iso9001.svg",
        description:
          "Audited annually by TÜV Rheinland covering precision metal machining, hydraulic assembly, and export quality control.",
        descriptionZh:
          "通过德国莱茵 TÜV 年度审核认证，覆盖精密机加工、液压组件装配及出口出货质量管控体系。",
        createdAt: now,
      },
      {
        id: "gal-4",
        title: "CE Machinery & Pressure Equipment Compliance",
        titleZh: "欧盟 CE 机械与承压设备合规认证",
        category: "certificate",
        imageUrl: "/demo/cert-ce.svg",
        description:
          "Full European Union CE compliance documentation ready for smooth customs clearance.",
        descriptionZh:
          "具备完整的欧盟 CE 符合性声明及检测文件，助力欧洲客户快速顺利清关。",
        createdAt: now,
      },
      {
        id: "gal-5",
        title: "Long-Term OEM Supply to European Construction Equipment Brands",
        titleZh: "欧洲知名工程机械品牌 5 年期 OEM 出口合作案例",
        category: "case",
        imageUrl: "/demo/case-europe.svg",
        description:
          "Over 120,000 hydraulic manifolds exported to Germany and Italy over the past 5 years with < 0.08% defect rate.",
        descriptionZh:
          "近 5 年累计向德国、意大利客户稳定交付超 120,000 套精密液压阀块，不良率持续低于 0.08%。",
        createdAt: now,
      },
    ],
    inquiries: [
      {
        id: "inq-demo-1",
        name: "Marcus Weber",
        email: "m.weber@rhein-hydraulik.de",
        company: "Rhein Hydraulik GmbH",
        phone: "+49 211 555 0192",
        country: "Germany",
        productId: "prod-cnc-manifold",
        productName: "High-Pressure Hydraulic Manifold Block",
        quantity: "150 pcs / quarter",
        message:
          "Hello, we are looking for a reliable OEM supplier for 42CrMo4 hydraulic manifold blocks. Could you share your standard lead time and pricing for 150 pcs per quarter?",
        status: "new",
        createdAt: now,
      },
    ],
  };
}
