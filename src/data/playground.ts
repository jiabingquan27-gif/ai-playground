import {
  BadgeDollarSign,
  BookOpenCheck,
  Bot,
  BriefcaseBusiness,
  Code2,
  Compass,
  Drama,
  Earth,
  GraduationCap,
  ImageIcon,
  Landmark,
  Languages,
  Mic2,
  Music2,
  Palette,
  Presentation,
  Search,
  Sparkles,
  Video,
  Wand2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Tool = {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  recommendation: number;
  beginner: number;
  pricing: "免费体验" | "部分免费" | "付费为主";
  tags: string[];
  keywords: string[];
};

export type Category = {
  id: string;
  title: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  accent: string;
};

export type Scenario = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  toolIds: string[];
};

export type Playbook = {
  id: string;
  title: string;
  description: string;
  query: string;
  toolIds: string[];
  featuredToolId: string;
  outcome: string;
  time: string;
  difficulty: "入门" | "进阶" | "脑洞";
  steps: string[];
};

export const playEntries = [
  { label: "制作音乐", icon: Music2, query: "音乐" },
  { label: "制作视频", icon: Video, query: "视频" },
  { label: "制作图片", icon: ImageIcon, query: "图片" },
  { label: "AI写作", icon: BookOpenCheck, query: "写作" },
  { label: "AI预测", icon: Compass, query: "预测" },
  { label: "AI科普", icon: GraduationCap, query: "科普" },
  { label: "AI财经", icon: BadgeDollarSign, query: "财经" },
  { label: "AI3D", icon: ImageIcon, query: "3D" },
  { label: "写小说", icon: BookOpenCheck, query: "写作" },
  { label: "写代码", icon: Code2, query: "代码" },
  { label: "制作网站", icon: Wand2, query: "网站" },
  { label: "制作PPT", icon: Presentation, query: "PPT" },
  { label: "AI翻译", icon: Languages, query: "翻译" },
  { label: "AI学习", icon: GraduationCap, query: "学习" },
  { label: "AI赚钱", icon: BadgeDollarSign, query: "赚钱" },
  { label: "AI配音", icon: Mic2, query: "配音" },
  { label: "AI角色聊天", icon: Drama, query: "角色" },
  { label: "AI搜索", icon: Search, query: "搜索" },
  { label: "AI办公", icon: BriefcaseBusiness, query: "办公" },
  { label: "数字人", icon: Bot, query: "数字人" },
  { label: "制作Logo", icon: Palette, query: "Logo" },
  { label: "制作简历", icon: BriefcaseBusiness, query: "简历" },
  { label: "制作海报", icon: ImageIcon, query: "海报" },
  { label: "制作表情包", icon: Sparkles, query: "表情包" },
  { label: "制作游戏", icon: Compass, query: "游戏" },
  { label: "国产AI", icon: Landmark, query: "国产" }
] as const;

export const categories: Category[] = [
  {
    id: "music",
    title: "AI音乐",
    icon: Music2,
    tagline: "输入一句话，AI帮你写歌",
    description: "从灵感、作词、旋律到完整 Demo，新手也能马上做出第一首歌。",
    accent: "from-mint/35 to-lemon/20"
  },
  {
    id: "image",
    title: "AI绘画",
    icon: Palette,
    tagline: "输入一句话，生成图片",
    description: "海报、头像、产品图、概念图，先把脑子里的画面变成可见作品。",
    accent: "from-coral/35 to-orchid/20"
  },
  {
    id: "video",
    title: "AI视频",
    icon: Video,
    tagline: "输入一句话，生成电影级视频",
    description: "文生视频、图生视频、镜头扩展，适合短视频和创意广告起步。",
    accent: "from-skyglow/35 to-coral/20"
  },
  {
    id: "voice",
    title: "AI配音",
    icon: Mic2,
    tagline: "输入文字，生成真人配音",
    description: "让文案拥有自然声音，用于视频解说、课程、播客和角色旁白。",
    accent: "from-lemon/35 to-mint/20"
  },
  {
    id: "chat",
    title: "AI聊天",
    icon: Bot,
    tagline: "把想法说出来，马上获得回应",
    description: "写作、学习、工作、聊天，从最通用的 AI 助手开始体验。",
    accent: "from-orchid/30 to-skyglow/20"
  },
  {
    id: "writing",
    title: "AI写作",
    icon: BookOpenCheck,
    tagline: "小说、文案、邮件、脚本都能更快成稿",
    description: "从灵感、提纲、剧情、营销文案到润色改写，适合创作者、自媒体和日常办公。",
    accent: "from-lemon/30 to-orchid/20"
  },
  {
    id: "forecasting",
    title: "AI预测",
    icon: Compass,
    tagline: "把表格和历史数据变成趋势判断",
    description: "面向销量、库存、价格、用户增长和时间序列预测，适合用数据做计划的人。",
    accent: "from-skyglow/30 to-lemon/20"
  },
  {
    id: "science",
    title: "AI科普",
    icon: GraduationCap,
    tagline: "把复杂概念讲到听得懂",
    description: "适合查论文、问概念、做知识卡片和快速理解一个陌生领域，不只给答案，还能帮你追问。",
    accent: "from-mint/30 to-lemon/20"
  },
  {
    id: "finance",
    title: "AI财经",
    icon: BadgeDollarSign,
    tagline: "财报、行情、研报先交给 AI 梳理",
    description: "面向投资研究、公司分析、财报摘要和市场新闻跟踪，只做信息辅助，不替你做投资决定。",
    accent: "from-lemon/30 to-coral/20"
  },
  {
    id: "three-d",
    title: "AI3D",
    icon: ImageIcon,
    tagline: "文字或图片生成 3D 模型资产",
    description: "适合游戏原型、产品展示、3D 打印和空间设计，把平面想法变成可下载或可编辑的 3D 素材。",
    accent: "from-orchid/30 to-mint/20"
  },
  {
    id: "learning",
    title: "AI学习",
    icon: GraduationCap,
    tagline: "把资料变成你的私人老师",
    description: "查资料、问论文、整理笔记，适合学生和自学者快速入门。",
    accent: "from-mint/30 to-skyglow/20"
  },
  {
    id: "office",
    title: "AI办公",
    icon: BriefcaseBusiness,
    tagline: "PPT、设计、文档都快一点",
    description: "把想法变成演示、海报、方案和运营素材，降低制作门槛。",
    accent: "from-lemon/30 to-coral/20"
  },
  {
    id: "coding",
    title: "AI编程",
    icon: Code2,
    tagline: "不会写代码，也能做产品",
    description: "从补全代码到生成网页，新手可以直接体验 AI 创业工具链。",
    accent: "from-skyglow/30 to-mint/20"
  },
  {
    id: "roleplay",
    title: "AI角色聊天",
    icon: Drama,
    tagline: "和虚拟角色聊天、演戏、冒险",
    description: "轻松体验陪伴、剧情互动和角色扮演，娱乐感最直接。",
    accent: "from-orchid/30 to-coral/20"
  },
  {
    id: "translate",
    title: "AI翻译",
    icon: Earth,
    tagline: "跨语言阅读和表达更轻松",
    description: "适合翻译文档、邮件、文章和海外信息检索。",
    accent: "from-mint/25 to-lemon/25"
  },
  {
    id: "avatar",
    title: "AI数字人",
    icon: Bot,
    tagline: "让虚拟人物替你开口",
    description: "用数字人做课程、营销视频、口播内容和品牌介绍。",
    accent: "from-coral/25 to-skyglow/25"
  },
  {
    id: "domestic",
    title: "国产AI",
    icon: Landmark,
    tagline: "国内热门 AI，一键直达官网",
    description: "覆盖聊天、搜索、写作、办公、视频、绘画和智能体，访问更顺手。",
    accent: "from-coral/25 to-lemon/25"
  }
];

