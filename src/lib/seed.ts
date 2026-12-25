import { DatabaseSchema } from "@/types";

export function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();

  return {
    siteInfo: {
      companyName: "SHUYANG TIANQING MACHINERY EQUIPMENTS CO., LTD.",
      companyNameZh: "沭阳天庆机械设备有限公司",
      tagline: "20L–250L Steel Drums & Conical (Tapered) Steel Drum Manufacturer",
      taglineZh: "专业 20L–250L 钢桶及食品级锥形钢桶源头制造工厂",
      logoUrl: "",
      heroTitle: "Industrial & Food-Grade Steel Drums Engineered for Global Logistics",
      heroTitleZh: "专业制造食品级与工业级钢桶，助力全球降本增效出口",
      heroSubtitle:
        "Specialized in R&D and manufacturing of 20L to 250L open head and conical (tapered) steel drums. U.S. FDA food-grade coatings, SGS/CNAS tested, saving up to 70% on shipping and 80% on warehouse storage space.",
      heroSubtitleZh:
        "专注 20L–250L 各类开口钢桶、锥形钢桶及配件研发生产，广泛应用于番茄酱、果汁果酱、食品饮料、化工涂料及石化包装。采用美国 FDA 食品级内涂，通过 SGS/CNAS 检测，最高节省 70% 海运运费与 80% 仓储空间。",
      heroImageUrl: "/assets/photos/factory-aerial.jpg",
      aboutTitle: "Advanced Steel Drum Production Lines & Strict Air-Tightness QC",
      aboutTitleZh: "自动化制桶产线与 100% 气密性品质管控",
      aboutDescription:
        "SHUYANG TIANQING MACHINERY EQUIPMENTS CO., LTD. is a professional manufacturer engaged in the R&D and production of steel drums and related accessories from 20L to 250L. Equipped with high-pressure cleaning & pickling lines, automatic seaming machines, and gas air-tightness test stations, our drums are exported to Canada, Europe, Southeast Asia, the Middle East, and Africa.",
      aboutDescriptionZh:
        "沭阳天庆机械设备有限公司专业从事 20L–250L 各类钢桶、锥形钢桶及配套附件的研发与生产。工厂配备高压清洗酸洗设备、自动卷封与气密性在线检测产线及多工位气体试漏设备，产品远销加拿大、东南亚、中东、非洲及欧洲等全球市场，深受海内外食品与化工客户信赖。",
      stats: [
        {
          label: "Steel Drum Capacity Range",
          labelZh: "全系列钢桶规格覆盖",
          value: "20L–250L",
        },
        {
          label: "Shipping Cost Saved (Conical)",
          labelZh: "锥形桶最高节省运费",
          value: "70%",
        },
        {
          label: "Storage Space Saved",
          labelZh: "嵌套堆叠节省仓储空间",
          value: "80%",
        },
        {
          label: "Max Load per 40HQ Container",
          labelZh: "40HQ 高柜最高装柜量",
          value: "1,280 pcs",
        },
      ],
      advantages: [
        {
          title: "U.S. FDA Food-Grade Coating & SGS Certified",
          titleZh: "美国 FDA 食品级内涂 · SGS / CNAS 权威检测",
          description:
            "Food-grade epoxy phenolic resin interior coating compliant with U.S. FDA 21 CFR 175.300 for tomato paste, fruit juice, and jam.",
          descriptionZh:
            "内壁采用符合美国 FDA 食品级标准的环氧酚醛树脂涂层，安全适配番茄酱、浓缩果汁、果酱等高标准食品出口包装。",
        },
        {
          title: "Five-Layer Rolled Edge & 100% Gas Leak Tested",
          titleZh: "五层卷边密封工艺 · 逐桶自动气密性检测",
          description:
            "Precision 5-layer double seaming with 2 clamping ring options, verified by automated gas air-tightness testing equipment.",
          descriptionZh:
            "精密五层卷边结构搭配双款活动紧固钢箍可选，出厂前全线经自动卷封与气体试漏设备严格把关，确保长途海运零渗漏。",
        },
        {
          title: "Nestable Conical Design for Massive Logistics Savings",
          titleZh: "可嵌套锥形结构，大幅降低海运与仓储成本",
          description:
            "Stack 16–20 drums high (1,000 drums per 100 m²), load up to 1,280 drums per 40HQ, and unload 1,000 drums in ~30 minutes.",
          descriptionZh:
            "单垛可嵌套堆高 16–20 个，100 平米仓库可存约 1,000 只空桶；40HQ 高柜可装 920–1,280 只，千桶装卸仅需约 30 分钟。",
        },
      ],
      email: "ling@tianqing-machinery.com",
      phone: "+86 527 8355 8899",
      whatsapp: "8613800138000",
      address:
        "Room 1007, Floor 10, Yingbin Road, Software Industrial Area, Shuyang County, Jiangsu Province, China",
      addressZh: "中国江苏省宿迁市沭阳县迎宾大道软件产业园 10 楼 1007 室",
      workingHours: "Mon – Sat: 08:30 – 18:00 (GMT+8)",
      workingHoursZh: "周一至周六：08:30 – 18:00（北京时间 GMT+8）",
    },
    products: [
      {
        id: "prod-conical-215l",
        name: "215L Food-Grade Conical (Tapered) Steel Drum",
        nameZh: "215L 食品级锥形钢桶（蓝桶金漆内涂）",
        modelCode: "TQ-CD215",
        category: "Conical Steel Drums",
        categoryZh: "锥形钢桶系列",
        summary:
          "Nestable 215L tapered steel drum with U.S. FDA food-class interior coating, 5-layer rolled edge, and up to 1,280 pcs per 40HQ container.",
        summaryZh:
          "可嵌套式 215L 食品级锥形钢桶，美国 FDA 食品级内涂与五层卷边工艺，单 40HQ 货柜最高可装 1,280 只，显著降低海运与仓储成本。",
        description:
          "Specifically engineered for global export of tomato paste, fruit juice, jam, food ingredients, and specialty chemicals. The tapered body nests tightly when empty—saving 60–70% on shipping freight and 80% on warehouse space—while maintaining full structural strength with SPCC cold-rolled steel and optional 0.6–1.0 mm wall thickness configurations.",
        descriptionZh:
          "专为番茄酱、浓缩果汁、果酱及食品原料、精细化工等行业远洋出口打造。空桶锥形嵌套运输可节省 60%–70% 运费与 80% 仓储面积；采用优质冷轧钢板（SPCC），提供 0.6–1.0 mm 多种底/身/盖厚度组合，支持 ISDI 推荐 RAL 色卡外漆定制及两款活动封口钢箍。",
        images: [
          "/assets/photos/product-conical-215l-blue.jpg",
          "/assets/photos/product-conical-features.jpg",
          "/assets/photos/case-conical-logistics.jpg",
          "/assets/brochures/conical-product-features.jpg",
        ],
        highlights: [
          "U.S. FDA food-grade interior coating (SGS / CNAS tested)",
          "Save 60–70% on shipping freight & 80% on storage space via nestable stacking",
          "Up to 1,280 pcs per 40HQ container (68 pcs/pallet for 0.6–0.8 mm models)",
          "Five-layer rolled edge seam with 2 types of removable clamping rings",
          "ISDI RAL-based recommended exterior colors & custom logo printing",
        ],
        highlightsZh: [
          "采用美国 FDA 食品级内涂层，通过 SGS / CNAS 权威检测",
          "空桶可 16–20 个叠加嵌套，节省 60%–70% 运费与 80% 仓储空间",
          "40HQ 集装箱最高可装 1,280 只（每托盘 48–68 只，按厚度配置）",
          "五层精密卷边防漏结构，提供 2 种活动紧固钢箍选择",
          "支持 ISDI 标准 RAL 国际色卡外涂及客户专属丝印/喷码定制",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "TQ-CD215", valueZh: "TQ-CD215" },
          { label: "Capacity", labelZh: "公称容积", value: "215 L", valueZh: "215 L" },
          {
            label: "Inner Diameter (Top / Bottom)",
            labelZh: "桶体内径（上口 / 底部）",
            value: "550 / 512 mm",
            valueZh: "550 / 512 mm",
          },
          {
            label: "Height Options",
            labelZh: "桶体高度规格",
            value: "985 mm / 982 mm / 960 mm",
            valueZh: "985 mm / 982 mm / 960 mm",
          },
          {
            label: "Thickness (Bottom-Body-Lid)",
            labelZh: "钢板厚度组合（底-身-盖）",
            value: "0.6-0.7-0.6 / 0.8-0.7-0.8 / 0.8-0.8-0.8 / 1.0-0.9-0.8 / 1.0-1.0-1.0 mm",
            valueZh: "0.6-0.7-0.6 / 0.8-0.7-0.8 / 0.8-0.8-0.8 / 1.0-0.9-0.8 / 1.0-1.0-1.0 mm",
          },
          {
            label: "Unit Weight",
            labelZh: "单桶净重",
            value: "12.2 – 17.4 kg (by thickness)",
            valueZh: "12.2 – 17.4 kg（按厚度规格）",
          },
          {
            label: "40HQ Container Loading",
            labelZh: "40HQ 高柜装柜量",
            value: "920 – 1,280 pcs (48–68 pcs / pallet)",
            valueZh: "920 – 1,280 只（每托盘 48–68 只）",
          },
        ],
        applications: [
          "Tomato Paste Export",
          "Fruit Juice & Jam",
          "Food & Beverage Ingredients",
          "Petrochemical & Industrial Coatings",
        ],
        applicationsZh: [
          "出口级番茄酱无菌袋外包装",
          "浓缩果汁与果酱食品运输",
          "食品饮料大宗原料储运",
          "精细化工与工业涂料包装",
        ],
        moq: "1 × 20GP / 40HQ Container (Trial orders negotiable)",
        moqZh: "整柜起订（支持新客户小批量试单）",
        leadTime: "10–15 Days",
        leadTimeZh: "10–15 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-conical-210l",
        name: "210L Conical (Tapered) Steel Drum (Green Coating)",
        nameZh: "210L 标准出口锥形钢桶（工业绿涂装）",
        modelCode: "TQ-CD210",
        category: "Conical Steel Drums",
        categoryZh: "锥形钢桶系列",
        summary:
          "Lightweight 11.9 kg 210L (55 gal) tapered SPCC steel drum with 0.7/0.6/0.7 mm thickness and polyester resin powder exterior coating.",
        summaryZh:
          "轻量化 11.9 kg 设计的 210L（55 加仑）SPCC 冷轧钢锥形桶，盖/身/底厚 0.7/0.6/0.7 mm，内外高品质耐腐涂装。",
        description:
          "Built to strict Quality System Document standards (full capacity 220L, nominal 210L / 55 gal). Features precision 561±2 mm upper clamping diameter, 510±2 mm bottom inner diameter, and 985±3 mm overall height for effortless one-person handling and rapid container loading.",
        descriptionZh:
          "严格按质量体系技术标准制造（满口容积 220L，公称容积 210L / 55 加仑）。上口尺寸 561±2 mm，桶底内径 510±2 mm，总高 985±3 mm，单人即可轻松搬运，1,000 只钢桶装卸耗时约 30 分钟，兼顾轻量化与高抗压性能。",
        images: [
          "/assets/photos/product-conical-210l-drum.jpg",
          "/assets/photos/product-conical-210l-drawing.jpg",
          "/assets/brochures/conical-spec-sheet.jpg",
          "/assets/brochures/conical-specs-210l.jpg",
        ],
        highlights: [
          "Nominal capacity 210 L (Full capacity 220 L / 55 US Gallon)",
          "Optimized weight 11.9 ± 0.5 kg for easy single-person handling",
          "Cold-rolled SPCC steel: Lid 0.7 mm / Body 0.6 mm / Bottom 0.7 mm (±0.03 mm)",
          "Polyester resin powder exterior coating & food-grade interior liner",
          "100% air-tightness verified with automated gas leak testers",
        ],
        highlightsZh: [
          "公称容积 210 L（满口容积 220 L / 国际标准 55 加仑）",
          "单桶重 11.9 ± 0.5 kg，轻便坚固，单人无需叉车即可挪动空桶",
          "SPCC 优质冷轧板：盖 0.7 mm / 桶身 0.6 mm / 桶底 0.7 mm（±0.03 mm）",
          "外壁采用高附着力聚酯树脂粉末涂装，内壁可选食品级防锈内涂",
          "全线自动气密性试漏检测，完整附带工程尺寸图纸与质检记录",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "TQ-CD210", valueZh: "TQ-CD210" },
          { label: "Nominal / Full Volume", labelZh: "公称 / 满口容积", value: "210 L / 220 L (55 gal)", valueZh: "210 L / 220 L（55 加仑）" },
          {
            label: "Steel Plate Thickness",
            labelZh: "钢板厚度",
            value: "Lid 0.7±0.03 / Body 0.6±0.03 / Bottom 0.7±0.03 mm",
            valueZh: "盖 0.7±0.03 / 身 0.6±0.03 / 底 0.7±0.03 mm",
          },
          { label: "Total Height", labelZh: "总高度", value: "985 ± 3 mm", valueZh: "985 ± 3 mm" },
          {
            label: "Inner Diameter (Top / Bottom)",
            labelZh: "内径（上口 / 底部）",
            value: "550±2 mm / 510±2 mm",
            valueZh: "550±2 mm / 510±2 mm",
          },
          { label: "Unit Weight", labelZh: "单桶重量", value: "11.9 ± 0.5 kg", valueZh: "11.9 ± 0.5 kg" },
          { label: "Steel Material", labelZh: "桶体材质", value: "Cold Rolled Steel (SPCC)", valueZh: "冷轧钢板 (SPCC)" },
        ],
        applications: [
          "Fruit Puree & Concentrated Juice",
          "Edible Oils & Honey",
          "Chemical Liquids & Resins",
          "Agricultural & Export Packaging",
        ],
        applicationsZh: [
          "果浆、浓缩果汁出口包装",
          "食用油与蜂蜜大宗储运",
          "工业树脂与液体化工品",
          "农副产品加工与外贸出口",
        ],
        moq: "500 Pieces",
        moqZh: "500 只起订",
        leadTime: "10–15 Days",
        leadTimeZh: "10–15 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-open-head-200l",
        name: "Standard Open Head Steel Drum (200L)",
        nameZh: "200L 标准开口钢桶（食品级内涂 / 定制外色）",
        modelCode: "TQ-OH200",
        category: "Open Head Steel Drums",
        categoryZh: "标准开口钢桶",
        summary:
          "Heavy-duty 200L straight-wall open head steel drum (Ø560 × H900 mm) with food-grade epoxy phenolic resin interior and customizable exterior.",
        summaryZh:
          "经典 200L 直筒加强筋开口钢桶（直径 560 mm × 高 900 mm），食品级环氧酚醛树脂内涂，外色可按需定制。",
        description:
          "Manufactured with dual rolling hoops for superior impact resistance during sea and road transportation. Equipped with a full-removable lid and galvanized lever-lock clamping ring for easy filling, cleaning, and solid/viscous material discharge.",
        descriptionZh:
          "桶身冲压双道加强环筋，大幅提升海陆长途运输抗撞击与抗堆码变形能力。配备全开口可拆式桶盖与镀锌杠杆锁紧钢箍，装料、清洗及高粘度膏体/固体出料更加便捷高效。",
        images: [
          "/assets/photos/product-open-head-blue.jpg",
          "/assets/photos/product-open-head-interior.jpg",
          "/assets/photos/product-open-head-green.jpg",
          "/assets/brochures/company-profile.jpg",
        ],
        highlights: [
          "Standard 200 L capacity: Diameter 560 mm × Height 900 mm",
          "Food-grade epoxy phenolic resin interior coating for safe storage",
          "Reinforced rolling hoops prevent denting during heavy handling",
          "Quick-release galvanized clamping ring with leak-proof lid gasket",
          "Customizable exterior colors (blue, green, black, RAL shades)",
        ],
        highlightsZh: [
          "国际标准 200 L 容量：直径 560 mm × 高度 900 mm",
          "内壁喷涂食品级环氧酚醛树脂，防锈防腐、安全卫生",
          "双道加强环筋滚压成型，长途海运与堆码抗压不变形",
          "镀锌快拆锁紧箍配高密封垫圈，开盖便捷、密封可靠",
          "外色支持经典蓝、工业绿、定制色卡及企业标识定制",
        ],
        specs: [
          { label: "Model Number", labelZh: "产品型号", value: "TQ-OH200", valueZh: "TQ-OH200" },
          { label: "Diameter", labelZh: "直径", value: "560 mm", valueZh: "560 mm" },
          { label: "Height", labelZh: "高度", value: "900 mm", valueZh: "900 mm" },
          { label: "Capacity", labelZh: "容积", value: "200 L", valueZh: "200 L" },
          {
            label: "Interior Coating",
            labelZh: "内部涂层",
            value: "Food-grade epoxy phenolic resin",
            valueZh: "食品级环氧酚醛树脂",
          },
          {
            label: "Exterior Finish",
            labelZh: "外部颜色",
            value: "Customizable (Blue / Green / RAL Colors)",
            valueZh: "可定制（蓝色 / 绿色 / 任意 RAL 色号）",
          },
        ],
        applications: [
          "Chemical & Paint Packaging",
          "Petroleum & Lubricants",
          "Food Ingredients & Pastes",
          "Industrial Solid & Powder Storage",
        ],
        applicationsZh: [
          "化工与油漆涂料包装",
          "石油制品与工业润滑脂",
          "食品配料与膏状原料储存",
          "工业固体与粉料安全封装",
        ],
        moq: "200 Pieces",
        moqZh: "200 只起订",
        leadTime: "7–15 Days",
        leadTimeZh: "7–15 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-custom-20-250l",
        name: "20L–250L Custom Industrial Steel Drums & Accessories",
        nameZh: "20L–250L 全规格定制钢桶与配套附件（OEM/ODM）",
        modelCode: "TQ-OEM250",
        category: "Custom Steel Drums",
        categoryZh: "非标定制与配件",
        summary:
          "Full-range 20L to 250L open head, tight head, and conical steel drums with custom wall thickness, inner linings, clamping rings, and gaskets.",
        summaryZh:
          "覆盖 20L 至 250L 全容量区间，支持闭口桶、开口桶、锥形桶及钢箍、密封圈等全套配件按需定制。",
        description:
          "Whether you require small 20L–100L specialty drums for high-value chemicals or 200L–250L heavy-duty export drums, Shuyang Tianqing provides end-to-end customization including steel gauge selection, FDA/chemical-resistant coatings, UN-compliant packaging options, and branded exterior silk-screen printing.",
        descriptionZh:
          "无论您需要 20L–100L 小容量特种化工桶，还是 200L–250L 大容量出口重型桶，沭阳天庆均可提供从板厚选型、内涂体系（食品级/耐强酸碱化工涂）、封口钢箍与垫圈匹配，到外漆配色与客户 LOGO 印刷的一站式 OEM/ODM 定制服务。",
        images: [
          "/assets/photos/product-open-head-green.jpg",
          "/assets/photos/product-open-head-interior.jpg",
          "/assets/photos/product-conical-features.jpg",
        ],
        highlights: [
          "Flexible capacity range from 20L up to 250L",
          "Custom steel sheet thickness from 0.6 mm to 1.2 mm",
          "Multiple interior linings: raw steel, epoxy phenolic, PVDF, or food-grade",
          "Complete drum accessories: clamping rings, rubber gaskets, and bungs",
        ],
        highlightsZh: [
          "容量覆盖 20L 至 250L 全规格，满足多样化包装需求",
          "钢板厚度支持 0.6 mm – 1.2 mm 按承重与危包等级定制",
          "可选本色内壁、食品级环氧酚醛涂或耐腐蚀化工专用涂层",
          "同步供应配套活动钢箍、密封胶圈、桶盖及透气塞等全套配件",
        ],
        specs: [
          { label: "Model Series", labelZh: "产品系列", value: "TQ-OEM (20L–250L)", valueZh: "TQ-OEM (20L–250L)" },
          { label: "Drum Types", labelZh: "桶型分类", value: "Open Head / Tight Head / Conical", valueZh: "开口桶 / 闭口桶 / 锥形桶" },
          { label: "Thickness Range", labelZh: "可选板厚", value: "0.6 – 1.2 mm SPCC", valueZh: "0.6 – 1.2 mm 冷轧钢板" },
          { label: "Surface & Branding", labelZh: "外观与定制", value: "RAL Colors + Screen Printing / Stenciling", valueZh: "RAL 色卡烤漆 + 丝印/喷码 LOGO" },
        ],
        applications: [
          "Specialty Chemicals & Solvents",
          "Paints, Inks & Adhesives",
          "Food Processing & Agricultural Export",
          "Global OEM Packaging Distributors",
        ],
        applicationsZh: [
          "精细化工与工业溶剂",
          "油漆、油墨与胶粘剂行业",
          "食品加工与农产品深加工出口",
          "海外包装贸易商与 OEM 品牌代工",
        ],
        moq: "Negotiable by specification",
        moqZh: "按定制规格灵活商议",
        leadTime: "10–18 Days",
        leadTimeZh: "10–18 天",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
    ],
    gallery: [
      {
        id: "gal-factory-aerial",
        title: "Shuyang Tianqing Modern Manufacturing Base",
        titleZh: "沭阳天庆现代化钢桶生产基地鸟瞰",
        category: "factory",
        imageUrl: "/assets/photos/factory-aerial.jpg",
        description:
          "Modern large-span industrial workshop with rooftop solar array, organized logistics bays, and dedicated storage facilities in Shuyang, Jiangsu.",
        descriptionZh:
          "位于江苏沭阳的现代化大跨度制桶厂房，配备屋顶光伏节能系统与独立原料、成品及装柜物流区。",
        createdAt: now,
      },
      {
        id: "gal-equip-seaming",
        title: "Automatic Seaming & Air-Tightness Testing Line",
        titleZh: "全自动卷封与气密性在线检测产线",
        category: "equipment",
        imageUrl: "/assets/photos/equip-seaming-line.jpg",
        description:
          "Automated multi-station seaming and air-tightness testing equipment ensuring zero-leakage structural integrity across mass production.",
        descriptionZh:
          "多工位自动化卷封与在线气密性检漏产线，实现大批量生产下的稳定高密封一致性。",
        createdAt: now,
      },
      {
        id: "gal-equip-pickling",
        title: "High-Pressure Cleaning & Pickling Equipment",
        titleZh: "高压清洗与酸洗磷化前处理设备",
        category: "equipment",
        imageUrl: "/assets/photos/equip-pickling-1.jpg",
        description:
          "Continuous high-pressure degreasing, cleaning, and pickling line guaranteeing ultra-clean steel surfaces before food-grade coating.",
        descriptionZh:
          "连续式高压脱脂清洗与酸洗前处理产线，为后续食品级内涂与外烤漆提供洁净高附着力基材。",
        createdAt: now,
      },
      {
        id: "gal-equip-gas-test",
        title: "Automated Gas Leak Test Stations",
        titleZh: "自动气体试漏与耐压检测机组",
        category: "equipment",
        imageUrl: "/assets/photos/equip-gas-test-1.jpg",
        description:
          "Precision pneumatic gas pressure testing stations inspecting steel drums prior to final curing and packaging.",
        descriptionZh:
          "高精度气动试漏检测设备，在成品打包前逐批验证桶体焊缝与卷边气密性能。",
        createdAt: now,
      },
      {
        id: "gal-cert-all",
        title: "Quality System (IAF/CNAS), SGS & DPTC Test Reports",
        titleZh: "质量管理体系（IAF/CNAS）、SGS 及 DPTC 权威检测报告",
        category: "certificate",
        imageUrl: "/assets/photos/certifications-strip.jpg",
        description:
          "Certified quality management system alongside SGS U.S. FDA 21 CFR 175.300 coating test reports and DPTC inspection documentation.",
        descriptionZh:
          "拥有完整质量管理体系认证（IAF/CNAS）、SGS 食品接触涂层测试报告及 DPTC 检测证书，保障顺利出口清关。",
        createdAt: now,
      },
      {
        id: "gal-case-logistics",
        title: "Conical Drum Shipping & Warehouse Space Savings Comparison",
        titleZh: "锥形钢桶海运运费（省 70%）与仓储空间（省 80%）实景对比",
        category: "case",
        imageUrl: "/assets/photos/case-conical-logistics.jpg",
        description:
          "Real factory loading comparison demonstrating 60–70% shipping savings, 80% warehouse storage reduction (1,000 drums / 100 m²), and 30-minute unloading per 1,000 drums.",
        descriptionZh:
          "工厂真实装车与仓储实拍对比：嵌套装运节省 60%–70% 运费、100 平米可堆存 1,000 只桶，千桶装卸仅需 30 分钟。",
        createdAt: now,
      },
      {
        id: "gal-equip-overview",
        title: "Complete Factory Equipment Showcase",
        titleZh: "工厂全套核心制桶设备一览",
        category: "equipment",
        imageUrl: "/assets/brochures/equipment-showcase.jpg",
        description:
          "Full overview of our cleaning & pickling lines, dual gas test machines, and 4 automatic seaming & air-tightness testing stations.",
        descriptionZh:
          "完整展示清洗酸洗线、多套气体试漏机组及 4 套全自动卷封与气密性检测设备实景。",
        createdAt: now,
      },
    ],
    inquiries: [
      {
        id: "inq-demo-1",
        name: "Carlos Mendoza",
        email: "c.mendoza@agrofoods-export.es",
        company: "Iberia Tomato & Fruit Processing S.L.",
        phone: "+34 91 555 0148",
        country: "Spain",
        productId: "prod-conical-215l",
        productName: "215L Food-Grade Conical (Tapered) Steel Drum",
        quantity: "2 × 40HQ (2,560 pcs)",
        message:
          "Hello Shuyang Tianqing team, we need 215L conical steel drums with U.S. FDA food-grade epoxy phenolic coating for tomato paste export. Could you quote FOB Shanghai for 0.8-0.7-0.8 mm thickness (1,280 pcs per 40HQ)?",
        status: "new",
        createdAt: now,
      },
    ],
  };
}
