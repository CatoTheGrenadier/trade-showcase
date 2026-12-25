import { DatabaseSchema } from "@/types";

export function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();

  return {
    siteInfo: {
      companyName: "ApexPrecision Industrial Co., Ltd.",
      tagline: "ISO 9001 Certified Precision Manufacturing & Export Partner",
      logoUrl: "",
      heroTitle: "Precision Industrial Components Built for Global Supply Chains",
      heroSubtitle:
        "Direct manufacturer with 18+ years of OEM/ODM experience. Delivering CNC machined parts, hydraulic manifolds, and industrial valves to 45+ countries with strict quality inspection.",
      heroImageUrl: "/demo/hero-factory.svg",
      aboutTitle: "Factory-Direct Manufacturing You Can Verify",
      aboutDescription:
        "Founded in 2008, ApexPrecision operates an 18,000 m² modern manufacturing base equipped with 5-axis CNC machining centers, automated testing benches, and a dedicated CMM inspection lab. Every shipment is backed by full material traceability, CE/ISO certification, and responsive engineering support.",
      stats: [
        { label: "Years of Export Experience", value: "18+" },
        { label: "Modern Factory Area", value: "18,000 m²" },
        { label: "Countries Exported", value: "45+" },
        { label: "On-Time Delivery Rate", value: "99.2%" },
      ],
      advantages: [
        {
          title: "OEM & ODM Customization",
          description:
            "Send your STEP/DWG drawings or physical samples. Rapid prototyping within 7–10 working days.",
        },
        {
          title: "100% QC Inspection",
          description:
            "Every critical dimension is verified with Zeiss CMM, pressure tested, and shipped with inspection reports.",
        },
        {
          title: "Flexible MOQ & Stable Lead Time",
          description:
            "Support trial orders for new partners and scheduled monthly deliveries for long-term distributors.",
        },
      ],
      email: "sales@apexprecision-mfg.com",
      phone: "+86 574 8820 6688",
      whatsapp: "8613800138000",
      address: "No. 168 Binhai Industrial Park, Ningbo, Zhejiang, China",
      workingHours: "Mon – Sat: 08:30 – 18:00 (GMT+8)",
    },
    products: [
      {
        id: "prod-cnc-manifold",
        name: "High-Pressure Hydraulic Manifold Block",
        modelCode: "AP-HM420",
        category: "Hydraulic Components",
        summary:
          "5-axis CNC machined alloy steel hydraulic manifold rated up to 420 bar, engineered for heavy construction and agricultural machinery.",
        description:
          "Manufactured from forged 42CrMo4 alloy steel or 6061-T6 aerospace aluminum, our hydraulic manifold blocks feature burr-free internal cross-drilling, precision cartridge cavities, and 100% hydrostatic pressure testing before shipment.",
        images: ["/demo/product-hydraulic.svg", "/demo/factory-cnc-line.svg"],
        highlights: [
          "Working pressure up to 420 bar with 100% hydrostatic leak test",
          "Tolerance controlled within ±0.005 mm via 5-axis CNC machining",
          "Thermal deburring & ultrasonic cleaning for zero internal contamination",
          "Supports Sun, HydraForce, and Rexroth standard cartridge cavities",
          "Custom surface treatment: zinc-nickel plating, anodizing, or phosphating",
        ],
        specs: [
          { label: "Model Number", value: "AP-HM420" },
          { label: "Material Options", value: "42CrMo4 Steel / 6061-T6 Aluminum / Ductile Iron" },
          { label: "Max Working Pressure", value: "420 Bar (6,090 PSI)" },
          { label: "Machining Tolerance", value: "±0.005 mm" },
          { label: "Port Standards", value: "BSPP / SAE / NPT / Metric" },
          { label: "Certification", value: "ISO 9001:2015 / CE / RoHS" },
        ],
        applications: [
          "Excavators & Heavy Construction Equipment",
          "Agricultural Harvesters",
          "Industrial Hydraulic Presses",
          "Marine Deck Winches",
        ],
        moq: "20 Pieces (Sample orders accepted)",
        leadTime: "15–20 Days",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-precision-valve",
        name: "Stainless Steel Pneumatic Control Valve",
        modelCode: "AP-SV316",
        category: "Industrial Valves",
        summary:
          "Corrosion-resistant SS316L flanged control valve designed for chemical processing, food-grade lines, and automated water treatment.",
        description:
          "Engineered for harsh industrial environments, the AP-SV316 series combines investment-cast SS316L bodies with PTFE/Viton high-cycle seals, ensuring over 500,000 leak-free actuations.",
        images: ["/demo/product-valve.svg", "/demo/factory-workshop.svg"],
        highlights: [
          "Investment-cast SS316L body with EN 10204 3.1 material certificate",
          "Bubble-tight shutoff (Class VI) with reinforced PTFE seat",
          "ISO 5211 direct mounting pad for pneumatic or electric actuators",
          "Wide operating temperature range from -20°C to +180°C",
        ],
        specs: [
          { label: "Model Number", value: "AP-SV316" },
          { label: "Body Material", value: "ASTM A351 CF8M (SS316L)" },
          { label: "Nominal Size", value: "DN15 – DN200 (1/2\" – 8\")" },
          { label: "Pressure Rating", value: "PN16 / PN40 / ANSI Class 150–300" },
          { label: "Connection Type", value: "Flanged / Tri-Clamp / Threaded" },
          { label: "Life Cycle", value: "> 500,000 Cycles" },
        ],
        applications: [
          "Chemical & Petrochemical Processing",
          "Automated Water Treatment Plants",
          "Food & Beverage Production Lines",
          "Pharmaceutical Clean Rooms",
        ],
        moq: "50 Pieces",
        leadTime: "12–18 Days",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-planetary-gearbox",
        name: "High-Torque Planetary Reducer Gearbox",
        modelCode: "AP-PG120",
        category: "Power Transmission",
        summary:
          "Low-backlash helical planetary gearbox for servo motors, robotic arms, and precision packaging automation lines.",
        description:
          "Case-hardened 20CrMnTi helical gears ground to DIN Class 5 precision deliver quiet operation (< 58 dB), high torsional rigidity, and maintenance-free lifetime synthetic grease lubrication.",
        images: ["/demo/product-gearbox.svg", "/demo/factory-cnc-line.svg"],
        highlights: [
          "Ultra-low backlash down to ≤ 3 arcmin for precision positioning",
          "Helical gear profile reduces operating noise below 58 dB",
          "IP65 sealed housing with lifetime synthetic lubrication",
          "Compatible with mainstream servo motor flanges worldwide",
        ],
        specs: [
          { label: "Model Number", value: "AP-PG120" },
          { label: "Frame Sizes", value: "60 / 90 / 120 / 160 mm" },
          { label: "Gear Ratios", value: "3:1 to 100:1 (1-Stage & 2-Stage)" },
          { label: "Rated Output Torque", value: "45 – 850 Nm" },
          { label: "Precision Backlash", value: "≤ 3 arcmin (P1) / ≤ 5 arcmin (P2)" },
          { label: "Protection Grade", value: "IP65" },
        ],
        applications: [
          "Industrial Robotics & Gantry Systems",
          "Automated Packaging & Labeling Machinery",
          "CNC Routers & Laser Cutting Equipment",
          "Lithium Battery Production Lines",
        ],
        moq: "10 Units",
        leadTime: "10–15 Days",
        featured: true,
        published: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "prod-cnc-housing",
        name: "Custom 5-Axis CNC Machined Motor Housing",
        modelCode: "AP-CH7075",
        category: "Custom CNC Parts",
        summary:
          "Lightweight 7075-T6 aluminum motor & sensor enclosure with integrated cooling fins and hard-anodized finish.",
        description:
          "Built strictly to customer drawings for EV powertrains, drones, and industrial automation sensors. Full DFM engineering review provided prior to production.",
        images: ["/demo/product-cnc.svg", "/demo/factory-workshop.svg"],
        highlights: [
          "One-piece billet machining with thin-wall cooling fin precision",
          "Type III hard anodizing for superior wear and salt-spray resistance",
          "Free DFM manufacturability feedback within 24 hours of drawing receipt",
          "Full CMM dimensional report included with every batch",
        ],
        specs: [
          { label: "Model Number", value: "AP-CH7075" },
          { label: "Material", value: "Aluminum 6061-T6 / 7075-T6" },
          { label: "Surface Finish", value: "Bead Blasting + Hard Anodizing (Black/Clear)" },
          { label: "Flatness / Concentricity", value: "0.01 mm" },
          { label: "Accepted Drawing Formats", value: "STEP, IGES, X_T, DWG, PDF" },
        ],
        applications: [
          "Electric Vehicle Drive Units",
          "Industrial Servo Motors",
          "UAV & Autonomous Robotics",
          "Medical Diagnostic Devices",
        ],
        moq: "50 Pieces (Prototypes from 1 pc)",
        leadTime: "7–14 Days",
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
        category: "factory",
        imageUrl: "/demo/factory-workshop.svg",
        description:
          "Clean, temperature-controlled production workshop organized under 6S lean manufacturing standards.",
        createdAt: now,
      },
      {
        id: "gal-2",
        title: "DMG & Mazak 5-Axis CNC Machining Line",
        category: "equipment",
        imageUrl: "/demo/factory-cnc-line.svg",
        description:
          "32 high-precision CNC machining centers running 24/7 with automated pallet changers for stable mass production.",
        createdAt: now,
      },
      {
        id: "gal-3",
        title: "ISO 9001:2015 Quality Management Certificate",
        category: "certificate",
        imageUrl: "/demo/cert-iso9001.svg",
        description:
          "Audited annually by TÜV Rheinland covering precision metal machining, hydraulic assembly, and export quality control.",
        createdAt: now,
      },
      {
        id: "gal-4",
        title: "CE Machinery & Pressure Equipment Compliance",
        category: "certificate",
        imageUrl: "/demo/cert-ce.svg",
        description:
          "Full European Union CE compliance documentation ready for smooth customs clearance.",
        createdAt: now,
      },
      {
        id: "gal-5",
        title: "Long-Term OEM Supply to European Construction Equipment Brands",
        category: "case",
        imageUrl: "/demo/case-europe.svg",
        description:
          "Over 120,000 hydraulic manifolds exported to Germany and Italy over the past 5 years with < 0.08% defect rate.",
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