export const tools: Tool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    category: "chat",
    description: "全球最强 AI 助手之一，适合写作、学习、工作、聊天和头脑风暴。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["写作", "学习", "工作", "聊天"],
    keywords: ["聊天", "写作", "学习", "办公", "赚钱", "搜索", "小说"]
  },
  {
    id: "claude",
    name: "Claude",
    url: "https://claude.ai",
    category: "chat",
    description: "长文阅读和写作体验优秀，适合处理复杂资料和深度讨论。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["长文", "写作", "分析", "学习"],
    keywords: ["聊天", "写作", "学习", "办公"]
  },
  {
    id: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com",
    category: "chat",
    description: "Google 的多模态 AI 助手，适合搜索、学习和日常效率任务。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["搜索", "学习", "多模态", "办公"],
    keywords: ["聊天", "搜索", "学习", "办公"]
  },
  {
    id: "sudowrite",
    name: "Sudowrite",
    url: "https://www.sudowrite.com",
    category: "writing",
    description: "面向小说和长篇创作的 AI 写作工具，适合脑暴剧情、扩写场景和打磨角色对白。",
    recommendation: 5,
    beginner: 4,
    pricing: "付费为主",
    tags: ["小说", "写作", "剧情", "长篇"],
    keywords: ["写作", "小说", "故事", "剧本", "角色", "灵感"]
  },
  {
    id: "jasper",
    name: "Jasper",
    url: "https://www.jasper.ai",
    category: "writing",
    description: "偏营销团队的 AI 内容平台，适合品牌文案、广告、邮件、博客和社媒内容生产。",
    recommendation: 4,
    beginner: 4,
    pricing: "付费为主",
    tags: ["营销", "文案", "品牌", "团队"],
    keywords: ["写作", "文案", "营销", "广告", "邮件", "博客", "自媒体"]
  },
  {
    id: "copy-ai",
    name: "Copy.ai",
    url: "https://www.copy.ai",
    category: "writing",
    description: "从写文案升级到销售和市场工作流，适合批量生成外联邮件、广告和增长素材。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["文案", "销售", "营销", "自动化"],
    keywords: ["写作", "文案", "营销", "销售", "邮件", "赚钱", "自动化"]
  },
  {
    id: "grammarly",
    name: "Grammarly",
    url: "https://www.grammarly.com",
    category: "writing",
    description: "英文写作润色和语气调整工具，适合邮件、论文、简历和海外沟通。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["英文", "润色", "邮件", "语法"],
    keywords: ["写作", "英文", "翻译", "邮件", "简历", "论文", "办公"]
  },
  {
    id: "novelcrafter",
    name: "Novelcrafter",
    url: "https://www.novelcrafter.com",
    category: "writing",
    description: "面向长篇小说项目的写作工作台，适合管理世界观、角色、章节和 AI 辅助草稿。",
    recommendation: 4,
    beginner: 3,
    pricing: "付费为主",
    tags: ["小说", "长篇", "角色", "大纲"],
    keywords: ["写作", "小说", "故事", "大纲", "角色", "世界观"]
  },
  {
    id: "suno",
    name: "Suno",
    url: "https://suno.com",
    category: "music",
    description: "输入歌词或一句想法，快速生成完整歌曲。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["音乐", "写歌", "娱乐", "短视频"],
    keywords: ["音乐", "制作音乐", "写歌", "赚钱"]
  },
  {
    id: "udio",
    name: "Udio",
    url: "https://www.udio.com",
    category: "music",
    description: "高质量 AI 音乐创作工具，适合尝试不同风格和旋律。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["音乐", "旋律", "创作", "Demo"],
    keywords: ["音乐", "制作音乐", "写歌"]
  },
  {
    id: "midjourney",
    name: "Midjourney",
    url: "https://www.midjourney.com",
    category: "image",
    description: "视觉质感很强的 AI 绘画工具，适合海报、概念图和头像。",
    recommendation: 5,
    beginner: 3,
    pricing: "付费为主",
    tags: ["绘画", "海报", "概念图", "设计"],
    keywords: ["图片", "绘画", "海报", "Logo", "表情包"]
  },
  {
    id: "krea",
    name: "Krea",
    url: "https://www.krea.ai",
    category: "image",
    description: "适合实时生成和增强图片，交互直观，设计师也爱用。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["绘画", "实时", "增强", "设计"],
    keywords: ["图片", "绘画", "海报", "Logo"]
  },
  {
    id: "firefly",
    name: "Adobe Firefly",
    url: "https://firefly.adobe.com",
    category: "image",
    description: "Adobe 出品的生成式设计工具，适合商业设计和图片处理。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["设计", "修图", "海报", "商业"],
    keywords: ["图片", "绘画", "海报", "Logo"]
  },
  {
    id: "runway",
    name: "Runway",
    url: "https://runwayml.com",
    category: "video",
    description: "专业级 AI 视频创作平台，适合短片、广告和镜头生成。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["视频", "电影", "广告", "剪辑"],
    keywords: ["视频", "制作视频", "短视频", "赚钱"]
  },
  {
    id: "kling",
    name: "Kling",
    url: "https://kling.ai",
    category: "video",
    description: "上手快、效果强的 AI 视频工具，适合新手尝试图生视频。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["视频", "图生视频", "短片", "娱乐"],
    keywords: ["视频", "制作视频", "短视频", "赚钱"]
  },
  {
    id: "pika",
    name: "Pika",
    url: "https://pika.art",
    category: "video",
    description: "轻量、好玩的 AI 视频生成工具，适合快速做创意片段。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["视频", "动画", "创意", "短片"],
    keywords: ["视频", "制作视频", "短视频"]
  },
  {
    id: "luma",
    name: "Luma",
    url: "https://lumalabs.ai",
    category: "video",
    description: "擅长高质量视频生成和 3D 场景体验，适合视觉探索。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["视频", "3D", "电影感", "创意"],
    keywords: ["视频", "制作视频", "3D"]
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    category: "voice",
    description: "输入文字生成自然配音，可做解说、旁白和角色声音。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["配音", "口播", "声音", "视频"],
    keywords: ["配音", "视频", "短视频", "声音"]
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    url: "https://notebooklm.google",
    category: "learning",
    description: "把资料变成可问答的学习空间，适合论文、课程和笔记。",
    recommendation: 5,
    beginner: 4,
    pricing: "免费体验",
    tags: ["学习", "资料", "笔记", "问答"],
    keywords: ["学习", "搜索", "办公", "教程"]
  },
  {
    id: "perplexity",
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    category: "learning",
    description: "带来源的 AI 搜索工具，适合查资料和快速理解新领域。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["搜索", "学习", "资料", "研究"],
    keywords: ["搜索", "学习", "办公"]
  },
  {
    id: "julius",
    name: "Julius AI",
    url: "https://julius.ai",
    category: "forecasting",
    description: "把表格、CSV 和数据集变成可对话分析，适合画图、找趋势、做预测和写分析结论。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["数据分析", "预测", "图表", "表格"],
    keywords: ["预测", "数据", "表格", "Excel", "图表", "分析", "趋势"]
  },
  {
    id: "akkio",
    name: "Akkio",
    url: "https://www.akkio.com",
    category: "forecasting",
    description: "无代码 AI 数据分析和预测平台，适合营销、销售、线索评分和业务趋势判断。",
    recommendation: 4,
    beginner: 4,
    pricing: "付费为主",
    tags: ["预测", "无代码", "营销", "BI"],
    keywords: ["预测", "数据", "营销", "销售", "增长", "表格", "自动化"]
  },
  {
    id: "datarobot",
    name: "DataRobot",
    url: "https://www.datarobot.com",
    category: "forecasting",
    description: "企业级 AI 和机器学习平台，适合严肃的预测建模、风险评分和业务决策自动化。",
    recommendation: 4,
    beginner: 2,
    pricing: "付费为主",
    tags: ["预测", "企业", "AutoML", "建模"],
    keywords: ["预测", "机器学习", "AutoML", "风控", "数据", "企业", "模型"]
  },
  {
    id: "timegpt",
    name: "TimeGPT",
    url: "https://www.nixtla.io",
    category: "forecasting",
    description: "专注时间序列预测的 AI 模型和平台，适合销量、库存、流量、价格等历史数据预测。",
    recommendation: 4,
    beginner: 3,
    pricing: "部分免费",
    tags: ["预测", "时间序列", "销量", "库存"],
    keywords: ["预测", "时间序列", "销量", "库存", "价格", "趋势", "数据"]
  },
  {
    id: "zams",
    name: "Zams",
    url: "https://zams.com",
    category: "forecasting",
    description: "面向收入团队的 AI 工作者平台，适合线索、销售、转化和业务增长相关的预测与自动化。",
    recommendation: 4,
    beginner: 3,
    pricing: "付费为主",
    tags: ["预测", "销售", "收入", "自动化"],
    keywords: ["预测", "销售", "收入", "转化", "线索", "增长", "业务", "自动化"]
  },
  {
    id: "khanmigo",
    name: "Khanmigo",
    url: "https://www.khanmigo.ai",
    category: "science",
    description: "Khan Academy 的 AI 学习助手，适合把数学、科学和编程概念拆成循序渐进的解释。",
    recommendation: 4,
    beginner: 5,
    pricing: "付费为主",
    tags: ["科普", "学习", "数学", "辅导"],
    keywords: ["科普", "学习", "数学", "科学", "编程", "解释", "学生"]
  },
  {
    id: "elicit",
    name: "Elicit",
    url: "https://elicit.com",
    category: "science",
    description: "AI 论文研究助手，适合围绕一个问题找论文、提炼结论和整理证据表。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["论文", "研究", "科普", "证据"],
    keywords: ["科普", "论文", "研究", "学习", "文献", "资料", "证据"]
  },
  {
    id: "consensus",
    name: "Consensus",
    url: "https://consensus.app",
    category: "science",
    description: "面向学术论文的 AI 搜索工具，适合用真实研究回答健康、心理、教育和科学问题。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["论文", "搜索", "证据", "科普"],
    keywords: ["科普", "论文", "研究", "搜索", "证据", "学习", "科学"]
  },
  {
    id: "scispace",
    name: "SciSpace",
    url: "https://typeset.io",
    category: "science",
    description: "适合读论文和解释公式、图表、段落的 AI 学术助手，新手看论文时很省力。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["论文", "阅读", "解释", "科普"],
    keywords: ["科普", "论文", "阅读", "学习", "公式", "图表", "资料"]
  },
  {
    id: "wolframalpha",
    name: "WolframAlpha",
    url: "https://www.wolframalpha.com",
    category: "science",
    description: "计算型知识引擎，适合数学、物理、统计和单位换算等需要可靠计算的科普问题。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["计算", "数学", "科学", "科普"],
    keywords: ["科普", "数学", "物理", "计算", "统计", "公式", "学习"]
  },
  {
    id: "finchat",
    name: "FinChat",
    url: "https://finchat.io",
    category: "finance",
    description: "面向投资研究的 AI 财经助手，适合查公司数据、财报摘要、同业对比和投资问题。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["财经", "股票", "财报", "研究"],
    keywords: ["财经", "股票", "财报", "投资", "公司", "研报", "金融"]
  },
  {
    id: "koyfin",
    name: "Koyfin",
    url: "https://www.koyfin.com",
    category: "finance",
    description: "专业投资数据和图表平台，适合看宏观、公司、估值、行业和市场仪表盘。",
    recommendation: 4,
    beginner: 3,
    pricing: "部分免费",
    tags: ["财经", "图表", "宏观", "股票"],
    keywords: ["财经", "股票", "宏观", "图表", "市场", "估值", "投资"]
  },
  {
    id: "fiscal-ai",
    name: "Fiscal.ai",
    url: "https://fiscal.ai",
    category: "finance",
    description: "AI 财经研究平台，适合跟踪公司、财报电话会、市场新闻和投资主题。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["财经", "财报", "新闻", "研究"],
    keywords: ["财经", "股票", "财报", "新闻", "投资", "公司", "研报"]
  },
  {
    id: "fintool",
    name: "Fintool",
    url: "https://fintool.com",
    category: "finance",
    description: "用 AI 检索上市公司文件、电话会和财务信息，适合快速定位原始资料。",
    recommendation: 4,
    beginner: 3,
    pricing: "付费为主",
    tags: ["财经", "文件", "财报", "检索"],
    keywords: ["财经", "财报", "SEC", "公司", "投资", "文件", "研究"]
  },
  {
    id: "finrobot",
    name: "FinRobot",
    url: "https://github.com/AI4Finance-Foundation/FinRobot",
    category: "finance",
    description: "面向金融研究和分析任务的开源 AI Agent 项目，适合开发者研究财经智能体。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "财经", "Agent", "研究"],
    keywords: ["开源", "财经", "金融", "智能体", "投资", "研究", "代码"]
  },
  {
    id: "meshy",
    name: "Meshy",
    url: "https://www.meshy.ai",
    category: "three-d",
    description: "文字或图片生成 3D 模型，适合游戏资产、产品概念和快速可视化。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["3D", "模型", "游戏资产", "图片转3D"],
    keywords: ["3D", "模型", "游戏", "资产", "产品", "图片", "设计"]
  },
  {
    id: "tripo",
    name: "Tripo",
    url: "https://www.tripo3d.ai",
    category: "three-d",
    description: "AI 3D 模型生成工具，适合从文字或图片快速生成可下载的 3D 资产。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["3D", "模型", "资产", "图片转3D"],
    keywords: ["3D", "模型", "游戏", "资产", "图片", "设计", "打印"]
  },
  {
    id: "spline",
    name: "Spline",
    url: "https://spline.design",
    category: "three-d",
    description: "浏览器里的 3D 设计工具，带 AI 辅助能力，适合做网页 3D、交互场景和产品展示。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["3D", "设计", "网页", "交互"],
    keywords: ["3D", "网页", "设计", "产品", "交互", "网站"]
  },
  {
    id: "hunyuan3d",
    name: "Hunyuan3D",
    url: "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
    category: "three-d",
    description: "腾讯混元开源 3D 生成项目，适合研究图片生成 3D 和本地模型实验。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "国产", "3D", "模型"],
    keywords: ["开源", "国产", "3D", "模型", "图片转3D", "本地", "研究"]
  },
  {
    id: "trellis",
    name: "TRELLIS",
    url: "https://github.com/microsoft/TRELLIS",
    category: "three-d",
    description: "微软开源的 3D 资产生成研究项目，适合关注前沿 3D 生成模型的人。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "3D", "模型", "研究"],
    keywords: ["开源", "3D", "模型", "研究", "资产", "本地"]
  },
  {
    id: "gamma",
    name: "Gamma",
    url: "https://gamma.app",
    category: "office",
    description: "输入主题生成漂亮演示和文档，做 PPT 很省时间。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["PPT", "演示", "办公", "文档"],
    keywords: ["PPT", "办公", "简历", "海报"]
  },
  {
    id: "canva",
    name: "Canva",
    url: "https://www.canva.com",
    category: "office",
    description: "设计门槛低，适合做海报、简历、社媒图和演示。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["设计", "海报", "简历", "PPT"],
    keywords: ["办公", "海报", "简历", "PPT", "Logo"]
  },
  {
    id: "manus",
    name: "Manus",
    url: "https://manus.im",
    category: "office",
    description: "通用 AI Agent，适合把调研、整理、网页操作和多步骤任务交给 AI 尝试执行。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["Agent", "办公", "调研", "自动化"],
    keywords: ["办公", "智能体", "Agent", "调研", "自动化", "赚钱", "网站"]
  },
  {
    id: "genspark",
    name: "Genspark",
    url: "https://www.genspark.ai",
    category: "office",
    description: "面向搜索、报告、页面和演示生成的 AI Agent 工具，适合快速做资料整理和交付物。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["Agent", "搜索", "报告", "PPT"],
    keywords: ["办公", "搜索", "PPT", "报告", "学习", "资料", "自动化"]
  },
  {
    id: "lovart",
    name: "Lovart",
    url: "https://www.lovart.ai",
    category: "office",
    description: "AI 设计 Agent，适合从一句需求生成海报、品牌视觉、社媒图和设计方向。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["设计", "Agent", "海报", "品牌"],
    keywords: ["办公", "设计", "海报", "Logo", "PPT", "品牌", "自媒体"]
  },
  {
    id: "cursor",
    name: "Cursor",
    url: "https://cursor.com",
    category: "coding",
    description: "AI 编程编辑器，适合写代码、改项目和学习开发。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["代码", "编程", "网站", "创业"],
    keywords: ["代码", "编程", "网站", "赚钱"]
  },
  {
    id: "bolt",
    name: "Bolt",
    url: "https://bolt.new",
    category: "coding",
    description: "一句话生成网页应用，新手也能快速做出可运行原型。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["网站", "应用", "原型", "代码"],
    keywords: ["代码", "网站", "赚钱", "游戏"]
  },
  {
    id: "lovable",
    name: "Lovable",
    url: "https://lovable.dev",
    category: "coding",
    description: "用自然语言生成产品界面和应用，适合做 MVP。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["网站", "MVP", "产品", "创业"],
    keywords: ["代码", "网站", "赚钱", "游戏"]
  },
  {
    id: "replit",
    name: "Replit",
    url: "https://replit.com",
    category: "coding",
    description: "在线开发和部署平台，适合从浏览器里学习和发布项目。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["代码", "部署", "学习", "网站"],
    keywords: ["代码", "网站", "学习", "游戏"]
  },
  {
    id: "character-ai",
    name: "Character AI",
    url: "https://character.ai",
    category: "roleplay",
    description: "和各种角色聊天，适合娱乐、剧情互动和语言练习。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["角色", "聊天", "娱乐", "陪伴"],
    keywords: ["角色", "聊天", "娱乐"]
  },
  {
    id: "deepl",
    name: "DeepL",
    url: "https://www.deepl.com",
    category: "translate",
    description: "高质量翻译工具，适合文章、邮件和跨语言学习。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["翻译", "写作", "语言", "办公"],
    keywords: ["翻译", "学习", "办公"]
  },
  {
    id: "heygen",
    name: "HeyGen",
    url: "https://www.heygen.com",
    category: "avatar",
    description: "创建 AI 数字人口播视频，适合课程、营销和自媒体。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["数字人", "视频", "口播", "营销"],
    keywords: ["数字人", "视频", "赚钱", "自媒体"]
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    url: "https://chat.deepseek.com",
    category: "domestic",
    description: "国产推理和编程能力很强的 AI 助手，适合学习、写作、代码和资料分析。",
    recommendation: 5,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "聊天", "代码", "推理"],
    keywords: ["国产", "聊天", "学习", "写作", "代码", "编程", "赚钱", "大模型"]
  },
  {
    id: "kimi",
    name: "Kimi",
    url: "https://kimi.com",
    category: "domestic",
    description: "适合长文阅读、资料总结和学习问答的国产 AI 助手，新手上手很快。",
    recommendation: 5,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "长文", "学习", "总结"],
    keywords: ["国产", "聊天", "学习", "写作", "搜索", "办公", "大模型"]
  },
  {
    id: "doubao",
    name: "豆包",
    url: "https://www.doubao.com",
    category: "domestic",
    description: "字节跳动旗下 AI 助手，适合聊天、写作、图片理解、学习和日常效率。",
    recommendation: 5,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "聊天", "写作", "多模态"],
    keywords: ["国产", "聊天", "学习", "写作", "办公", "图片", "大模型"]
  },
  {
    id: "qwen",
    name: "通义千问",
    url: "https://tongyi.aliyun.com/qianwen/",
    category: "domestic",
    description: "阿里云通义大模型入口，适合问答、写作、办公、学习和多模态体验。",
    recommendation: 5,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "聊天", "办公", "学习"],
    keywords: ["国产", "聊天", "学习", "写作", "办公", "大模型"]
  },
  {
    id: "wenxin",
    name: "文心一言",
    url: "https://yiyan.baidu.com",
    category: "domestic",
    description: "百度推出的国产 AI 助手，适合搜索式问答、写作、办公和创意生成。",
    recommendation: 4,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "搜索", "写作", "办公"],
    keywords: ["国产", "聊天", "搜索", "学习", "写作", "办公", "大模型"]
  },
  {
    id: "metaso",
    name: "秘塔AI搜索",
    url: "https://metaso.cn",
    category: "domestic",
    description: "国产 AI 搜索工具，适合查资料、找来源、做学习和选题研究。",
    recommendation: 5,
    beginner: 5,
    pricing: "免费体验",
    tags: ["国产", "搜索", "学习", "资料"],
    keywords: ["国产", "搜索", "学习", "办公", "资料", "自媒体"]
  },
  {
    id: "coze-cn",
    name: "扣子",
    url: "https://www.coze.cn",
    category: "domestic",
    description: "字节推出的 AI 智能体平台，适合做聊天机器人、自动化助手和小工具。",
    recommendation: 4,
    beginner: 4,
    pricing: "免费体验",
    tags: ["国产", "智能体", "机器人", "自动化"],
    keywords: ["国产", "聊天", "办公", "赚钱", "接单", "自动化", "智能体"]
  },
  {
    id: "jimeng",
    name: "即梦AI",
    url: "https://jimeng.jianying.com",
    category: "domestic",
    description: "剪映旗下 AI 创作工具，适合生成图片、视频和短视频创意素材。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["国产", "图片", "视频", "短视频"],
    keywords: ["国产", "图片", "绘画", "视频", "短视频", "海报", "自媒体", "赚钱"]
  },
  {
    id: "hailuo",
    name: "海螺AI",
    url: "https://hailuoai.com",
    category: "domestic",
    description: "MiniMax 旗下 AI 应用入口，适合聊天、视频生成和创意内容体验。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["国产", "聊天", "视频", "创意"],
    keywords: ["国产", "聊天", "视频", "短视频", "写作", "自媒体", "赚钱"]
  },
  {
    id: "wanxiang",
    name: "通义万相",
    url: "https://tongyi.aliyun.com/wanxiang/",
    category: "domestic",
    description: "阿里通义旗下 AI 图像创作工具，适合图片生成、设计和视觉创意。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["国产", "绘画", "图片", "设计"],
    keywords: ["国产", "图片", "绘画", "海报", "Logo", "设计"]
  },
  {
    id: "comfyui",
    name: "ComfyUI",
    url: "https://github.com/comfyanonymous/ComfyUI",
    category: "image",
    description: "节点式 AI 图像和视频工作流工具，适合把生成过程搭成可复用流水线。",
    recommendation: 5,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "工作流", "绘画", "视频"],
    keywords: ["开源", "图片", "绘画", "视频", "工作流", "产品图", "海报", "Logo"]
  },
  {
    id: "stable-diffusion-webui",
    name: "Stable Diffusion WebUI",
    url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui",
    category: "image",
    description: "经典开源 Stable Diffusion 网页界面，插件生态丰富，适合深度玩图。",
    recommendation: 5,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "绘画", "插件", "本地"],
    keywords: ["开源", "图片", "绘画", "海报", "Logo", "表情包", "产品图"]
  },
  {
    id: "invokeai",
    name: "InvokeAI",
    url: "https://github.com/invoke-ai/InvokeAI",
    category: "image",
    description: "面向创作者的开源生成式视觉工具，适合管理模型和做稳定图像生产。",
    recommendation: 4,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "绘画", "创作", "本地"],
    keywords: ["开源", "图片", "绘画", "海报", "产品图"]
  },
  {
    id: "ideogram",
    name: "Ideogram",
    url: "https://ideogram.ai",
    category: "image",
    description: "擅长带文字的图片和海报生成，适合 Logo、标题图和社媒视觉。",
    recommendation: 5,
    beginner: 5,
    pricing: "部分免费",
    tags: ["图片", "文字海报", "Logo", "设计"],
    keywords: ["图片", "绘画", "海报", "Logo", "设计", "标题"]
  },
  {
    id: "leonardo",
    name: "Leonardo.Ai",
    url: "https://leonardo.ai",
    category: "image",
    description: "适合游戏资产、角色设定、产品图和风格化视觉的 AI 图像平台。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["图片", "游戏资产", "角色", "产品图"],
    keywords: ["图片", "绘画", "游戏", "产品图", "角色", "海报"]
  },
  {
    id: "huggingface-spaces",
    name: "Hugging Face Spaces",
    url: "https://huggingface.co/spaces",
    category: "learning",
    description: "海量 AI Demo 游乐场，能直接体验社区模型、开源应用和实验项目。",
    recommendation: 5,
    beginner: 4,
    pricing: "免费体验",
    tags: ["开源", "Demo", "模型", "社区"],
    keywords: ["开源", "模型", "Demo", "学习", "游戏", "图片", "视频", "音乐"]
  },
  {
    id: "replicate",
    name: "Replicate",
    url: "https://replicate.com",
    category: "coding",
    description: "在线运行开源模型的平台，适合快速试模型、做原型和接入应用。",
    recommendation: 4,
    beginner: 3,
    pricing: "部分免费",
    tags: ["开源", "模型", "API", "原型"],
    keywords: ["开源", "模型", "API", "图片", "视频", "音乐", "网站"]
  },
  {
    id: "ollama",
    name: "Ollama",
    url: "https://ollama.com",
    category: "chat",
    description: "在本地运行大模型的工具，适合把 DeepSeek、Qwen、Llama 等模型装到电脑里玩。",
    recommendation: 5,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "本地模型", "聊天", "开发"],
    keywords: ["开源", "本地", "大模型", "聊天", "学习", "代码", "隐私"]
  },
  {
    id: "open-webui",
    name: "Open WebUI",
    url: "https://github.com/open-webui/open-webui",
    category: "chat",
    description: "可自托管的 AI 聊天界面，常搭配 Ollama 做本地 ChatGPT。",
    recommendation: 5,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "聊天", "本地", "自托管"],
    keywords: ["开源", "本地", "聊天", "大模型", "学习", "办公"]
  },
  {
    id: "lobechat",
    name: "LobeChat",
    url: "https://lobehub.com",
    category: "chat",
    description: "开源 AI 聊天和 Agent 前端，界面精美，适合搭自己的多模型助手。",
    recommendation: 4,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "聊天", "Agent", "多模型"],
    keywords: ["开源", "聊天", "智能体", "办公", "大模型"]
  },
  {
    id: "dify",
    name: "Dify",
    url: "https://dify.ai",
    category: "coding",
    description: "开源 LLM 应用开发平台，适合搭知识库问答、工作流和 AI 应用。",
    recommendation: 5,
    beginner: 4,
    pricing: "部分免费",
    tags: ["开源", "智能体", "工作流", "知识库"],
    keywords: ["开源", "智能体", "工作流", "客服", "办公", "知识库", "网站"]
  },
  {
    id: "anythingllm",
    name: "AnythingLLM",
    url: "https://anythingllm.com",
    category: "learning",
    description: "把文档、网页和知识库变成 AI 问答空间，可本地也可团队使用。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["开源", "知识库", "文档", "问答"],
    keywords: ["开源", "学习", "资料", "知识库", "办公", "问答"]
  },
  {
    id: "openhands",
    name: "OpenHands",
    url: "https://github.com/All-Hands-AI/OpenHands",
    category: "coding",
    description: "开源 AI 软件开发智能体，可以读写代码、运行命令和处理开发任务。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "编程", "Agent", "开发"],
    keywords: ["开源", "代码", "编程", "网站", "游戏", "智能体"]
  },
  {
    id: "cline",
    name: "Cline",
    url: "https://github.com/cline/cline",
    category: "coding",
    description: "VS Code 里的开源 AI 编程 Agent，能修改项目、运行命令和解释代码。",
    recommendation: 4,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "编程", "VS Code", "Agent"],
    keywords: ["开源", "代码", "编程", "网站", "游戏", "智能体"]
  },
  {
    id: "aider",
    name: "Aider",
    url: "https://github.com/Aider-AI/aider",
    category: "coding",
    description: "命令行 AI 结对编程工具，适合会用 Git 的开发者快速改代码。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "编程", "命令行", "Git"],
    keywords: ["开源", "代码", "编程", "网站", "游戏"]
  },
  {
    id: "continue",
    name: "Continue",
    url: "https://www.continue.dev",
    category: "coding",
    description: "开源 AI 代码助手，可接入本地或云端模型，适合补全、问答和改代码。",
    recommendation: 4,
    beginner: 3,
    pricing: "免费体验",
    tags: ["开源", "编程", "IDE", "本地模型"],
    keywords: ["开源", "代码", "编程", "网站", "本地"]
  },
  {
    id: "stable-audio",
    name: "Stable Audio",
    url: "https://www.stableaudio.com",
    category: "music",
    description: "Stability AI 的音乐和音频生成工具，适合配乐、音效和创作灵感。",
    recommendation: 4,
    beginner: 4,
    pricing: "部分免费",
    tags: ["音乐", "音效", "配乐", "创作"],
    keywords: ["音乐", "音效", "配乐", "制作音乐", "视频"]
  },
  {
    id: "elevenlabs-sfx",
    name: "ElevenLabs Sound Effects",
    url: "https://elevenlabs.io/sound-effects",
    category: "voice",
    description: "用文字生成音效，适合短视频、小游戏、播客和剧情内容。",
    recommendation: 4,
    beginner: 5,
    pricing: "部分免费",
    tags: ["音效", "配音", "视频", "游戏"],
    keywords: ["音效", "配音", "视频", "游戏", "播客"]
  },
  {
    id: "wan-video",
    name: "Wan2.2",
    url: "https://github.com/Wan-Video/Wan2.2",
    category: "video",
    description: "开源视频生成模型项目，适合关注本地视频生成和模型实验的人。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "视频", "模型", "本地"],
    keywords: ["开源", "视频", "模型", "短视频", "电影"]
  },
  {
    id: "framepack",
    name: "FramePack",
    url: "https://github.com/lllyasviel/FramePack",
    category: "video",
    description: "面向消费级显卡的视频生成项目，适合折腾本地 AI 视频。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "视频", "本地", "模型"],
    keywords: ["开源", "视频", "短视频", "电影", "本地"]
  },
  {
    id: "hunyuan-video",
    name: "HunyuanVideo",
    url: "https://github.com/Tencent-Hunyuan/HunyuanVideo",
    category: "video",
    description: "腾讯混元开源视频生成模型，适合研究文生视频和本地部署。",
    recommendation: 4,
    beginner: 2,
    pricing: "免费体验",
    tags: ["开源", "国产", "视频", "模型"],
    keywords: ["开源", "国产", "视频", "短视频", "电影", "模型"]
  },
  {
    id: "modelscope",
    name: "魔搭 ModelScope",
    url: "https://www.modelscope.cn",
    category: "domestic",
    description: "国内模型社区和 AI 应用平台，适合找国产模型、Demo 和开源项目。",
    recommendation: 4,
    beginner: 4,
    pricing: "免费体验",
    tags: ["国产", "开源", "模型", "社区"],
    keywords: ["国产", "开源", "模型", "Demo", "学习", "视频", "图片", "语音"]
  }
];

