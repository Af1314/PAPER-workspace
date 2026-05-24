const pptxgen = require("pptxgenjs");
const path = require("path");
const DIR = __dirname;

// ============================================================
// COLOR PALETTE
// ============================================================
const C = {
  primary: "1B3A4B",
  secondary: "065A82",
  accent: "00A7E1",
  warm: "E8927C",
  gold: "D4A574",
  bgLight: "F4F7F9",
  textDark: "1A1A2E",
  textMuted: "5A6B7D",
  white: "FFFFFF",
};
const RC = ["1B3A4B", "065A82", "2E8B57", "00A7E1", "D4A574", "E8927C"];

const FONT_HEAD = "Cambria";
const FONT_BODY = "Calibri";

// ============================================================
// BILINGUAL CONTENT
// ============================================================
const DATA = {
  en: {
    title: "Comparative 3D Genome Architecture\nin Vertebrates",
    authors: "Diyan Li, Mengnan He, Qianzi Tang, Shilin Tian, Jiaman Zhang, Yan Li, Danyang Wang, Long Jin, Chunyou Ning, Wei Zhu, Silu Hu, Keren Long, Jideng Ma, Jing Liu, Zhihua Zhang*, Mingzhou Li*",
    affiliation: "Sichuan Agricultural University  &  Beijing Institute of Genomics, CAS",
    journal: "BMC Biology (2022) 20:99",
    doi: "DOI: 10.1186/s12915-022-01301-7",

    bg: {
      title: "Background",
      points: [
        "The 3D genome architecture is hierarchically organized — from chromosome territories (CTs) through A/B compartments and topologically associating domains (TADs) to chromatin loops — profoundly influencing transcriptional regulation.",
        "Prior studies focused on small numbers of closely related species or single hierarchical levels, leaving the cross-lineage evolutionary picture incomplete.",
        "Transposable elements (TEs), comprising ~50% of some vertebrate genomes, have been implicated in chromatin spatial organization, but their evolutionary roles across diverse lineages remained unclear.",
      ],
      gap: "Research gap: No comprehensive comparison of 3D genome organization across 12 vertebrate species — spanning fish, birds, and mammals — had been performed.",
    },

    design: {
      title: "Study Design",
      stats: [
        { num: "12", lab: "Species" },
        { num: "31", lab: "Hi-C Libraries" },
        { num: "5.75B", lab: "Aligned Contacts" },
        { num: "~230M", lab: "Contacts / Library" },
        { num: "20 kb", lab: "Resolution" },
      ],
      species: "Human, Rhesus macaque, Mouse, Rat, Rabbit, Cow, Sheep, Pig, Cat, Dog, Chicken, Zebrafish",
      tech: "Dilution Hi-C + RNA-seq  |  Fibroblast cell lines  |  Illumina HiSeq X Ten  |  150 bp paired-end",
      phylo: "Euarchontoglires (Human, Rhesus, Mouse, Rat, Rabbit)  •  Laurasiatheria (Cow, Sheep, Pig, Cat, Dog)  •  Outgroups: Chicken (~312 MYA), Zebrafish (~435 MYA)",
    },

    methods: {
      title: "Methods",
      stages: [
        {
          label: "STAGE 1 — EXPERIMENT",
          title: "Dilution Hi-C + RNA-seq",
          detail: "25 fibroblast lines → 2% formaldehyde crosslinking → HindIII digestion → Biotin ligation → PE sequencing",
          tools: ["HindIII", "HiSeq X Ten", "TRIzol"],
        },
        {
          label: "STAGE 2 — DATA PROCESSING",
          title: "Mapping → Filtering → Normalization",
          detail: "Iterative mapping to species-specific genomes → Remove self-ligated/PCR artifacts → ICE + quantile normalization → 20kb–1Mb matrices",
          tools: ["Bowtie2", "Hiclib", "ICE", "HiCRep", "STAR", "kallisto"],
        },
        {
          label: "STAGE 3 — ANALYSIS",
          title: "Multi-dimensional Analysis",
          detail: "CT Modeling (miniMDS)  |  Inter-chr Network (BIN, GIN)  |  A/B Compartments (PCA, Phylo-HMGP)  |  TAD Calling (DomainCaller)  |  CTCF & Conservation (FIMO, 3DR)  |  TE & Enhancers (PSYCHIC)",
          tools: [],
        },
      ],
    },

    results: [
      {
        title: "Chromosome Length Shapes CT Architecture",
        source: "Figure 1",
        fig: "fig1.png",
        points: [
          { label: "What is shown", text: "P(s) curves classified 12 species into three groups: euarchontoglires, boreoeutherian, and non-mammals" },
          { label: "Evidence", text: "Strong negative correlation (r = −0.498) between P(s) slope and chromosome length; non-mammals showed 1.41× higher long-range contact frequency" },
          { label: "Take-home", text: "Chromosome length governs CT architecture — longer chromosomes are more condensed and less stretched" },
        ],
      },
      {
        title: "Inter-chromosomal Interactome Across Species",
        source: "Figure 2",
        fig: "fig2.png",
        points: [
          { label: "What is shown", text: "Inter-chromosomal interaction networks: chromosomes with similar lengths spatially clustered across all species" },
          { label: "Evidence", text: "Genome size negatively correlated with clustering coefficient (CC) and average degree (AD); gene-gene contact similarity followed phylogeny (r = −0.903)" },
          { label: "Take-home", text: "A conserved spatial foundation for gene co-regulation exists in vertebrates" },
        ],
      },
      {
        title: "A/B Compartment Conservation",
        source: "Figure 3",
        fig: "fig3.png",
        points: [
          { label: "What is shown", text: "Phylo-HMGP analysis of compartment states across 10 mammals" },
          { label: "Evidence", text: "~71% homologous regions conserved (CA: 32%, CB: 39%); ~43% conserved insulation scores; states maintained across human tissues (56–93%)" },
          { label: "Take-home", text: "A/B compartment states are evolutionary constrained; species-specific changes carry functional significance (e.g., human-specific B genes enriched for gonad development)" },
        ],
      },
      {
        title: "TADs Are Conserved Regulatory Units",
        source: "Figure 4",
        fig: "fig4.png",
        points: [
          { label: "What is shown", text: "TAD structure conservation and functional significance across 12 vertebrate species" },
          { label: "Evidence", text: "Convergent CTCF motifs with high 3DR values (2.51–19.67) at TAD borders; CNEs enriched within TADs; co-expressed gene pairs enriched within same TADs" },
          { label: "Take-home", text: "TAD structure imposes a conserved constraint on gene expression regulation" },
        ],
      },
      {
        title: "TAD Boundary Gain & Loss",
        source: "Figure 5",
        fig: "fig5.png",
        points: [
          { label: "What is shown", text: "TAD boundary evolution across 10 mammals: 247 conserved and 29 human-gained boundaries identified" },
          { label: "Evidence", text: "Conserved boundaries showed stronger insulation; conserved → metabolic & DNA damage genes; human-gained → immune system (e.g., TRIB1 in leukocyte differentiation)" },
          { label: "Take-home", text: "TAD boundary gains are linked to species-specific functional innovations, particularly immune adaptation in humans" },
        ],
      },
      {
        title: "Transposable Elements & Chromatin Architecture",
        source: "Figure 6",
        fig: "fig6.png",
        points: [
          { label: "What is shown", text: "TE distribution relative to chromatin compartments and enhancer regions across mammals" },
          { label: "Evidence", text: "SINEs positively correlated with A compartment (euchromatin); LINEs with heterochromatin; SINEs enriched in enhancers, LINEs depleted; TE coverage follows phylogeny" },
          { label: "Take-home", text: "LINE and SINE elements contribute to heterochromatin and euchromatin organization during genome architecture evolution" },
        ],
      },
    ],

    conclusions: {
      title: "Conclusions",
      items: [
        "Genome size and chromosome length govern the upper hierarchy of 3D genome architecture, affecting CT organization and long-distance contact frequency across vertebrates.",
        "Lower hierarchical features (A/B compartments, insulation scores) are selected through speciation — evolutionarily closer species share higher similarity.",
        "TADs are evolutionarily conserved gene expression regulatory units with conserved CTCF convergent motifs at boundaries and strong co-expression modularity.",
        "LINE and SINE transposable elements contribute to heterochromatin and euchromatin organization, respectively, during vertebrate genome architecture evolution.",
      ],
    },
  },

  cn: {
    title: "脊椎动物三维基因组结构\n的比较分析",
    authors: "李迪焰, 何梦楠, 唐茜子, 田世林, 张佳曼, 李艳, 王丹阳, 金龙, 宁春友, 朱伟, 胡思路, 龙可仁, 马继登, 刘静, 张志华*, 李明洲*",
    affiliation: "四川农业大学 & 中国科学院北京基因组研究所",
    journal: "BMC Biology (2022) 20:99",
    doi: "DOI: 10.1186/s12915-022-01301-7",

    bg: {
      title: "研究背景",
      points: [
        "基因组的三维结构具有层级特征——从染色体领地（CTs）到 A/B 区室和拓扑关联结构域（TADs），再到染色质环——深刻影响转录调控与基因表达。",
        "此前的研究仅关注少数近缘物种或单一层级，跨谱系的进化全貌尚不完整。",
        "转座元件（TEs）约占部分脊椎动物基因组的一半，已被发现参与染色质空间组织，但其在不同谱系中的进化角色尚不清楚。",
      ],
      gap: "研究空白：尚无对横跨鱼类、鸟类和哺乳类的 12 种脊椎动物进行系统性三维基因组比较分析的研究。",
    },

    design: {
      title: "研究设计",
      stats: [
        { num: "12", lab: "物种" },
        { num: "31", lab: "Hi-C 文库" },
        { num: "57.5 亿", lab: "比对接触" },
        { num: "~2.3 亿", lab: "每文库接触数" },
        { num: "20 kb", lab: "分辨率" },
      ],
      species: "人、猕猴、小鼠、大鼠、兔、牛、绵羊、猪、猫、狗、鸡、斑马鱼",
      tech: "稀释 Hi-C + RNA-seq  |  成纤维细胞系  |  Illumina HiSeq X Ten  |  150 bp 双端测序",
      phylo: "真灵长总目（人、猕猴、小鼠、大鼠、兔）•  劳亚兽总目（牛、绵羊、猪、猫、狗）•  外群：鸡（~3.12 亿年前）、斑马鱼（~4.35 亿年前）",
    },

    methods: {
      title: "研究方法",
      stages: [
        {
          label: "阶段 1 — 实验",
          title: "稀释 Hi-C + RNA-seq",
          detail: "11 个物种 25 个成纤维细胞系 → 2% 甲醛交联 → HindIII 酶切 → 生物素连接 → 双端测序",
          tools: ["HindIII", "HiSeq X Ten", "TRIzol"],
        },
        {
          label: "阶段 2 — 数据处理",
          title: "比对 → 过滤 → 标准化",
          detail: "迭代比对到物种特异性参考基因组 → 去除自连接、PCR 重复 → ICE + 分位数标准化 → 20kb–1Mb 分辨率矩阵",
          tools: ["Bowtie2", "Hiclib", "ICE", "HiCRep", "STAR", "kallisto"],
        },
        {
          label: "阶段 3 — 多维分析",
          title: "多维度分析",
          detail: "染色体领地建模 (miniMDS)  |  染色体间网络 (BIN, GIN)  |  A/B 区室 (PCA, Phylo-HMGP)  |  TAD 识别 (DomainCaller)  |  CTCF 与保守性 (FIMO, 3DR)  |  转座元件与增强子 (PSYCHIC)",
          tools: [],
        },
      ],
    },

    results: [
      {
        title: "染色体长度塑造染色体领地结构",
        source: "Figure 1",
        fig: "fig1.png",
        points: [
          { label: "展示内容", text: "P(s) 曲线将 12 个物种分为三组：真灵长总目、劳亚兽总目和非哺乳类" },
          { label: "关键证据", text: "P(s) 斜率与染色体长度强负相关（r = −0.498）；非哺乳类远程接触频率比哺乳类高 1.41 倍" },
          { label: "核心结论", text: "染色体长度决定 CT 结构——较长染色体更紧缩、更不伸展" },
        ],
      },
      {
        title: "跨物种染色体间相互作用组",
        source: "Figure 2",
        fig: "fig2.png",
        points: [
          { label: "展示内容", text: "染色体间相互作用网络：所有物种中长度相近的染色体在空间上聚集" },
          { label: "关键证据", text: "基因组大小与聚类系数（CC）和平均度（AD）负相关；基因–基因接触相似性遵循系统发育（r = −0.903）" },
          { label: "核心结论", text: "脊椎动物中存在保守的基因共调控空间基础" },
        ],
      },
      {
        title: "哺乳类 A/B 区室的进化保守性",
        source: "Figure 3",
        fig: "fig3.png",
        points: [
          { label: "展示内容", text: "基于 Phylo-HMGP 的 10 种哺乳动物区室状态分析" },
          { label: "关键证据", text: "~71% 同源区域具保守区室状态（CA: 32%，CB: 39%）；~43% 保守绝缘评分；在人类组织中保持率 56–93%" },
          { label: "核心结论", text: "A/B 区室状态受进化约束；物种特异性变化具有功能意义（如人类特异 B 区室基因富集于性腺发育）" },
        ],
      },
      {
        title: "TAD 是保守的基因表达调控单元",
        source: "Figure 4",
        fig: "fig4.png",
        points: [
          { label: "展示内容", text: "12 种脊椎动物中 TAD 结构保守性及功能意义" },
          { label: "关键证据", text: "TAD 边界处收敛 CTCF 基序的 3DR 值极高（2.51–19.67）；CNE 富集于 TAD 内部；共表达基因对显著富集于同一 TAD" },
          { label: "核心结论", text: "TAD 结构对基因表达调控施加了保守的约束" },
        ],
      },
      {
        title: "TAD 边界的获得与丢失",
        source: "Figure 5",
        fig: "fig5.png",
        points: [
          { label: "展示内容", text: "10 种哺乳动物中 TAD 边界进化：鉴定 247 个保守边界和 29 个人类获得边界" },
          { label: "关键证据", text: "保守边界绝缘性更强；保守边界基因 → 代谢和 DNA 损伤应答；人类获得边界 → 免疫系统（如 TRIB1 参与白细胞分化）" },
          { label: "核心结论", text: "TAD 边界获得与物种特异性功能创新相关，特别是人类的免疫适应" },
        ],
      },
      {
        title: "转座元件与染色质结构",
        source: "Figure 6",
        fig: "fig6.png",
        points: [
          { label: "展示内容", text: "哺乳类中 TE 在染色质区室和增强子区域的分布" },
          { label: "关键证据", text: "SINE 与 A 区室（真染色质）正相关，LINE 与异染色质相关；SINE 在增强子中富集，LINE 缺失；TE 覆盖度遵循系统发育" },
          { label: "核心结论", text: "LINE 和 SINE 在基因组结构进化中分别参与异染色质和真染色质的组织" },
        ],
      },
    ],

    conclusions: {
      title: "结论",
      items: [
        "基因组大小和染色体长度决定了三维基因组结构的上层层级，影响脊椎动物的染色体领地组织和远距离接触频率。",
        "下层层级特征（A/B 区室和绝缘评分）通过物种形成过程受到选择，进化上更近的物种共享更高的相似性。",
        "TAD 是进化保守的基因表达调控单元，边界处存在保守的 CTCF 收敛基序，与跨物种表达谱的模块性密切相关。",
        "LINE 和 SINE 转座元件在脊椎动物基因组结构进化过程中分别参与异染色质和真染色质的组织。",
      ],
    },
  },
};

