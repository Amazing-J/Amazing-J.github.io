/**
 * Canonical Homepage Data for Jie Zhu
 * Pure English Swiss Bento homepage (Rauno x Paco x AntFu style).
 * Single source of truth for static pre-render and interactive hydration.
 */
(function (global) {
  'use strict';

  const SITE_DATA = {
    meta: {
      pageTitle: 'Jie Zhu — LLM Post-Training & Agent Self-Evolution',
      description: 'Personal academic homepage of Jie Zhu, LLM Algorithm Expert and AutoLab Product Lead at Qwen DianJin Team, Alibaba Cloud. Research on LLM post-training, Agent Recursive Self-Improvement (RSI), financial reasoning, and empathetic dialogue.',
      canonicalUrl: 'https://amazing-j.github.io/',
      ogImage: 'https://amazing-j.github.io/avatar.png',
      ogImageAlt: 'Portrait of Jie Zhu, LLM Algorithm Expert and AutoLab Product Lead',
      avatar: './assets/avatar-256.jpg',
      avatarSrcset: './assets/avatar-256.jpg 1x, ./assets/avatar-512.jpg 2x',
      avatarPosition: '58% center',
      lastUpdated: 'Last updated: December 2026.',
      scholarNote: '* indicates Jie Zhu served as a corresponding author. Full citation metrics on Google Scholar.'
    },

    identity: {
      name: 'Jie Zhu',
      statusBadge: 'AutoLab V1.0 · Post-Training & Agent RSI',
      role: 'LLM Algorithm Expert & AutoLab Product Lead, Qwen DianJin Team, Alibaba Cloud',
      roleShort: 'LLM Algorithm Expert & AutoLab Lead · Alibaba Cloud',
      email: 'zhujie951121@gmail.com',
      bio: 'I am an LLM Algorithm Expert and Product Lead of AutoLab at the Qwen DianJin Team, Alibaba Cloud, where I lead the Post-Training & Self-Evolution team. I received my M.S. degree from Soochow University in 2021 and am currently pursuing a Ph.D. degree. With over five years of experience in NLP, LLM post-training, and Agent Recursive Self-Improvement (RSI), my work spans domain foundation models (TongyiFinance), evaluation-driven post-training flywheels (DianJin Data Flywheel), reasoning and reward models (DianJin-R1, Fin-PRM), and the 0-to-1 AI-native self-evolution platform AutoLab. I have published extensively at top-tier venues including ICLR, ACL, EMNLP, AAAI, IJCAI, and ICASSP.',
      researchInterests: [
        'LLM Post-Training (SFT / RL / PRM)',
        'Agent Recursive Self-Improvement (RSI)',
        'Controllable Trajectory Synthesis',
        'Financial Reasoning & Compliance',
        'Multi-Turn Empathetic & Task Dialogue',
        'Agentic Benchmarks & Red Teaming'
      ]
    },

    links: [
      {
        id: 'email',
        label: 'Email',
        short: 'Email',
        url: 'mailto:zhujie951121@gmail.com',
        primary: true
      },
      {
        id: 'scholar',
        label: 'Google Scholar',
        short: 'Scholar',
        url: 'https://scholar.google.com.hk/citations?user=i8l6R6AAAAAJ',
        primary: true
      },
      {
        id: 'github',
        label: 'GitHub',
        short: 'GitHub',
        url: 'https://github.com/Amazing-J',
        primary: true
      },
      {
        id: 'x',
        label: 'X (@Amazing_Jie95)',
        short: 'X',
        url: 'https://x.com/Amazing_Jie95',
        primary: true
      },
      {
        id: 'huggingface',
        label: 'Hugging Face',
        short: 'Hugging Face',
        url: 'https://huggingface.co/DianJin',
        primary: true
      },
      {
        id: 'autolab',
        label: 'AutoLab',
        short: 'AutoLab',
        url: 'https://dianjin.fis.aliyuncs.com/autolab/',
        primary: true
      },
      {
        id: 'dianjin-oss',
        label: 'Qwen-DianJin',
        short: 'Qwen-DianJin',
        url: 'https://github.com/aliyun/qwen-dianjin',
        primary: true
      },
      {
        id: 'dianjin-web',
        label: 'Qwen DianJin Official',
        short: 'Qwen DianJin',
        url: 'https://tongyi.aliyun.com/dianjin',
        primary: false
      },
      {
        id: 'cflue',
        label: 'CFLUE',
        short: 'CFLUE',
        url: 'https://github.com/aliyun/cflue',
        primary: false
      },
      {
        id: 'tongyifinance',
        label: 'TongyiFinance',
        short: 'TongyiFinance',
        url: 'https://www.modelscope.cn/models/TongyiFinance/Tongyi-Finance-14B-Chat/summary',
        primary: false
      }
    ],

    architecture: {
      kicker: 'Unified Research & Engineering Pipeline',
      title: 'Evaluation-First Post-Training & Self-Evolving Agents',
      subtitle: 'Full-Stack Benchmarks → Reasoning & Safety Post-Training → Weights × Harness Co-Evolution (RSI)',
      flywheelBanner: 'CLOSED-LOOP FLYWHEEL: Trajectory Rollouts → Failure Attribution → Harness Skill Patch & Adaptive RL Curriculum → Benchmark Regression',
      stages: [
        {
          id: 'stage-01',
          code: 'STAGE 01',
          tone: 'blue',
          title: '1. Full-Stack Evaluation',
          subtitle: 'Define objective rulers across 4 capability layers',
          items: [
            {
              title: 'CFLUE & M³FinMeeting',
              badge: "ACL '24 · ACL '25 Findings",
              desc: 'Foundational Chinese financial NLP & multilingual, multi-sector meeting understanding',
              jumps: [
                { label: 'CFLUE', pubId: 'zhu2024cflue' },
                { label: 'M³FinMeeting', pubId: 'zhu2025m3finmeeting' }
              ]
            },
            {
              title: 'CSC Dialogue Benchmark',
              badge: "AAAI '26",
              desc: 'Evaluating, synthesizing & enhancing multi-turn customer support conversations',
              pubId: 'zhu2026csc'
            },
            {
              title: 'FinMCP-Bench',
              badge: "ICASSP '26",
              desc: 'Agentic tool use under Model Context Protocol across 10 categories & 33 scenarios',
              pubId: 'zhu2026finmcp'
            },
            {
              title: 'REDAgentBench',
              badge: 'arXiv 2026',
              desc: 'Executable red-teaming & faithful risk evaluation for tool-using LLM agents',
              pubId: 'chen2026redagentbench'
            }
          ]
        },
        {
          id: 'stage-02',
          code: 'STAGE 02',
          tone: 'indigo',
          title: '2. Domain Post-Training',
          subtitle: 'Internalize reasoning, rewards & safety into weights',
          items: [
            {
              title: 'DianJin-R1 (7B & 32B)',
              badge: "IEEE SMC '26 · Open Weights",
              desc: 'Multi-agent reasoning synthesis + dual-reward GRPO RL matching multi-agent systems in 1 call',
              pubId: 'zhu2026dianjinr1'
            },
            {
              title: 'Fin-PRM',
              badge: "IJCAI '26",
              desc: 'Trajectory-aware Process Reward Model scoring step correctness & reasoning coherence',
              pubId: 'zhu2026finprm'
            },
            {
              title: 'CARE Cognitive RL',
              badge: "ICASSP '26",
              desc: 'Explicit emotion → cognition → strategy chain optimized via reinforcement learning',
              pubId: 'zhu2026care'
            },
            {
              title: 'FinGuard Safety Model',
              badge: "EMNLP '26 Findings",
              desc: 'Adversarial regulatory synthesis + self-play RL for non-compliance detection',
              pubId: 'dou2026finguard'
            }
          ]
        },
        {
          id: 'stage-03',
          code: 'STAGE 03',
          tone: 'emerald',
          title: '3. Self-Evolving Agents (RSI)',
          subtitle: 'Co-evolve online curriculum, skills & parameters',
          items: [
            {
              title: 'Experience-Adaptive RL',
              badge: "ICLR '27",
              badgeAccent: true,
              desc: 'Learning what to practice next: lifts Qwen3-8B on SAGE 53.87 → 79.24 (+7.23 over uniform RL)',
              pubId: 'wei2027learning'
            },
            {
              title: 'ESC-Skills Evolution',
              badge: 'arXiv 2026',
              desc: 'Automatically discovering & self-evolving reusable structured skills at the agent harness',
              pubId: 'zhu2026escskills'
            },
            {
              title: 'Weights × Harness Dual-Loop',
              badge: 'AutoLab Architecture',
              desc: 'Fine-grained failure attribution routes errors to harness skill patches or SFT/RL weight updates',
              anchor: '#autolab-card'
            },
            {
              title: 'Controllable Trajectory Flywheel',
              badge: '1M+ Personas',
              desc: 'Agent distillation, MCP sandbox rollouts & persona-driven multi-turn user simulation',
              anchor: '#flywheel-card'
            }
          ]
        }
      ]
    },

    platforms: {
      autolab: {
        eyebrow: 'Flagship Product · 0-to-1 Product Lead',
        title: 'AutoLab — AI-Native Model & Agent Self-Evolution (RSI) Platform',
        link: 'https://dianjin.fis.aliyuncs.com/autolab/',
        linkLabel: 'Visit AutoLab',
        lead: 'Initiated 0-to-1 around a DeerFlow-based Algorithm Scientist Agent kernel with a conversational experiment workbench, automated daily regression pipelines, and an OpenAPI service foundation.',
        loopLegend: 'Outer loops: Environment evaluates and feeds signals to both ModelForge (parametric SFT/RL) and AgentForge (non-parametric prompts/skills). Bottom return arrow: AgentForge feeds attributed failure trajectories back into ModelForge RL.',
        engines: {
          env: {
            name: 'Environment Foundation',
            badge: 'Task–Runtime–Eval · MCP Sandbox',
            desc: 'Abstracts domain scenarios into standardized Task–Runtime–Evaluation triples with real & simulated MCP tool sandboxes, multi-turn World State tracking, and dynamic user simulation powered by a million-scale persona library.'
          },
          model: {
            name: 'ModelForge (Parametric RSI)',
            badge: 'SFT / RL · Adaptive Curriculum',
            desc: 'Closes the parametric post-training loop across automated capability evaluation, controllable trajectory synthesis, SFT/RL optimization, and experience-adaptive curriculum generation.'
          },
          agent: {
            name: 'AgentForge (Dual-Engine Co-Evolution)',
            badge: 'Attribution · Skill RSI · 1-Click Rollback',
            desc: 'Performs production trajectory ingestion, fine-grained failure attribution, automated Prompt & structured Skill discovery/rewriting, fixed-set backtesting, and one-click rollback—feeding high-value failures back into ModelForge RL.'
          }
        },
        tags: ['DeerFlow Scientist Agent', 'Conversational Workbench', 'Daily Regression', 'MCP Sandbox', 'OpenAPI', 'Dual-Engine RSI']
      },

      flywheel: {
        eyebrow: 'Core Methodology & Synthesis Engine',
        title: 'DianJin Data Flywheel — Post-Training Methodology & Open Ecosystem',
        link: 'https://github.com/aliyun/qwen-dianjin',
        linkLabel: 'Qwen-DianJin',
        lead: 'Turns evaluation rulers and scarce expert annotations into scalable post-training trajectories, reusable model assets, and sustained production quality.',
        steps: [
          'Eval Defines Scale',
          'Trajectory Synthesis',
          'SFT + RL',
          'Asset Flywheel'
        ],
        synthesisParadigms: [
          {
            name: 'Agent Distillation',
            badge: 'DianJin-R1',
            tone: 'sky',
            desc: 'Distill multi-agent reasoning & compliance traces into single-pass GRPO models.'
          },
          {
            name: 'Workflow Decomposition',
            badge: 'Fin-PRM',
            tone: 'indigo',
            desc: 'Decompose complex domain workflows into verifiable step-level reward signals.'
          },
          {
            name: 'MCP Interaction',
            badge: 'DianJin-TIR',
            tone: 'emerald',
            desc: 'Generate executable multi-tool trajectories inside real & simulated MCP sandboxes.'
          },
          {
            name: 'Million-Persona Self-Play',
            badge: 'UserLLM',
            tone: 'sky',
            desc: 'Scale multi-turn adversarial & empathetic RL via dynamic persona user simulation.'
          }
        ],
        productionMetrics: [
          {
            value: '20% → 95%',
            label: 'Production Inspection Accuracy',
            sub: 'Eval-driven trajectory synthesis + SFT/RL flywheel'
          },
          {
            value: '800K+ / day',
            label: 'Cloud Production Calls',
            sub: 'Deployed across 20+ leading financial institutions'
          }
        ],
        ecosystemPillars: [
          {
            name: 'Open Weights & Benchmarks',
            desc: 'DianJin-R1, Fin-PRM, CFLUE & open artifacts on GitHub and Hugging Face.'
          },
          {
            name: 'TongyiFinance & 20k-hr ASR',
            desc: 'Domain foundation models plus offline/online/2-pass Paraformer financial speech.'
          }
        ],
        tags: ['Trajectory Synthesis', 'GRPO & PRM', 'UserLLM', 'TongyiFinance', '20k-hr Financial ASR', 'Hugging Face']
      }
    },

    news: [
      {
        date: '2026.12',
        tag: 'ICLR 2027',
        html: '<strong>ICLR 2027</strong>: <em>"Learning What to Practice Next: Experience-Adaptive Self-Evolution for Multi-Turn Empathetic Dialogue"</em> accepted to <strong>ICLR 2027</strong> (Corresponding Author).',
        url: 'https://openreview.net/forum?id=ED8cESDEp6'
      },
      {
        date: '2026.09',
        tag: 'EMNLP 2026 Findings',
        html: '<strong>EMNLP 2026</strong>: <em>"FinGuard: Detecting Financial Regulatory Non-Compliance in LLM Interactions"</em> accepted to <strong>Findings of EMNLP 2026</strong> (Corresponding Author).',
        url: 'https://aclanthology.org/2026.findings-emnlp.629/'
      },
      {
        date: '2026.08',
        tag: 'AutoLab V1.0',
        html: '<strong>AutoLab V1.0 &amp; Safety</strong>: Launched <strong>AutoLab V1.0</strong> (AI-native post-training &amp; agent self-evolution platform) and released <strong>REDAgentBench</strong> (<code>arXiv:2608.10669</code>).',
        url: 'https://dianjin.fis.aliyuncs.com/autolab/'
      },
      {
        date: '2026.07',
        tag: 'IEEE SMC 2026',
        html: '<strong>IEEE SMC 2026</strong>: Open-source financial reasoning model <strong>DianJin-R1</strong> (7B &amp; 32B) accepted to <strong>IEEE SMC 2026</strong>.',
        url: 'https://doi.org/10.1109/SMC63593.2026.11788661'
      },
      {
        date: '2026.05',
        tag: 'IJCAI 2026',
        html: '<strong>IJCAI 2026</strong>: Domain-specialized process reward model <strong>Fin-PRM</strong> accepted to <strong>IJCAI 2026</strong> (Main Track).',
        url: 'https://ijcai.org/proceedings/2026/683'
      },
      {
        date: '2026.01',
        tag: 'AAAI & ICASSP',
        html: '<strong>AAAI &amp; ICASSP 2026</strong>: <strong>CSC</strong> accepted to <strong>AAAI 2026</strong>; <strong>FinMCP-Bench</strong>, <strong>CARE</strong>, and <strong>MSTAR</strong> accepted to <strong>IEEE ICASSP 2026</strong>.',
        url: 'https://doi.org/10.1609/aaai.v40i41.40825'
      },
      {
        date: '2025.05',
        tag: 'ACL 2025 Findings',
        html: '<strong>ACL 2025</strong>: Multilingual financial meeting benchmark <strong>M&sup3;FinMeeting</strong> accepted to <strong>Findings of ACL 2025</strong>.',
        url: 'https://aclanthology.org/2025.findings-acl.14/'
      }
    ],

    pubCategories: [
      { id: 'all', label: 'All' },
      { id: 'rsi-agent', label: 'Self-Evolution & Agents' },
      { id: 'fin-llm', label: 'Financial LLMs & Reasoning' },
      { id: 'dialogue-speech', label: 'Dialogue & Speech' },
      { id: 'benchmarks-safety', label: 'Benchmarks & Safety' },
      { id: 'nlp-gen', label: 'NLP & Generation' }
    ],

    publications: [
      {
        id: 'wei2027learning',
        year: 2027,
        badge: 'ICLR 2027',
        tier: 'top',
        categories: ['rsi-agent', 'dialogue-speech'],
        aliases: ['Dual-Loop Self-Evolution', 'Experience-Adaptive Self-Evolution', 'RSI', '2608.10626'],
        title: 'Learning What to Practice Next: Experience-Adaptive Self-Evolution for Multi-Turn Empathetic Dialogue',
        authors: 'Yi Wei, Shuo Jiang, Huaixia Dou, Jie Zhu*, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
        venue: 'In Proc. of ICLR 2027',
        links: [
          { label: 'OpenReview', url: 'https://openreview.net/forum?id=ED8cESDEp6', kind: 'paper' },
          { label: 'arXiv (v1)', url: 'https://arxiv.org/abs/2608.10626', kind: 'arxiv' }
        ],
        bibtex: `@inproceedings{wei2027learning,
  title     = {Learning What to Practice Next: Experience-Adaptive Self-Evolution for Multi-Turn Empathetic Dialogue},
  author    = {Wei, Yi and Jiang, Shuo and Dou, Huaixia and Zhu, Jie and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi},
  booktitle = {Proceedings of the International Conference on Learning Representations (ICLR)},
  year      = {2027},
  url       = {https://openreview.net/forum?id=ED8cESDEp6}
}`
      },
      {
        id: 'zhu2026finprm',
        year: 2026,
        badge: 'IJCAI 2026',
        tier: 'top',
        categories: ['fin-llm'],
        aliases: ['FinPRM', 'Fin-PRM', 'PRM', 'Process Reward Model'],
        title: 'Fin-PRM: A Domain-Specialized Process Reward Model for Financial Reasoning in Large Language Models',
        authors: 'Jie Zhu, Yuanchen Zhou, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
        venue: 'In Proc. of IJCAI 2026 (Main Track), pp. 6136–6144',
        links: [
          { label: 'Paper', url: 'https://ijcai.org/proceedings/2026/683', kind: 'paper' },
          { label: 'Code', url: 'https://github.com/aliyun/qwen-dianjin', kind: 'code' }
        ],
        bibtex: `@inproceedings{zhu2026finprm,
  title     = {{Fin-PRM}: A Domain-Specialized Process Reward Model for Financial Reasoning in Large Language Models},
  author    = {Zhu, Jie and Zhou, Yuanchen and Jiang, Shuo and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi},
  booktitle = {Proceedings of the Thirty-Fifth International Joint Conference on Artificial Intelligence (IJCAI)},
  pages     = {6136--6144},
  year      = {2026},
  doi       = {10.24963/ijcai.2026/683},
  url       = {https://ijcai.org/proceedings/2026/683}
}`
      },
      {
        id: 'zhu2026csc',
        year: 2026,
        badge: 'AAAI 2026',
        tier: 'top',
        categories: ['dialogue-speech', 'benchmarks-safety'],
        aliases: ['CSC', 'CSConv', 'RoleCS', 'Customer Support Conversation', '2508.04423'],
        title: 'Evaluating, Synthesizing, and Enhancing for Customer Support Conversation',
        authors: 'Jie Zhu, Huaixia Dou, Junhui Li, Lifan Guo, Feng Chen, Chi Zhang, and Fang Kong',
        venue: 'In Proc. of AAAI 2026, 40(41), pp. 35185–35194',
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1609/aaai.v40i41.40825', kind: 'paper' },
          { label: 'arXiv', url: 'https://arxiv.org/abs/2508.04423', kind: 'arxiv' }
        ],
        bibtex: `@inproceedings{zhu2026csc,
  title     = {Evaluating, Synthesizing, and Enhancing for Customer Support Conversation},
  author    = {Zhu, Jie and Dou, Huaixia and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi and Kong, Fang},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  volume    = {40},
  number    = {41},
  pages     = {35185--35194},
  year      = {2026},
  doi       = {10.1609/aaai.v40i41.40825},
  url       = {https://doi.org/10.1609/aaai.v40i41.40825}
}`
      },
      {
        id: 'dou2026finguard',
        year: 2026,
        badge: 'EMNLP 2026 Findings',
        tier: 'top',
        categories: ['fin-llm', 'benchmarks-safety'],
        aliases: ['FinGuard', 'FinGuard-Bench', 'Compliance', 'Guardrail'],
        title: 'FinGuard: Detecting Financial Regulatory Non-Compliance in LLM Interactions',
        authors: 'Huaixia Dou, Jie Zhu*, Minghao Wu, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
        venue: 'Findings of EMNLP 2026, pp. 13213–13232',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/2026.findings-emnlp.629/', kind: 'paper' }
        ],
        bibtex: `@inproceedings{dou2026finguard,
  title     = {{FinGuard}: Detecting Financial Regulatory Non-Compliance in {LLM} Interactions},
  author    = {Dou, Huaixia and Zhu, Jie and Wu, Minghao and Jiang, Shuo and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi},
  booktitle = {Findings of the Association for Computational Linguistics: EMNLP 2026},
  pages     = {13213--13232},
  year      = {2026},
  url       = {https://aclanthology.org/2026.findings-emnlp.629/}
}`
      },
      {
        id: 'zhu2026finmcp',
        year: 2026,
        badge: 'ICASSP 2026',
        tier: 'conf',
        categories: ['rsi-agent', 'benchmarks-safety', 'fin-llm'],
        aliases: ['FinMCP', 'FinMCP-Bench', 'MCP', 'Model Context Protocol'],
        title: 'FinMCP-Bench: Benchmarking LLM Agents for Real-World Financial Tool Use Under the Model Context Protocol',
        authors: 'Jie Zhu, Yimin Tian, Boyang Li, Kehao Wu, Zhongzhi Liang, Junhui Li, Xianyin Zhang, Lifan Guo, Feng Chen, Yong Liu, and Chi Zhang',
        venue: 'In Proc. of IEEE ICASSP 2026, pp. 19782–19786',
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1109/ICASSP55912.2026.11460653', kind: 'paper' }
        ],
        bibtex: `@inproceedings{zhu2026finmcp,
  title     = {{FinMCP-Bench}: Benchmarking {LLM} Agents for Real-World Financial Tool Use Under the {Model Context Protocol}},
  author    = {Zhu, Jie and Tian, Yimin and Li, Boyang and Wu, Kehao and Liang, Zhongzhi and Li, Junhui and Zhang, Xianyin and Guo, Lifan and Chen, Feng and Liu, Yong and Zhang, Chi},
  booktitle = {Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  pages     = {19782--19786},
  year      = {2026},
  doi       = {10.1109/ICASSP55912.2026.11460653}
}`
      },
      {
        id: 'zhu2026care',
        year: 2026,
        badge: 'ICASSP 2026',
        tier: 'conf',
        categories: ['dialogue-speech'],
        aliases: ['CARE', 'Emotional Support Conversation', 'ESC'],
        title: 'CARE: Cognitive-Reasoning Augmented Reinforcement for Emotional Support Conversation',
        authors: 'Jie Zhu, Yuanchen Zhou, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, Chi Zhang, and Fang Kong',
        venue: 'In Proc. of IEEE ICASSP 2026, pp. 17547–17551',
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1109/ICASSP55912.2026.11462476', kind: 'paper' }
        ],
        bibtex: `@inproceedings{zhu2026care,
  title     = {{CARE}: Cognitive-Reasoning Augmented Reinforcement for Emotional Support Conversation},
  author    = {Zhu, Jie and Zhou, Yuanchen and Jiang, Shuo and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi and Kong, Fang},
  booktitle = {Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  pages     = {17547--17551},
  year      = {2026},
  doi       = {10.1109/ICASSP55912.2026.11462476},
  url       = {https://doi.org/10.1109/ICASSP55912.2026.11462476}
}`
      },
      {
        id: 'bai2026mstar',
        year: 2026,
        badge: 'ICASSP 2026',
        tier: 'conf',
        categories: ['rsi-agent'],
        aliases: ['MSTAR', 'Multi-Source Reward', 'Spatio-Temporal'],
        title: 'MSTAR: Cross-Modal Fusion via Multi-Source Reward Mechanism for Spatio-Temporal Aware Reasoning',
        authors: 'Binyi Bai, Shurong Zhang, Jie Zhu, Peiyan Zhong, Yongfei Zhang, and Junbo Wang',
        venue: 'In Proc. of IEEE ICASSP 2026, pp. 3851–3855',
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1109/ICASSP55912.2026.11464489', kind: 'paper' }
        ],
        bibtex: `@inproceedings{bai2026mstar,
  title     = {{MSTAR}: Cross-Modal Fusion via Multi-Source Reward Mechanism for Spatio-Temporal Aware Reasoning},
  author    = {Bai, Binyi and Zhang, Shurong and Zhu, Jie and Zhong, Peiyan and Zhang, Yongfei and Wang, Junbo},
  booktitle = {Proceedings of the IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  pages     = {3851--3855},
  year      = {2026},
  doi       = {10.1109/ICASSP55912.2026.11464489}
}`
      },
      {
        id: 'zhu2026dianjinr1',
        year: 2026,
        badge: 'SMC 2026',
        tier: 'conf',
        categories: ['fin-llm'],
        aliases: ['DianJin-R1', 'DianJinR1', 'Qwen-DianJin', 'GRPO', '2504.15716'],
        title: 'DianJin-R1: Evaluating and Enhancing Financial Reasoning in Large Language Models',
        authors: 'Jie Zhu, Qian Chen, Huaixia Dou, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
        venue: 'In Proc. of IEEE SMC 2026, pp. 2418–2423',
        links: [
          { label: 'Paper', url: 'https://doi.org/10.1109/SMC63593.2026.11788661', kind: 'paper' },
          { label: 'arXiv', url: 'https://arxiv.org/abs/2504.15716', kind: 'arxiv' },
          { label: 'Code', url: 'https://github.com/aliyun/qwen-dianjin', kind: 'code' }
        ],
        bibtex: `@inproceedings{zhu2026dianjinr1,
  title     = {{DianJin-R1}: Evaluating and Enhancing Financial Reasoning in Large Language Models},
  author    = {Zhu, Jie and Chen, Qian and Dou, Huaixia and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi},
  booktitle = {Proceedings of the IEEE International Conference on Systems, Man, and Cybernetics (SMC)},
  pages     = {2418--2423},
  year      = {2026},
  doi       = {10.1109/SMC63593.2026.11788661},
  url       = {https://doi.org/10.1109/SMC63593.2026.11788661}
}`
      },
      {
        id: 'zhu2026cera',
        year: 2026,
        badge: 'Preprint',
        tier: 'preprint',
        categories: ['rsi-agent', 'dialogue-speech'],
        aliases: ['CERA', 'Co-Evolving Role Agents', 'Multi-Turn RL'],
        title: 'CERA: Co-Evolving Role Agents through Multi-Turn RL for Empathetic Dialogue',
        authors: 'Jie Zhu, Shuo Jiang, Yi Wei, Huaixia Dou, Junhui Li, Lifan Guo, Feng Chen, Chi Zhang, and Fang Kong',
        venue: 'Under Review, 2026',
        links: [],
        bibtex: `@unpublished{zhu2026cera,
  title  = {{CERA}: Co-Evolving Role Agents through Multi-Turn {RL} for Empathetic Dialogue},
  author = {Zhu, Jie and Jiang, Shuo and Wei, Yi and Dou, Huaixia and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi and Kong, Fang},
  note   = {Manuscript under review},
  year   = {2026}
}`
      },
      {
        id: 'chen2026redagentbench',
        year: 2026,
        badge: 'arXiv',
        tier: 'preprint',
        categories: ['rsi-agent', 'benchmarks-safety'],
        aliases: ['REDAgentBench', 'Red Teaming', '2608.10669'],
        title: 'REDAgentBench: Executable Red Teaming and Faithful Measurement of LLM Agent Systems',
        authors: 'Zixing Chen, Xingyuan Liu, Jie Zhu, Huaixia Dou, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
        venue: 'arXiv:2608.10669, 2026',
        links: [
          { label: 'arXiv', url: 'https://arxiv.org/abs/2608.10669', kind: 'arxiv' }
        ],
        bibtex: `@article{chen2026redagentbench,
  title   = {{REDAgentBench}: Executable Red Teaming and Faithful Measurement of {LLM} Agent Systems},
  author  = {Chen, Zixing and Liu, Xingyuan and Zhu, Jie and Dou, Huaixia and Jiang, Shuo and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi},
  journal = {arXiv preprint arXiv:2608.10669},
  year    = {2026},
  url     = {https://arxiv.org/abs/2608.10669}
}`
      },
      {
        id: 'zhu2026escskills',
        year: 2026,
        badge: 'arXiv',
        tier: 'preprint',
        categories: ['rsi-agent', 'dialogue-speech'],
        aliases: ['ESC-Skills', 'Self-Evolving Skills', '2605.27908'],
        title: 'ESC-Skills: Discovering and Self-Evolving Skills for Emotional Support Conversations',
        authors: 'Jie Zhu, Huaixia Dou, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, Chi Zhang, and Fang Kong',
        venue: 'arXiv:2605.27908, 2026',
        links: [
          { label: 'arXiv', url: 'https://arxiv.org/abs/2605.27908', kind: 'arxiv' }
        ],
        bibtex: `@article{zhu2026escskills,
  title   = {{ESC-Skills}: Discovering and Self-Evolving Skills for Emotional Support Conversations},
  author  = {Zhu, Jie and Dou, Huaixia and Jiang, Shuo and Li, Junhui and Guo, Lifan and Chen, Feng and Zhang, Chi and Kong, Fang},
  journal = {arXiv preprint arXiv:2605.27908},
  year    = {2026},
  url     = {https://arxiv.org/abs/2605.27908}
}`
      },
      {
        id: 'zhu2026multistrategy',
        year: 2026,
        badge: 'arXiv',
        tier: 'preprint',
        categories: ['dialogue-speech'],
        aliases: ['Multi-Strategy', 'Emotional Support Conversations', '2604.17972'],
        title: 'Modeling Multiple Support Strategies within a Single Turn for Emotional Support Conversations',
        authors: 'Jie Zhu, Huaixia Dou, Junhui Li, Lifan Guo, Feng Chen, Jinsong Su, Chi Zhang, and Fang Kong',
        venue: 'arXiv:2604.17972, 2026',
        links: [
          { label: 'arXiv', url: 'https://arxiv.org/abs/2604.17972', kind: 'arxiv' }
        ],
        bibtex: `@article{zhu2026multistrategy,
  title   = {Modeling Multiple Support Strategies within a Single Turn for Emotional Support Conversations},
  author  = {Zhu, Jie and Dou, Huaixia and Li, Junhui and Guo, Lifan and Chen, Feng and Su, Jinsong and Zhang, Chi and Kong, Fang},
  journal = {arXiv preprint arXiv:2604.17972},
  year    = {2026},
  url     = {https://arxiv.org/abs/2604.17972}
}`
      },
      {
        id: 'zhu2025m3finmeeting',
        year: 2025,
        badge: 'ACL 2025 Findings',
        tier: 'top',
        categories: ['fin-llm', 'benchmarks-safety'],
        aliases: ['M3FinMeeting', 'M³FinMeeting', 'FinMeeting', 'Financial Meeting'],
        title: 'M³FinMeeting: A Multilingual, Multi-Sector, and Multi-Task Financial Meeting Understanding Evaluation Dataset',
        authors: 'Jie Zhu, Junhui Li, Yalong Wen, Xiandong Li, Lifan Guo, and Feng Chen',
        venue: 'Findings of ACL 2025, pp. 244–266',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/2025.findings-acl.14/', kind: 'paper' }
        ],
        bibtex: `@inproceedings{zhu2025m3finmeeting,
  title     = {{M$^{3}$FinMeeting}: A Multilingual, Multi-Sector, and Multi-Task Financial Meeting Understanding Evaluation Dataset},
  author    = {Zhu, Jie and Li, Junhui and Wen, Yalong and Li, Xiandong and Guo, Lifan and Chen, Feng},
  booktitle = {Findings of the Association for Computational Linguistics: ACL 2025},
  pages     = {244--266},
  year      = {2025},
  url       = {https://aclanthology.org/2025.findings-acl.14/}
}`
      },
      {
        id: 'dou2025speech',
        year: 2025,
        badge: 'arXiv',
        tier: 'preprint',
        categories: ['dialogue-speech', 'nlp-gen'],
        aliases: ['Speech Translation Refinement', 'ASR', '2501.15090', 'Xinglin Lyu'],
        title: 'Speech Translation Refinement using Large Language Models',
        authors: 'Huaixia Dou, Xinyu Tian, Xinglin Lyu, Jie Zhu, Junhui Li, and Lifan Guo',
        venue: 'arXiv:2501.15090, 2025',
        links: [
          { label: 'arXiv', url: 'https://arxiv.org/abs/2501.15090', kind: 'arxiv' }
        ],
        bibtex: `@article{dou2025speech,
  title   = {Speech Translation Refinement using Large Language Models},
  author  = {Dou, Huaixia and Tian, Xinyu and Lyu, Xinglin and Zhu, Jie and Li, Junhui and Guo, Lifan},
  journal = {arXiv preprint arXiv:2501.15090},
  year    = {2025},
  url     = {https://arxiv.org/abs/2501.15090}
}`
      },
      {
        id: 'zhu2024cflue',
        year: 2024,
        badge: 'ACL 2024 Findings',
        tier: 'top',
        categories: ['fin-llm', 'benchmarks-safety'],
        aliases: ['CFLUE', 'Chinese Financial Language Understanding'],
        title: 'Benchmarking Large Language Models on CFLUE - A Chinese Financial Language Understanding Evaluation Dataset',
        authors: 'Jie Zhu, Junhui Li, Yalong Wen, and Lifan Guo',
        venue: 'Findings of ACL 2024, pp. 5673–5693',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/2024.findings-acl.337/', kind: 'paper' },
          { label: 'Code', url: 'https://github.com/aliyun/cflue', kind: 'code' }
        ],
        bibtex: `@inproceedings{zhu2024cflue,
  title     = {Benchmarking Large Language Models on {CFLUE} - A {Chinese} Financial Language Understanding Evaluation Dataset},
  author    = {Zhu, Jie and Li, Junhui and Wen, Yalong and Guo, Lifan},
  booktitle = {Findings of the Association for Computational Linguistics: ACL 2024},
  pages     = {5673--5693},
  year      = {2024},
  url       = {https://aclanthology.org/2024.findings-acl.337/}
}`
      },
      {
        id: 'zhu2023uie',
        year: 2023,
        badge: 'JCIP 2023',
        tier: 'conf',
        categories: ['nlp-gen'],
        aliases: ['UIE', 'Interpretable Sentiment Analysis'],
        title: 'Interpretable Sentiment Analysis Based on UIE',
        authors: 'Jie Zhu, Suwen Liu, Junhui Li, Lifan Guo, Haifeng Zeng, and Feng Chen',
        venue: 'Journal of Chinese Information Processing, 2023, 37(11): 151–157',
        links: [],
        bibtex: `@article{zhu2023uie,
  title   = {Interpretable Sentiment Analysis Based on {UIE}},
  author  = {Zhu, Jie and Liu, Suwen and Li, Junhui and Guo, Lifan and Zeng, Haifeng and Chen, Feng},
  journal = {Journal of Chinese Information Processing},
  volume  = {37},
  number  = {11},
  pages   = {151--157},
  year    = {2023}
}`
      },
      {
        id: 'zhu2020ccl',
        year: 2020,
        badge: 'CCL 2020',
        tier: 'conf',
        categories: ['nlp-gen'],
        aliases: ['AMR', 'AMR-to-Text', 'Target Syntax'],
        title: 'AMR-to-Text Generation with Target Syntax',
        authors: 'Jie Zhu and Junhui Li',
        venue: 'In Proc. of CCL 2020, pp. 162–171',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/2020.ccl-1.16/', kind: 'paper' }
        ],
        bibtex: `@inproceedings{zhu2020ccl,
  title     = {{AMR-to-Text} Generation with Target Syntax},
  author    = {Zhu, Jie and Li, Junhui},
  booktitle = {Proceedings of the 19th Chinese National Conference on Computational Linguistics (CCL)},
  pages     = {162--171},
  year      = {2020},
  url       = {https://aclanthology.org/2020.ccl-1.16/}
}`
      },
      {
        id: 'zhu2020jcip',
        year: 2020,
        badge: 'JCIP 2020',
        tier: 'conf',
        categories: ['nlp-gen'],
        aliases: ['AMR', 'AMR-to-Text', 'Transformer'],
        title: 'AMR-to-Text Generation Based on Transformer',
        authors: 'Jie Zhu and Junhui Li',
        venue: 'Journal of Chinese Information Processing, 2020, 34(10): 10–18',
        links: [],
        bibtex: `@article{zhu2020jcip,
  title   = {{AMR-to-Text} Generation Based on {Transformer}},
  author  = {Zhu, Jie and Li, Junhui},
  journal = {Journal of Chinese Information Processing},
  volume  = {34},
  number  = {10},
  pages   = {10--18},
  year    = {2020}
}`
      },
      {
        id: 'zhu2019amr',
        year: 2019,
        badge: 'EMNLP-IJCNLP 2019',
        tier: 'top',
        categories: ['nlp-gen'],
        aliases: ['AMR', 'AMR-to-Text', 'Graph Structure', 'Transformer', 'EMNLP 2019'],
        title: 'Modeling Graph Structure in Transformer for Better AMR-to-Text Generation',
        authors: 'Jie Zhu, Junhui Li, Muhua Zhu, Longhua Qian, Min Zhang, and Guodong Zhou',
        venue: 'In Proc. of EMNLP-IJCNLP 2019, pp. 5459–5468',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/D19-1548/', kind: 'paper' },
          { label: 'Code', url: 'https://github.com/Amazing-J/structural-transformer', kind: 'code' }
        ],
        bibtex: `@inproceedings{zhu2019amr,
  title     = {Modeling Graph Structure in {Transformer} for Better {AMR-to-Text} Generation},
  author    = {Zhu, Jie and Li, Junhui and Zhu, Muhua and Qian, Longhua and Zhang, Min and Zhou, Guodong},
  booktitle = {Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP)},
  pages     = {5459--5468},
  year      = {2019},
  url       = {https://aclanthology.org/D19-1548/}
}`
      }
    ],

    experience: [
      {
        org: 'Alibaba Cloud · Qwen DianJin Team',
        period: 'Jul. 2021 – Present',
        role: 'LLM Algorithm Expert · AutoLab Product Lead · Post-Training & Self-Evolution Team Lead',
        bullets: [
          'Lead a 6–7 person algorithm and engineering team driving LLM post-training, reasoning/reward models, and Agent Recursive Self-Improvement (RSI).',
          'Architected AutoLab (0-to-1 AI-native self-evolution platform), DianJin Data Flywheel, the DianJin-R1 / Fin-PRM / FinGuard model matrix, and a 6-benchmark financial evaluation suite.',
          'Delivered large-scale AI transformation and commercial validation across 20+ leading financial institutions.'
        ]
      },
      {
        org: 'NetEase Fuxi AI Lab',
        period: 'Jun. 2020 – Sep. 2020',
        role: 'NLP Research Intern',
        bullets: [
          'Worked on large-scale GPT-2 dialogue pre-training and knowledge-graph enhanced controllable multi-turn generation.'
        ]
      },
      {
        org: 'Alibaba DAMO Academy',
        period: 'Nov. 2019 – Mar. 2020',
        role: 'NLP Algorithm Intern',
        bullets: [
          'Designed code-switch data augmentation and Transformer pointer-copy terminology intervention (+3.6 BLEU deployed across 20+ languages), plus Transformer word alignment.'
        ]
      }
    ],

    honors: [
      {
        year: '2023',
        badge: '1st Place',
        title: '1st Place (Automatic Evaluation), Factuality-Consistent Generation Track — NLGIW 2023'
      },
      {
        year: '2022',
        badge: '1st Place',
        title: '1st Place, Interpretable Sentiment Analysis Track — LIC 2022 (Baidu / CCF)'
      },
      {
        year: '2020',
        badge: '2nd Place',
        title: '2nd Place, Knowledge-Driven Multi-Turn Dialogue Track — SMP 2020'
      },
      {
        year: 'Credential',
        badge: 'Associate Senior',
        title: 'Senior Information System Project Manager (Associate Senior Professional Title)'
      }
    ]
  };

  SITE_DATA.formatAuthorsHtml = function (authorsStr, highlightClass) {
    const cls = highlightClass || 'author-self';
    const escaped = String(authorsStr)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(/Jie Zhu(\*)?/g, function (match, corrMark) {
      return '<strong class="' + cls + '">Jie Zhu' + (corrMark ? '<sup>*</sup>' : '') + '</strong>';
    });
  };

  /**
   * Honest clipboard copy: resolves ONLY on confirmed write or execCommand('copy') === true;
   * rejects otherwise so callers never falsely claim success.
   * Optional shouldContinue() guard prevents stale async fallbacks from touching the DOM.
   */
  SITE_DATA.copyText = function (text, shouldContinue) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () {
        if (typeof shouldContinue === 'function' && !shouldContinue()) {
          return Promise.reject(new Error('Stale copy request'));
        }
        return true;
      }).catch(function () {
        if (typeof shouldContinue === 'function' && !shouldContinue()) {
          return Promise.reject(new Error('Stale copy request'));
        }
        return fallbackCopyPromise(text, shouldContinue);
      });
    }
    if (typeof shouldContinue === 'function' && !shouldContinue()) {
      return Promise.reject(new Error('Stale copy request'));
    }
    return fallbackCopyPromise(text, shouldContinue);
  };

  function fallbackCopyPromise(text, shouldContinue) {
    return new Promise(function (resolve, reject) {
      if (typeof shouldContinue === 'function' && !shouldContinue()) {
        reject(new Error('Stale copy request'));
        return;
      }
      const prevFocused = document.activeElement;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      ta.style.pointerEvents = 'none';
      const mountParent = document.querySelector('dialog[open]') || document.body;
      mountParent.appendChild(ta);
      ta.focus({ preventScroll: true });
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy') === true;
      } catch (_) {
        ok = false;
      }
      mountParent.removeChild(ta);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        try { prevFocused.focus({ preventScroll: true }); } catch (_) {}
      }
      if (ok) resolve(true);
      else reject(new Error('Clipboard copy failed'));
    });
  }

  global.SITE_DATA = SITE_DATA;
})(window);