export const scenarios: Scenario[] = [
  {
    id: "earn",
    title: "我想赚钱",
    description: "做网站、写代码、接单、做自动化工具，从可交付作品开始。",
    icon: BadgeDollarSign,
    toolIds: ["cursor", "lovable", "bolt", "chatgpt"]
  },
  {
    id: "video",
    title: "我想做视频",
    description: "先生成镜头，再补配音和脚本，快速做出短视频雏形。",
    icon: Video,
    toolIds: ["kling", "runway", "pika"]
  },
  {
    id: "music",
    title: "我想做音乐",
    description: "写一句想法，直接听到旋律、歌词和完整歌曲。",
    icon: Music2,
    toolIds: ["suno", "udio"]
  },
  {
    id: "image",
    title: "我想做图片",
    description: "把头像、海报、Logo、表情包的第一版先做出来。",
    icon: ImageIcon,
    toolIds: ["midjourney", "krea", "firefly"]
  },
  {
    id: "website",
    title: "我想做网站",
    description: "不用先学框架，直接让 AI 帮你搭起可运行页面。",
    icon: Wand2,
    toolIds: ["bolt", "lovable", "replit"]
  },
  {
    id: "writing",
    title: "我想写作",
    description: "小说、文案、脚本和英文润色，从提纲到成稿都能加速。",
    icon: BookOpenCheck,
    toolIds: ["sudowrite", "jasper", "copy-ai", "grammarly"]
  },
  {
    id: "forecasting",
    title: "我想做预测",
    description: "把表格和历史数据丢给 AI，先看趋势、图表和下一步判断。",
    icon: Compass,
    toolIds: ["julius", "akkio", "timegpt", "zams"]
  },
  {
    id: "science",
    title: "我想看懂知识",
    description: "论文、概念、公式和复杂问题，先让 AI 讲成能听懂的话。",
    icon: GraduationCap,
    toolIds: ["consensus", "elicit", "scispace", "wolframalpha"]
  },
  {
    id: "finance",
    title: "我想看财经",
    description: "财报、行情、公司研究和市场新闻，用 AI 先做资料整理。",
    icon: BadgeDollarSign,
    toolIds: ["finchat", "koyfin", "fiscal-ai", "fintool"]
  },
  {
    id: "three-d",
    title: "我想做3D",
    description: "文字或图片生成模型资产，用于游戏、展示、打印和空间原型。",
    icon: ImageIcon,
    toolIds: ["meshy", "tripo", "spline", "hunyuan3d"]
  }
];