// ============================================================
// HELPERS
// ============================================================
const mkShadow = () => ({
  type: "outer", color: "000000", blur: 6, offset: 2, angle: 135, opacity: 0.12,
});

function figPath(name) {
  return path.join(DIR, "figures", name);
}

// ============================================================
// SLIDE BUILDERS
// ============================================================
function addTitleSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.primary };

  // Badge
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.45, w: 3.2, h: 0.35,
    fill: { color: C.white, transparency: 85 },
  });
  slide.addText(d.journal, {
    x: 0.5, y: 0.45, w: 3.2, h: 0.35,
    fontSize: 11, fontFace: FONT_BODY, color: C.white,
    align: "center", valign: "middle",
    bold: true, charSpacing: 0.5,
  });

  // Title
  slide.addText(d.title, {
    x: 0.5, y: 1.1, w: 9.0, h: 2.0,
    fontSize: 36, fontFace: FONT_HEAD, color: C.white,
    bold: true, align: "left", valign: "middle",
    lineSpacingMultiple: 1.15,
  });

  // Gold accent line
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 3.2, w: 2.5, h: 0,
    line: { color: C.gold, width: 3 },
  });

  // Authors
  slide.addText(d.authors, {
    x: 0.5, y: 3.45, w: 9.0, h: 0.75,
    fontSize: 11, fontFace: FONT_BODY, color: C.white,
    align: "left", valign: "top",
    lineSpacingMultiple: 1.4, transparency: 15,
  });

  // Affiliation
  slide.addText(d.affiliation, {
    x: 0.5, y: 4.3, w: 9.0, h: 0.35,
    fontSize: 11, fontFace: FONT_BODY, color: C.gold,
    align: "left", valign: "middle",
  });

  // DOI
  slide.addText(d.doi, {
    x: 0.5, y: 5.1, w: 9.0, h: 0.3,
    fontSize: 10, fontFace: FONT_BODY, color: C.white,
    align: "left", valign: "middle", transparency: 40,
  });
}

function addBackgroundSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.bgLight };

  // Left accent bar
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.06, h: 5.625, fill: { color: C.accent },
  });

  // Section title
  slide.addText(d.bg.title, {
    x: 0.5, y: 0.3, w: 9.0, h: 0.55,
    fontSize: 28, fontFace: FONT_HEAD, color: C.primary,
    bold: true, margin: 0,
  });
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 0.85, w: 1.5, h: 0,
    line: { color: C.accent, width: 2.5 },
  });

  // Points
  const pts = d.bg.points.map((p, i) => ({
    text: p,
    options: {
      bullet: true, breakLine: true,
      fontSize: 14, fontFace: FONT_BODY, color: C.textDark,
      paraSpaceAfter: 10,
    },
  }));
  slide.addText(pts, {
    x: 0.5, y: 1.15, w: 9.0, h: 2.6,
    valign: "top", lineSpacingMultiple: 1.35,
  });

  // Research gap box
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.0, w: 9.0, h: 1.15,
    fill: { color: "FFF5F2" },
    line: { color: C.warm, width: 1.5 },
    shadow: mkShadow(),
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.0, w: 0.08, h: 1.15,
    fill: { color: C.warm },
  });
  slide.addText(d.bg.gap, {
    x: 0.8, y: 4.0, w: 8.5, h: 1.15,
    fontSize: 13.5, fontFace: FONT_BODY, color: C.textDark,
    bold: true, valign: "middle",
    lineSpacingMultiple: 1.4,
  });
}

function addStudyDesignSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.bgLight };
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.06, h: 5.625, fill: { color: C.accent },
  });

  slide.addText(d.design.title, {
    x: 0.5, y: 0.3, w: 9.0, h: 0.55,
    fontSize: 28, fontFace: FONT_HEAD, color: C.primary,
    bold: true, margin: 0,
  });
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 0.85, w: 1.5, h: 0,
    line: { color: C.accent, width: 2.5 },
  });

  // Stat boxes
  const stats = d.design.stats;
  const boxW = 1.7;
  const gap = 0.12;
  const totalW = stats.length * boxW + (stats.length - 1) * gap;
  const startX = (10 - totalW) / 2;

  stats.forEach((s, i) => {
    const bx = startX + i * (boxW + gap);
    slide.addShape(pres.shapes.RECTANGLE, {
      x: bx, y: 1.1, w: boxW, h: 1.0,
      fill: { color: C.white },
      shadow: mkShadow(),
    });
    slide.addShape(pres.shapes.RECTANGLE, {
      x: bx, y: 1.1, w: boxW, h: 0.06,
      fill: { color: C.accent },
    });
    slide.addText(s.num, {
      x: bx, y: 1.2, w: boxW, h: 0.55,
      fontSize: 26, fontFace: FONT_HEAD, color: C.secondary,
      bold: true, align: "center", valign: "middle",
    });
    slide.addText(s.lab, {
      x: bx, y: 1.72, w: boxW, h: 0.32,
      fontSize: 9.5, fontFace: FONT_BODY, color: C.textMuted,
      align: "center", valign: "top",
      charSpacing: 0.8,
    });
  });

  // Technology
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 2.4, w: 9.0, h: 0.5,
    fill: { color: C.secondary },
  });
  slide.addText(d.design.tech, {
    x: 0.5, y: 2.4, w: 9.0, h: 0.5,
    fontSize: 12, fontFace: FONT_BODY, color: C.white,
    align: "center", valign: "middle", bold: true,
  });

  // Species
  slide.addText(d.design.species, {
    x: 0.5, y: 3.15, w: 9.0, h: 0.5,
    fontSize: 12.5, fontFace: FONT_BODY, color: C.textDark,
    align: "center", valign: "middle", italic: true,
  });

  // Phylogenetic grouping
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.85, w: 9.0, h: 1.35,
    fill: { color: C.white },
    shadow: mkShadow(),
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 3.85, w: 0.08, h: 1.35,
    fill: { color: C.secondary },
  });
  slide.addText(d.design.phylo, {
    x: 0.8, y: 3.85, w: 8.5, h: 1.35,
    fontSize: 12, fontFace: FONT_BODY, color: C.textDark,
    valign: "middle", lineSpacingMultiple: 1.5,
  });
}

function addMethodsSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.bgLight };
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.06, h: 5.625, fill: { color: C.accent },
  });

  slide.addText(d.methods.title, {
    x: 0.5, y: 0.3, w: 9.0, h: 0.55,
    fontSize: 28, fontFace: FONT_HEAD, color: C.primary,
    bold: true, margin: 0,
  });
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 0.85, w: 1.5, h: 0,
    line: { color: C.accent, width: 2.5 },
  });

  const stageColors = [C.secondary, "3A7CA5", C.primary];
  const stageW = 2.85;
  const stageGap = 0.2;
  const arrowW = 0.15;
  const stageStartX = 0.5;

  d.methods.stages.forEach((st, i) => {
    const sx = stageStartX + i * (stageW + stageGap + arrowW);

    // Stage box
    slide.addShape(pres.shapes.RECTANGLE, {
      x: sx, y: 1.15, w: stageW, h: 4.1,
      fill: { color: C.white },
      shadow: mkShadow(),
    });
    // Top color bar
    slide.addShape(pres.shapes.RECTANGLE, {
      x: sx, y: 1.15, w: stageW, h: 0.07,
      fill: { color: stageColors[i] },
    });

    // Label
    slide.addText(st.label, {
      x: sx + 0.15, y: 1.35, w: stageW - 0.3, h: 0.35,
      fontSize: 8, fontFace: FONT_BODY, color: stageColors[i],
      bold: true, charSpacing: 1.2,
    });
    // Title
    slide.addText(st.title, {
      x: sx + 0.15, y: 1.7, w: stageW - 0.3, h: 0.6,
      fontSize: 15, fontFace: FONT_HEAD, color: C.primary,
      bold: true, valign: "top",
    });
    // Detail
    slide.addText(st.detail, {
      x: sx + 0.15, y: 2.35, w: stageW - 0.3, h: 2.2,
      fontSize: 11, fontFace: FONT_BODY, color: C.textMuted,
      valign: "top", lineSpacingMultiple: 1.45,
    });
    // Tools
    if (st.tools.length > 0) {
      const toolText = st.tools.map((t, ti) => ({
        text: t + (ti < st.tools.length - 1 ? "  " : ""),
        options: { fontSize: 9, fontFace: FONT_BODY, color: C.secondary, bold: true },
      }));
      slide.addText(toolText, {
        x: sx + 0.15, y: 4.6, w: stageW - 0.3, h: 0.5,
        valign: "bottom",
      });
    }

    // Arrow between stages
    if (i < 2) {
      const ax = sx + stageW + 0.02;
      slide.addText("→", {
        x: ax, y: 2.8, w: stageGap + arrowW - 0.04, h: 0.6,
        fontSize: 22, fontFace: FONT_BODY, color: C.accent,
        align: "center", valign: "middle", bold: true,
      });
    }
  });
}

