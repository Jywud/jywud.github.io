// Price labels describe the usual entry point, not a guarantee of a specific quota.
const free = '有免费版';
const paid = '付费为主';
const local = '可自部署';

export const catalog = {
  对话: [
    [
      'ChatGPT',
      'openai',
      'https://chatgpt.com/',
      free,
      '一起构思选题、润色文稿，或看图分析问题。',
      'OpenAI 写作 GPT',
      true
    ],
    [
      '豆包',
      'doubao',
      'https://www.doubao.com/',
      free,
      '语音聊天、拍照提问，随手记录和整理想法。',
      'Doubao 字节跳动'
    ],
    [
      'DeepSeek',
      'deepseek',
      'https://chat.deepseek.com/',
      free,
      '分步拆解复杂问题，推敲数学和代码思路。',
      '深度求索 推理'
    ],
    [
      'Claude',
      'claude',
      'https://claude.ai/',
      free,
      '梳理长文档，反复打磨文章和交互原型。',
      'Anthropic 克劳德 写作'
    ],
    [
      'Gemini',
      'gemini',
      'https://gemini.google.com/',
      free,
      '结合图片、文本和视频提问，理解多种材料。',
      'Google 谷歌'
    ],
    [
      '通义千问',
      'qwen',
      'https://www.qianwen.com/',
      free,
      '解答中文问题，生成提纲并续写段落。',
      '阿里 千问 Qwen'
    ],
    [
      '腾讯元宝',
      'yuanbao',
      'https://yuanbao.tencent.com/',
      free,
      '阅读公众号文章，提取要点并继续追问。',
      '微信 Yuanbao'
    ],
    [
      '智谱清言',
      'qingyan',
      'https://chatglm.cn/',
      free,
      '用中文聊知识、辅助创作，也能体验智能体。',
      'ChatGLM GLM'
    ],
    ['Grok', 'grok', 'https://grok.com/', free, '围绕热点提问，对比不同观点与信息来源。', 'xAI'],
    ['Poe', 'poe', 'https://poe.com/', free, '把同一个问题交给多个模型，对比回答风格。', '多模型']
  ],
  搜索: [
    [
      'Perplexity',
      'perplexity',
      'https://www.perplexity.ai/',
      free,
      '搜索网页并汇总答案，沿引用回到原始资料。',
      '检索 引用 研究',
      true
    ],
    [
      '秘塔 AI 搜索',
      'metaso',
      'https://metaso.cn/',
      free,
      '围绕主题查资料，梳理来源和知识脉络。',
      '秘塔搜索 metaso 论文'
    ],
    [
      'Kimi',
      'kimi',
      'https://www.kimi.com/',
      free,
      '结合网页与长文档，提取数据和出处。',
      '月之暗面 阅读'
    ],
    [
      'Brave Search',
      'brave',
      'https://search.brave.com/',
      free,
      '用搜索摘要快速了解主题，再查看相关网页。',
      '网页检索'
    ],
    [
      'Kagi',
      'kagi',
      'https://kagi.com/',
      paid,
      '调整搜索结果偏好，用助手归纳网页内容。',
      '搜索引擎'
    ],
    [
      'Exa',
      'exa',
      'https://exa.ai/',
      paid,
      '用语义搜索接口为应用检索网页与相似内容。',
      'API 开发 研究'
    ]
  ],
  绘画: [
    [
      '即梦 AI',
      'jimeng',
      'https://jimeng.jianying.com/',
      free,
      '用中文描述画面，试做插画、海报和短视频。',
      '字节跳动 Jimeng 生图',
      true
    ],
    [
      'Midjourney',
      'midjourney',
      'https://www.midjourney.com/',
      paid,
      '探索光影、构图与风格，生成概念设计图。',
      'MJ 生图 插画'
    ],
    [
      'Adobe Firefly',
      'adobefirefly',
      'https://firefly.adobe.com/',
      free,
      '生成图片，补全画面或替换选中的局部内容。',
      '图像 设计 扩图'
    ],
    [
      'Ideogram',
      'ideogram',
      'https://ideogram.ai/',
      free,
      '探索文字排版与图形组合，制作封面和海报。',
      '设计 图片'
    ],
    [
      'Recraft',
      'recraft',
      'https://www.recraft.ai/',
      free,
      '生成成套图标、矢量插画和品牌设计素材。',
      'SVG 图片'
    ],
    [
      'Krea',
      'krea',
      'https://www.krea.ai/',
      free,
      '实时预览图像创意，放大和增强细节。',
      '图片 高清'
    ],
    [
      'ComfyUI',
      'comfyui',
      'https://www.comfy.org/',
      local,
      '把生图、局部重绘与放大串成节点工作流。',
      '本地 开源 图像'
    ]
  ],
  视频: [
    [
      '可灵 AI',
      'kling',
      'https://klingai.com/',
      free,
      '从一张图片出发，调整运镜与角色动作。',
      '快手 Kling 图生视频',
      true
    ],
    [
      'Runway',
      'runway',
      'https://runwayml.com/',
      free,
      '用参考图生成短片，尝试镜头和场景变化。',
      '影片'
    ],
    [
      'Veo',
      'deepmind',
      'https://deepmind.google/models/veo/',
      paid,
      '了解谷歌视频模型，探索画面与声音生成。',
      'Google DeepMind'
    ],
    [
      '海螺 AI',
      'hailuo',
      'https://hailuoai.video/',
      paid,
      '用人物参考图和文字描述制作动态片段。',
      'MiniMax Hailuo'
    ],
    [
      'Vidu',
      'vidu',
      'https://www.vidu.com/',
      free,
      '使用多张参考图，保持不同镜头里的主体特征。',
      '图生视频'
    ],
    [
      'PixVerse',
      'pixverse',
      'https://pixverse.ai/',
      free,
      '套用特效模板，把照片变成社交平台短片。',
      '动画'
    ],
    [
      'CapCut',
      'capcut',
      'https://www.capcut.com/',
      free,
      '自动生成字幕、剪辑片段和处理视频背景。',
      '剪映 剪辑'
    ]
  ],
  音频: [
    [
      'Suno',
      'suno',
      'https://suno.com/',
      free,
      '从一段描述或歌词开始，尝试不同曲风。',
      '歌曲 音乐',
      true
    ],
    [
      'Udio',
      'udio',
      'https://www.udio.com/',
      free,
      '根据风格提示生成音乐片段，尝试延展编曲。',
      '歌曲 音乐'
    ],
    [
      'ElevenLabs',
      'elevenlabs',
      'https://elevenlabs.io/',
      free,
      '把文稿转成多语言旁白，为视频制作配音。',
      'TTS 语音合成'
    ],
    [
      'Fish Audio',
      'fishaudio',
      'https://fish.audio/',
      free,
      '调整语气与节奏，生成自然的语音朗读。',
      'TTS 配音'
    ],
    [
      'Whisper',
      'github',
      'https://github.com/openai/whisper',
      local,
      '本地转写录音，生成访谈逐字稿和字幕。',
      'OpenAI 语音识别 ASR 开源'
    ]
  ],
  办公: [
    [
      'NotebookLM',
      'notebooklm',
      'https://notebooklm.google.com/',
      free,
      '围绕指定资料问答，核对引用并生成音频概览。',
      'Google 笔记 阅读 播客',
      true
    ],
    [
      'Microsoft 365 Copilot',
      'copilot',
      'https://www.microsoft.com/microsoft-365/copilot',
      paid,
      '在办公软件里整理邮件、分析表格和起草演示稿。',
      '微软 Word Excel PPT'
    ],
    [
      'Notion AI',
      'notion',
      'https://www.notion.com/product/ai',
      paid,
      '在团队知识库里找答案，整理会议记录和待办。',
      '笔记 文档'
    ],
    [
      'DeepL',
      'deepl',
      'https://www.deepl.com/translator',
      free,
      '翻译句子与文档，对比不同的译法和用词。',
      '翻译 英文'
    ],
    [
      '天工 Skywork',
      'skywork',
      'https://skywork.ai/',
      free,
      '围绕研究主题生成报告、表格和演示文稿。',
      'PPT 幻灯片'
    ],
    [
      'YouMind',
      'youmind',
      'https://youmind.com/',
      free,
      '收集网页、视频和笔记，整理素材再开始写作。',
      '知识库 阅读'
    ],
    [
      'Doc2X',
      'doc2x',
      'https://doc2x.noedgeai.com/',
      free,
      '识别 PDF 里的公式和表格，转成可编辑文档。',
      'OCR Markdown 论文'
    ]
  ],
  编程: [
    [
      'Cursor',
      'cursor',
      'https://cursor.com/',
      free,
      '在编辑器里理解项目、跨文件改代码并查看差异。',
      '写代码 开发 IDE',
      true
    ],
    [
      'Claude Code',
      'claudecode',
      'https://claude.com/product/claude-code',
      paid,
      '从终端读懂代码库，规划修改并运行测试。',
      'Anthropic 开发 CLI'
    ],
    [
      'Codex',
      'codex',
      'https://openai.com/codex/',
      paid,
      '把开发任务交给编程助手，检查修改和测试结果。',
      'OpenAI ChatGPT 写代码'
    ],
    [
      'GitHub Copilot',
      'githubcopilot',
      'https://github.com/features/copilot',
      free,
      '在开发环境里补全代码、解释函数和生成测试。',
      'IDE 微软'
    ],
    [
      'TRAE',
      'trae',
      'https://www.trae.ai/',
      free,
      '用自然语言拆解需求，在编辑器里实现功能。',
      '字节跳动 IDE'
    ],
    [
      'Gemini CLI',
      'geminicli',
      'https://github.com/google-gemini/gemini-cli',
      free,
      '从命令行阅读文件、调试程序和自动化开发任务。',
      'Google 开源 终端'
    ],
    [
      'v0',
      'v0',
      'https://v0.dev/',
      free,
      '通过对话生成网页原型，迭代前端布局与组件。',
      'Vercel UI 设计'
    ]
  ],
  智能体: [
    [
      '扣子 Coze',
      'coze',
      'https://www.coze.cn/',
      free,
      '连接知识库、插件和工作流，搭建问答助手。',
      '机器人 字节跳动 Agent',
      true
    ],
    [
      'Dify',
      'dify',
      'https://dify.ai/',
      local,
      '可视化编排模型和检索节点，开发知识库应用。',
      'RAG 工作流 Agent'
    ],
    [
      'n8n',
      'n8n',
      'https://n8n.io/',
      local,
      '连接常用服务，把触发条件和 AI 处理串成自动化流程。',
      '工作流 Agent'
    ],
    [
      'Make',
      'make',
      'https://www.make.com/',
      free,
      '把表单、邮件与模型串起来，自动分发处理结果。',
      '工作流 自动化'
    ],
    [
      'Zapier',
      'zapier',
      'https://zapier.com/',
      free,
      '跨应用同步信息，让助手自动处理重复工作。',
      '工作流 自动化'
    ],
    [
      'LangGraph',
      'langgraph',
      'https://www.langchain.com/langgraph',
      local,
      '用代码设计有状态的智能体，管理分支与人工确认。',
      'LangChain Agent'
    ],
    [
      'CrewAI',
      'crewai',
      'https://www.crewai.com/',
      local,
      '为多个智能体划分职责，编排协作任务。',
      '多智能体 Agent'
    ]
  ]
};

export const prices = [free, paid, local];
export const tools = Object.entries(catalog).flatMap(([category, entries]) =>
  entries.map(([name, icon, url, price, description, keywords, featured = false]) => ({
    name,
    icon,
    url,
    price,
    description,
    keywords,
    featured,
    category
  }))
);