export const trendingIds = [
  "chatgpt",
  "sudowrite",
  "meshy",
  "suno",
  "kling",
  "cursor",
  "julius",
  "finchat",
  "elicit",
  "midjourney",
  "claude",
  "perplexity",
  "manus",
  "gamma",
  "genspark",
  "elevenlabs",
  "deepseek",
  "kimi"
];

export const playbooks: Playbook[] = [
  {
    id: "one-line-song",
    title: "一句话生成一首歌",
    description: "写下主题、情绪和风格，几分钟听到一首完整 Demo。",
    query: "音乐",
    toolIds: ["suno", "udio", "stable-audio", "doubao", "chatgpt", "qwen", "huggingface-spaces"],
    featuredToolId: "suno",
    outcome: "完整歌曲 Demo",
    time: "5分钟",
    difficulty: "入门",
    steps: ["写一句主题：比如“下班路上的电子流行歌”。", "补充风格、情绪、男女声和语言。", "挑一版继续延展，换封面后就能分享。"]
  },
  {
    id: "movie-shot",
    title: "把一句话变成电影镜头",
    description: "从脑洞画面开始，生成 5 秒短片，适合做短视频开头。",
    query: "视频",
    toolIds: ["kling", "jimeng", "hailuo", "runway", "pika", "luma", "wan-video", "framepack", "hunyuan-video"],
    featuredToolId: "kling",
    outcome: "电影感短镜头",
    time: "10分钟",
    difficulty: "入门",
    steps: ["写清楚主体、地点、动作和镜头运动。", "先生成短镜头，不满意就只改一个变量。", "选最好的一条，再加配音或字幕。"]
  },
  {
    id: "avatar-talk",
    title: "让数字人替你讲一段话",
    description: "输入文案，生成一个会开口介绍产品、课程或故事的虚拟人物。",
    query: "数字人",
    toolIds: ["heygen", "hailuo", "jimeng", "elevenlabs", "elevenlabs-sfx", "canva", "qwen"],
    featuredToolId: "heygen",
    outcome: "数字人口播视频",
    time: "15分钟",
    difficulty: "进阶",
    steps: ["先用 AI 写一段 80 字口播稿。", "选择数字人形象和声音。", "生成后检查口型、停顿和字幕。"]
  },
  {
    id: "website-in-hour",
    title: "1小时做一个作品集网站",
    description: "把个人介绍、作品和联系方式丢给 AI，生成一个可发布的网站。",
    query: "网站",
    toolIds: ["bolt", "lovable", "cursor", "replit", "deepseek", "qwen", "openhands", "cline", "continue"],
    featuredToolId: "bolt",
    outcome: "可访问网站链接",
    time: "60分钟",
    difficulty: "进阶",
    steps: ["列出首页、作品、关于我、联系四块内容。", "让 AI 生成页面，再逐块改文案和颜色。", "部署后用手机检查首屏和按钮。"]
  },
  {
    id: "logo-kit",
    title: "生成一套品牌Logo方案",
    description: "给一个品牌名和气质，快速拿到 Logo、色彩和应用示意。",
    query: "Logo",
    toolIds: ["midjourney", "ideogram", "krea", "firefly", "wanxiang", "canva", "stable-diffusion-webui", "invokeai"],
    featuredToolId: "ideogram",
    outcome: "Logo 概念套图",
    time: "20分钟",
    difficulty: "入门",
    steps: ["写品牌名、行业、气质和禁用元素。", "生成 6 个方向，不要只看第一张。", "把喜欢的方向放进 Canva 做应用预览。"]
  },
  {
    id: "poster",
    title: "做一张赛博风活动海报",
    description: "输入活动主题和时间地点，生成视觉图，再排版成海报。",
    query: "海报",
    toolIds: ["canva", "ideogram", "firefly", "jimeng", "wanxiang", "krea", "comfyui", "leonardo"],
    featuredToolId: "canva",
    outcome: "可发布海报",
    time: "15分钟",
    difficulty: "入门",
    steps: ["先生成主视觉：人物、场景、色调。", "在 Canva 放标题、时间、地点和二维码。", "导出手机海报和朋友圈比例。"]
  },
  {
    id: "meme-pack",
    title: "做一套表情包",
    description: "把同一个角色生成多种情绪，配上短句就能变成表情包。",
    query: "表情包",
    toolIds: ["jimeng", "krea", "midjourney", "canva", "doubao", "stable-diffusion-webui", "invokeai", "wanxiang"],
    featuredToolId: "jimeng",
    outcome: "9宫格表情包",
    time: "20分钟",
    difficulty: "脑洞",
    steps: ["先确定角色：猫系打工人、冷脸老师等。", "生成开心、崩溃、疑惑、拒绝等表情。", "加 2 到 6 个字的短句，统一字号。"]
  },
  {
    id: "novel-world",
    title: "搭一个小说世界观",
    description: "让 AI 帮你生成时代背景、人物关系、冲突和前三章大纲。",
    query: "小说",
    toolIds: ["sudowrite", "novelcrafter", "claude", "chatgpt", "kimi", "doubao", "deepseek", "qwen"],
    featuredToolId: "sudowrite",
    outcome: "小说设定文档",
    time: "25分钟",
    difficulty: "脑洞",
    steps: ["先给类型：悬疑、仙侠、科幻或都市。", "让 AI 生成主角、反派和核心冲突。", "继续追问前三章大纲和开头 800 字。"]
  },
  {
    id: "ppt",
    title: "10分钟生成一份PPT",
    description: "从主题到大纲再到视觉页面，快速做出能讲的演示。",
    query: "PPT",
    toolIds: ["gamma", "genspark", "canva", "qwen", "kimi", "chatgpt", "doubao", "deepseek"],
    featuredToolId: "gamma",
    outcome: "演示文稿",
    time: "10分钟",
    difficulty: "入门",
    steps: ["先让 AI 生成 8 页大纲。", "用 Gamma 或 Canva 生成页面。", "手动检查标题是否太长、图文是否拥挤。"]
  },
  {
    id: "resume",
    title: "把经历改成漂亮简历",
    description: "把零散经历交给 AI，整理成岗位匹配的简历表达。",
    query: "简历",
    toolIds: ["chatgpt", "kimi", "deepseek", "canva", "doubao", "qwen", "claude"],
    featuredToolId: "kimi",
    outcome: "一页简历初稿",
    time: "30分钟",
    difficulty: "入门",
    steps: ["贴上经历，不要先管格式。", "让 AI 按岗位 JD 改成结果导向表达。", "放进 Canva 模板，控制在一页。"]
  },
  {
    id: "podcast",
    title: "把文章变成播客脚本",
    description: "把一篇长文改成双人对谈，再生成自然配音。",
    query: "配音",
    toolIds: ["notebooklm", "kimi", "elevenlabs", "elevenlabs-sfx", "doubao", "stable-audio", "qwen"],
    featuredToolId: "notebooklm",
    outcome: "播客脚本和音频",
    time: "20分钟",
    difficulty: "进阶",
    steps: ["先让 AI 提炼文章核心观点。", "改成两人对话脚本，加入停顿和转场。", "用配音工具生成音频，听一遍再改。"]
  },
  {
    id: "study-room",
    title: "把资料变成私人老师",
    description: "上传资料后让 AI 给你讲重点、出题、批改答案。",
    query: "学习",
    toolIds: ["notebooklm", "kimi", "perplexity", "metaso", "doubao", "anythingllm", "dify", "open-webui"],
    featuredToolId: "notebooklm",
    outcome: "资料问答空间",
    time: "12分钟",
    difficulty: "入门",
    steps: ["上传 PDF、网页或笔记。", "先问：这份资料最重要的 5 点是什么。", "再让它出 10 道题，回答后请它批改。"]
  },
  {
    id: "ai-search-map",
    title: "用AI搜索做选题地图",
    description: "围绕一个主题自动找资料、观点、来源和延伸问题。",
    query: "搜索",
    toolIds: ["perplexity", "metaso", "gemini", "wenxin", "genspark", "kimi", "doubao", "modelscope"],
    featuredToolId: "metaso",
    outcome: "选题研究地图",
    time: "15分钟",
    difficulty: "入门",
    steps: ["输入一个领域：比如“AI玩具”。", "让 AI 列出人群、痛点、机会和争议。", "点开来源，保留真实链接。"]
  },
  {
    id: "role-story",
    title: "和AI角色玩一段剧情",
    description: "设定角色、世界和目标，开始一段可互动的文字冒险。",
    query: "角色",
    toolIds: ["character-ai", "doubao", "chatgpt", "kimi", "claude", "qwen", "lobechat"],
    featuredToolId: "character-ai",
    outcome: "互动剧情",
    time: "随时",
    difficulty: "脑洞",
    steps: ["设定你是谁、AI 是谁、故事发生在哪。", "给一个明确目标：逃出古堡、经营咖啡店等。", "让 AI 每轮给你 3 个选择。"]
  },
  {
    id: "translator",
    title: "把中文改成地道英文",
    description: "不是逐字翻译，而是按邮件、简历、社媒或学术语气重写。",
    query: "翻译",
    toolIds: ["deepl", "chatgpt", "qwen", "kimi", "gemini", "doubao", "grammarly"],
    featuredToolId: "deepl",
    outcome: "地道译文",
    time: "3分钟",
    difficulty: "入门",
    steps: ["先说明用途：邮件、简历、论文或帖子。", "贴中文，让 AI 给直译和自然表达两版。", "要求它解释关键表达差异。"]
  },
  {
    id: "mini-game",
    title: "做一个浏览器小游戏",
    description: "用一句话描述玩法，让 AI 生成可玩的网页小游戏。",
    query: "游戏",
    toolIds: ["bolt", "lovable", "cursor", "deepseek", "replit", "openhands", "cline", "aider", "elevenlabs-sfx"],
    featuredToolId: "bolt",
    outcome: "可玩的小游戏",
    time: "45分钟",
    difficulty: "进阶",
    steps: ["描述规则：得分、失败条件、操作方式。", "先做最小可玩版，不急着加美术。", "试玩后让 AI 修 bug、加音效和移动端控制。"]
  },
  {
    id: "agent-bot",
    title: "搭一个AI客服机器人",
    description: "把常见问题、产品资料和语气要求交给智能体平台。",
    query: "智能体",
    toolIds: ["coze-cn", "dify", "qwen", "doubao", "deepseek", "anythingllm", "open-webui", "manus"],
    featuredToolId: "coze-cn",
    outcome: "问答机器人",
    time: "30分钟",
    difficulty: "进阶",
    steps: ["整理 20 个常见问题和标准答案。", "设置机器人语气、边界和不能回答的内容。", "连续问 10 个刁钻问题，修正知识库。"]
  },
  {
    id: "product-photo",
    title: "把普通照片变成产品大片",
    description: "给产品换背景、加光影、做电商主图或社媒图。",
    query: "图片",
    toolIds: ["krea", "firefly", "jimeng", "wanxiang", "canva", "comfyui", "leonardo", "invokeai", "replicate"],
    featuredToolId: "krea",
    outcome: "产品视觉图",
    time: "20分钟",
    difficulty: "进阶",
    steps: ["上传产品图，先抠出主体。", "生成 3 种场景：极简、户外、节日。", "保留产品真实形状，避免过度变形。"]
  },
  {
    id: "daily-planner",
    title: "生成一天的行动计划",
    description: "把一堆待办事项交给 AI，排优先级和时间块。",
    query: "办公",
    toolIds: ["manus", "chatgpt", "doubao", "kimi", "deepseek", "qwen", "claude", "open-webui"],
    featuredToolId: "doubao",
    outcome: "今日行动清单",
    time: "5分钟",
    difficulty: "入门",
    steps: ["列出所有待办和截止时间。", "让 AI 分成必须做、可以做、先不做。", "要求它排成上午、下午、晚上三个时间块。"]
  },
  {
    id: "viral-title",
    title: "批量生成爆款标题",
    description: "给主题和人群，生成不同情绪钩子的标题和封面文案。",
    query: "写作",
    toolIds: ["jasper", "copy-ai", "doubao", "chatgpt", "kimi", "metaso", "canva", "perplexity"],
    featuredToolId: "jasper",
    outcome: "标题和封面文案",
    time: "8分钟",
    difficulty: "入门",
    steps: ["说明平台：小红书、B站、公众号或抖音。", "让 AI 生成 20 个标题，分好奇、反差、清单三类。", "挑 3 个配封面文字做 A/B 测试。"]
  },
  {
    id: "campaign-copy",
    title: "做一套营销文案包",
    description: "把产品卖点变成官网标题、广告语、邮件和社媒帖子。",
    query: "文案",
    toolIds: ["jasper", "copy-ai", "chatgpt", "claude", "grammarly", "canva", "lovart", "genspark"],
    featuredToolId: "jasper",
    outcome: "多平台文案初稿",
    time: "18分钟",
    difficulty: "入门",
    steps: ["先写清楚产品、人群、价格和最强卖点。", "生成官网、广告、邮件、短视频口播四套文案。", "用 Grammarly 或 Claude 调整语气，保留最像人的版本。"]
  },
  {
    id: "sales-forecast",
    title: "用历史表格预测下月销量",
    description: "上传销量、日期、渠道和活动数据，让 AI 找趋势并给出预测解释。",
    query: "预测",
    toolIds: ["julius", "akkio", "timegpt", "zams", "datarobot", "chatgpt", "claude", "manus"],
    featuredToolId: "julius",
    outcome: "销量预测和图表",
    time: "25分钟",
    difficulty: "进阶",
    steps: ["准备包含日期、销量、渠道、价格和活动标记的表格。", "先让 AI 画趋势图，找异常点和季节性。", "再生成下月预测，并要求它写出不确定因素。"]
  },
  {
    id: "paper-to-card",
    title: "把一篇论文讲成科普卡片",
    description: "从论文或复杂概念里提炼结论、证据、限制和适合普通人看的解释。",
    query: "科普",
    toolIds: ["consensus", "elicit", "scispace", "perplexity", "wolframalpha", "notebooklm", "khanmigo", "kimi"],
    featuredToolId: "consensus",
    outcome: "科普解释卡片",
    time: "15分钟",
    difficulty: "入门",
    steps: ["先问：这个问题目前研究大致怎么说。", "让 AI 分成结论、证据、争议、注意事项四块。", "再要求它改写成中学生也能看懂的 300 字版本。"]
  },
  {
    id: "earnings-brief",
    title: "读懂一家公司最新财报",
    description: "用 AI 快速整理收入、利润、风险、管理层口径和市场关注点。",
    query: "财经",
    toolIds: ["finchat", "fiscal-ai", "fintool", "koyfin", "perplexity", "chatgpt", "claude", "finrobot"],
    featuredToolId: "finchat",
    outcome: "财报研究摘要",
    time: "20分钟",
    difficulty: "进阶",
    steps: ["输入公司名和季度，先要收入、利润、现金流三张表的摘要。", "追问管理层说了什么、市场担心什么。", "最后让 AI 列出仍需人工核对的原始来源。"]
  },
  {
    id: "text-to-3d-asset",
    title: "用一句话生成3D道具",
    description: "把角色道具、产品概念或游戏资产先做成可预览的 3D 模型。",
    query: "3D",
    toolIds: ["meshy", "tripo", "spline", "hunyuan3d", "trellis", "leonardo", "luma", "comfyui"],
    featuredToolId: "meshy",
    outcome: "3D模型资产初稿",
    time: "20分钟",
    difficulty: "进阶",
    steps: ["写清楚物体、材质、风格和用途，比如“低多边形魔法药瓶”。", "先生成 2 到 4 个方向，挑轮廓最清楚的一版。", "下载模型后放进 Spline 或游戏原型里检查比例。"]
  }
];