function addResultSlide(pres, d, idx) {
  const r = d.results[idx];
  const rColor = RC[idx];
  const slide = pres.addSlide();
  slide.background = { color: C.bgLight };

  // Left accent bar
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.06, h: 5.625, fill: { color: rColor },
  });

  // Result number circle
  slide.addShape(pres.shapes.OVAL, {
    x: 0.4, y: 0.25, w: 0.45, h: 0.45,
    fill: { color: rColor },
  });
  slide.addText(String(idx + 1), {
    x: 0.4, y: 0.25, w: 0.45, h: 0.45,
    fontSize: 20, fontFace: FONT_HEAD, color: C.white,
    bold: true, align: "center", valign: "middle",
  });

  // Title
  slide.addText("Result " + (idx + 1) + ": " + r.title, {
    x: 1.0, y: 0.25, w: 4.6, h: 0.55,
    fontSize: 18, fontFace: FONT_HEAD, color: C.primary,
    bold: true, valign: "middle", margin: 0,
    shrinkText: true,
  });
  // Source
  slide.addText(r.source, {
    x: 1.0, y: 0.8, w: 4.6, h: 0.3,
    fontSize: 10, fontFace: FONT_BODY, color: C.textMuted,
    italic: true, margin: 0,
  });

  // Findings
  const findings = r.points.map((p, pi) => [
    {
      text: p.label + ": ",
      options: {
        bold: true, fontSize: 12.5, fontFace: FONT_BODY, color: rColor,
        breakLine: false,
      },
    },
    {
      text: p.text,
      options: {
        fontSize: 12.5, fontFace: FONT_BODY, color: C.textDark,
        breakLine: true,
        paraSpaceAfter: 8,
      },
    },
  ]).flat();

  slide.addText(findings, {
    x: 0.5, y: 1.2, w: 5.0, h: 4.1,
    valign: "top", lineSpacingMultiple: 1.35,
  });

  // Figure image area — right side
  const figW = 4.0;
  const figH = 4.8;
  const figX = 5.7;
  const figY = 0.4;

  slide.addShape(pres.shapes.RECTANGLE, {
    x: figX - 0.08, y: figY - 0.08, w: figW + 0.16, h: figH + 0.16,
    fill: { color: C.white },
    shadow: mkShadow(),
    line: { color: "E0E4E8", width: 0.75 },
  });

  slide.addImage({
    path: figPath(r.fig),
    x: figX, y: figY, w: figW, h: figH,
    sizing: { type: "contain", w: figW, h: figH },
  });
}

function addConclusionsSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.primary };

  slide.addText(d.conclusions.title, {
    x: 0.5, y: 0.3, w: 9.0, h: 0.6,
    fontSize: 30, fontFace: FONT_HEAD, color: C.white,
    bold: true, margin: 0,
  });
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 0.9, w: 1.5, h: 0,
    line: { color: C.gold, width: 2.5 },
  });

  d.conclusions.items.forEach((item, i) => {
    const iy = 1.2 + i * 1.05;

    // Semi-transparent card
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: iy, w: 9.0, h: 0.9,
      fill: { color: C.white, transparency: 92 },
    });
    // Left gold bar
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: iy, w: 0.06, h: 0.9,
      fill: { color: C.gold },
    });
    // Number
    slide.addText(String(i + 1), {
      x: 0.7, y: iy, w: 0.45, h: 0.9,
      fontSize: 28, fontFace: FONT_HEAD, color: C.accent,
      bold: true, align: "center", valign: "middle",
    });
    // Text
    slide.addText(item, {
      x: 1.2, y: iy, w: 8.1, h: 0.9,
      fontSize: 13, fontFace: FONT_BODY, color: C.white,
      valign: "middle", lineSpacingMultiple: 1.35,
      transparency: 5,
    });
  });
}

function addEndSlide(pres, d) {
  const slide = pres.addSlide();
  slide.background = { color: C.primary };

  slide.addText("Thank You", {
    x: 0, y: 1.5, w: 10, h: 1.5,
    fontSize: 44, fontFace: FONT_HEAD, color: C.white,
    bold: true, align: "center", valign: "middle",
  });

  slide.addShape(pres.shapes.LINE, {
    x: 4.0, y: 3.1, w: 2.0, h: 0,
    line: { color: C.gold, width: 2.5 },
  });

  slide.addText(d.doi, {
    x: 0, y: 3.5, w: 10, h: 0.4,
    fontSize: 12, fontFace: FONT_BODY, color: C.white,
    align: "center", valign: "middle", transparency: 30,
  });
  slide.addText(d.journal, {
    x: 0, y: 3.9, w: 10, h: 0.4,
    fontSize: 11, fontFace: FONT_BODY, color: C.gold,
    align: "center", valign: "middle",
  });
}

// ============================================================
// MAIN
// ============================================================
async function main() {
  for (const lang of ["en", "cn"]) {
    const d = DATA[lang];
    const pres = new pptxgen();
    pres.layout = "LAYOUT_16x9";
    pres.author = "Li et al. (2022)";
    pres.title = lang === "en"
      ? "Comparative 3D Genome Architecture in Vertebrates"
      : "脊椎动物三维基因组结构的比较分析";

    addTitleSlide(pres, d);
    addBackgroundSlide(pres, d);
    addStudyDesignSlide(pres, d);
    addMethodsSlide(pres, d);
    for (let i = 0; i < 6; i++) addResultSlide(pres, d, i);
    addConclusionsSlide(pres, d);
    addEndSlide(pres, d);

    const outFile = path.join(DIR, `presentation_${lang}.pptx`);
    await pres.writeFile({ fileName: outFile });
    console.log(`Created: ${outFile}`);
  }
}

main().then(() => console.log("All done!")).catch(console.error);
