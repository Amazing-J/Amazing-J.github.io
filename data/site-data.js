/**
 * Canonical Homepage Data for Jie Zhu
 * Minimalist academic typography homepage.
 * Single source of truth for static pre-render and interactive hydration.
 */
(function (global) {
  'use strict';

  const SITE_DATA = {
    meta: {
      pageTitle: 'Jie Zhu — LLM Post-Training & Self-Evolving Agents',
      description: 'Jie Zhu leads research and engineering on LLM post-training and self-evolving agents at Alibaba Cloud, focusing on financial reasoning, strategic dialogue, and agent evaluation and safety.',
      canonicalUrl: 'https://amazing-j.github.io/',
      ogImage: 'https://amazing-j.github.io/avatar.png',
      ogImageAlt: 'Portrait of Jie Zhu',
      avatar: './assets/avatar-256.jpg',
      avatarSrcset: './assets/avatar-256.jpg 1x, ./assets/avatar-512.jpg 2x',
      avatarPosition: '58% center',
      lastUpdated: 'Jie Zhu · Last updated December 2026',
      scholarUrl: 'https://scholar.google.com.hk/citations?user=i8l6R6AAAAAJ'
    },

    identity: {
      name: 'Jie Zhu',
      role: 'LLM Algorithm Expert, Qwen DianJin Team, Alibaba Cloud',
      email: 'zhujie951121@gmail.com',
      bioParagraphs: [
        'I lead research and engineering on LLM post-training and self-evolving agents within Alibaba Cloud\'s Qwen DianJin Team. I received my M.S. degree from Soochow University in 2021 and am currently pursuing a Ph.D. degree.',
        'I study how large language models develop reliable domain reasoning and how language agents learn continually from interaction experience—spanning rigorous evaluation benchmarks, supervised fine-tuning and reinforcement learning, process reward modeling, and agent self-evolution. My work has appeared at venues including ICLR, ACL, EMNLP, AAAI, IJCAI, and ICASSP.'
      ]
    },

    links: [
      {
        id: 'email',
        label: 'Email',
        url: 'mailto:zhujie951121@gmail.com'
      },
      {
        id: 'scholar',
        label: 'Google Scholar',
        url: 'https://scholar.google.com.hk/citations?user=i8l6R6AAAAAJ'
      },
      {
        id: 'x',
        label: 'X (@Amazing_Jie95)',
        url: 'https://x.com/Amazing_Jie95'
      },
      {
        id: 'dianjin-oss',
        label: 'Qwen-DianJin',
        url: 'https://github.com/aliyun/qwen-dianjin'
      }
    ],

    /**
     * Chronological News & Milestones (newest first).
     * Latest `newsConfig.defaultVisible` items are shown by default; older entries expand on demand.
     *
     * `parts` elements:
     *   - string: escaped plain text
     *   - { label, pubId }: internal link to #pub-<pubId> (triggers venue laser highlight + popstate restore)
     *   - { label, patentId }: internal link to #patent-<patentId> (triggers target highlight + popstate restore)
     *   - { label, url }: external link with subtle ↗ micro-arrow
     *
     * Example career/role entry:
     *   {
     *     id: 'news-2027-role',
     *     date: 'Jan 2027',
     *     category: 'career',
     *     parts: ['Joined Example Lab as Research Scientist.']
     *   }
     */
    newsConfig: {
      defaultVisible: 5
    },

    news: [
      {
        id: 'news-iclr2027',
        date: 'Dec 2026',
        category: 'paper',
        pubId: 'wei2027learning',
        parts: [
          { label: 'Learning What to Practice Next', pubId: 'wei2027learning' },
          ' accepted at ICLR 2027.'
        ]
      },
      {
        id: 'news-patent-2026-11',
        date: 'Nov 2026',
        category: 'patent',
        patentId: 'cn122693053b',
        parts: [
          'Granted a Chinese invention patent on safety protection for financial language models (',
          { label: 'CN122693053B', patentId: 'cn122693053b' },
          ').'
        ]
      },
      {
        id: 'news-emnlp2026',
        date: 'Aug 2026',
        category: 'paper',
        pubId: 'dou2026finguard',
        parts: [
          { label: 'FinGuard', pubId: 'dou2026finguard' },
          ' accepted at EMNLP 2026.'
        ]
      },
      {
        id: 'news-autolab',
        date: 'Jul 2026',
        category: 'release',
        url: 'https://dianjin.fis.aliyuncs.com/autolab/',
        parts: [
          'Released ',
          { label: 'AutoLab', url: 'https://dianjin.fis.aliyuncs.com/autolab/' },
          ', an agent-first platform for post-training and agent self-evolution.'
        ]
      },
      {
        id: 'news-ijcai2026',
        date: 'Apr 2026',
        category: 'paper',
        pubId: 'zhu2026finprm',
        parts: [
          { label: 'Fin-PRM', pubId: 'zhu2026finprm' },
          ' accepted to the IJCAI 2026 Main Track.'
        ]
      },
      {
        id: 'news-icassp2026',
        date: 'Jan 2026',
        category: 'paper',
        pubId: 'zhu2026finmcp',
        parts: [
          'Two papers, ',
          { label: 'FinMCP-Bench', pubId: 'zhu2026finmcp' },
          ' and ',
          { label: 'CARE', pubId: 'zhu2026care' },
          ', accepted at IEEE ICASSP 2026.'
        ]
      },
      {
        id: 'news-patent-2026-01',
        date: 'Jan 2026',
        category: 'patent',
        patentId: 'cn116932747b',
        parts: [
          'Granted a Chinese invention patent on classification model training and text classification (',
          { label: 'CN116932747B', patentId: 'cn116932747b' },
          ').'
        ]
      },
      {
        id: 'news-aaai2026',
        date: 'Nov 2025',
        category: 'paper',
        pubId: 'zhu2026csc',
        parts: [
          { label: 'CSC', pubId: 'zhu2026csc' },
          ' (Evaluating, Synthesizing, and Enhancing for Customer Support Conversation) accepted at AAAI 2026.'
        ]
      },
      {
        id: 'news-acl2025',
        date: 'May 2025',
        category: 'paper',
        pubId: 'zhu2025m3finmeeting',
        parts: [
          { label: 'M³FinMeeting', pubId: 'zhu2025m3finmeeting' },
          ' accepted at ACL 2025.'
        ]
      },
      {
        id: 'news-dianjin-r1',
        date: 'Apr 2025',
        category: 'release',
        pubId: 'zhu2026dianjinr1',
        url: 'https://github.com/aliyun/qwen-dianjin',
        parts: [
          'Open-sourced ',
          { label: 'DianJin-R1', pubId: 'zhu2026dianjinr1' },
          ' financial reasoning models & datasets via ',
          { label: 'Qwen-DianJin', url: 'https://github.com/aliyun/qwen-dianjin' },
          '.'
        ]
      }
    ],

    research: {
      overview: 'My recent research focuses on three interconnected stages of building reliable language models and agents: measuring capability gaps with realistic benchmarks, improving reasoning and safety through post-training, and enabling agents to evolve from interaction feedback.',
      themes: [
        {
          id: 'evaluation',
          title: 'Evaluation & Benchmarking',
          summary: 'I develop benchmarks to evaluate Chinese financial language understanding, multilingual financial meeting comprehension, and strategy-guided customer support dialogue, alongside agentic tool use under the Model Context Protocol (MCP) and executable red-teaming for agent safety.',
          refs: [
            { label: 'CFLUE', pubId: 'zhu2024cflue' },
            { label: 'M³FinMeeting', pubId: 'zhu2025m3finmeeting' },
            { label: 'CSC', pubId: 'zhu2026csc' },
            { label: 'FinMCP-Bench', pubId: 'zhu2026finmcp' },
            { label: 'REDAgentBench', pubId: 'chen2026redagentbench' }
          ]
        },
        {
          id: 'post-training',
          title: 'Reasoning & Post-Training',
          summary: 'I study supervised fine-tuning, trajectory synthesis, and reinforcement learning (such as GRPO and multi-turn self-play) for financial reasoning and empathetic support dialogue. My work includes process reward models that score both step-level accuracy and trajectory coherence, as well as guardrail models for detecting financial regulatory non-compliance.',
          refs: [
            { label: 'DianJin-R1', pubId: 'zhu2026dianjinr1' },
            { label: 'Fin-PRM', pubId: 'zhu2026finprm' },
            { label: 'CARE', pubId: 'zhu2026care' },
            { label: 'FinGuard', pubId: 'dou2026finguard' },
            { label: 'Qwen-DianJin', url: 'https://github.com/aliyun/qwen-dianjin' }
          ]
        },
        {
          id: 'self-evolving',
          title: 'Self-Evolving Agents',
          summary: 'I investigate how agents improve from simulated and real-world interactions—adapting online RL practice curricula to competence boundaries, discovering and refining reusable agent skills from failure trajectories, and co-evolving multi-role dialogue agents via multi-turn reinforcement learning.',
          refs: [
            { label: 'Experience-Adaptive RL', pubId: 'wei2027learning' },
            { label: 'ESC-Skills', pubId: 'zhu2026escskills' },
            { label: 'CERA', pubId: 'zhu2026cera' },
            { label: 'AutoLab', url: 'https://dianjin.fis.aliyuncs.com/autolab/' }
          ]
        }
      ]
    },

    pubCategories: [
      { id: 'all', label: 'All' },
      { id: 'rsi-agent', label: 'Agents & Self-Evolution' },
      { id: 'reasoning-pt', label: 'Reasoning & Post-Training' },
      { id: 'dialogue-speech', label: 'Dialogue & Speech' },
      { id: 'eval-safety', label: 'Evaluation & Safety' },
      { id: 'foundational-nlp', label: 'Foundational NLP' }
    ],

    publications: [
      {
        id: 'wei2027learning',
        year: 2027,
        badge: 'ICLR 2027',
        venueType: 'iclr',
        tier: 'top',
        categories: ['rsi-agent', 'reasoning-pt', 'dialogue-speech'],
        aliases: ['Dual-Loop Self-Evolution', 'Experience-Adaptive Self-Evolution', 'RSI', '2608.10626'],
        title: 'Learning What to Practice Next: Experience-Adaptive Self-Evolution for Multi-Turn Empathetic Dialogue',
        authors: 'Yi Wei, Shuo Jiang, Huaixia Dou, Jie Zhu†, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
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
        venueType: 'ijcai',
        tier: 'top',
        categories: ['reasoning-pt'],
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
        venueType: 'aaai',
        tier: 'top',
        categories: ['dialogue-speech', 'eval-safety'],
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
        badge: 'EMNLP 2026',
        venueType: 'emnlp',
        tier: 'top',
        categories: ['reasoning-pt', 'eval-safety'],
        aliases: ['FinGuard', 'FinGuard-Bench', 'Compliance', 'Guardrail'],
        title: 'FinGuard: Detecting Financial Regulatory Non-Compliance in LLM Interactions',
        authors: 'Huaixia Dou, Jie Zhu†, Minghao Wu, Shuo Jiang, Junhui Li, Lifan Guo, Feng Chen, and Chi Zhang',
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
        venueType: 'icassp',
        tier: 'conf',
        categories: ['rsi-agent', 'eval-safety'],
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
        venueType: 'icassp',
        tier: 'conf',
        categories: ['reasoning-pt', 'dialogue-speech'],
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
        venueType: 'icassp',
        tier: 'conf',
        categories: ['reasoning-pt'],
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
        venueType: 'smc',
        tier: 'conf',
        categories: ['reasoning-pt'],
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
        venueType: 'preprint',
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
        venueType: 'arxiv',
        tier: 'preprint',
        categories: ['rsi-agent', 'eval-safety'],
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
        venueType: 'arxiv',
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
        venueType: 'arxiv',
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
        badge: 'ACL 2025',
        venueType: 'acl',
        tier: 'top',
        categories: ['eval-safety'],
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
        venueType: 'arxiv',
        tier: 'preprint',
        categories: ['dialogue-speech', 'foundational-nlp'],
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
        badge: 'ACL 2024',
        venueType: 'acl',
        tier: 'top',
        categories: ['eval-safety'],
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
        venueType: 'journal',
        tier: 'conf',
        categories: ['foundational-nlp'],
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
        venueType: 'ccl',
        tier: 'conf',
        categories: ['foundational-nlp'],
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
        venueType: 'journal',
        tier: 'conf',
        categories: ['foundational-nlp'],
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
        badge: 'EMNLP 2019',
        venueType: 'emnlp',
        tier: 'top',
        categories: ['foundational-nlp'],
        aliases: ['AMR', 'AMR-to-Text', 'Graph Structure', 'Transformer', 'EMNLP 2019'],
        title: 'Modeling Graph Structure in Transformer for Better AMR-to-Text Generation',
        authors: 'Jie Zhu, Junhui Li, Muhua Zhu, Longhua Qian, Min Zhang, and Guodong Zhou',
        venue: 'In Proc. of EMNLP 2019, pp. 5459–5468',
        links: [
          { label: 'Paper', url: 'https://aclanthology.org/D19-1548/', kind: 'paper' },
          { label: 'Code', url: 'https://github.com/Amazing-J/structural-transformer', kind: 'code' }
        ],
        bibtex: `@inproceedings{zhu2019amr,
  title     = {Modeling Graph Structure in {Transformer} for Better {AMR-to-Text} Generation},
  author    = {Zhu, Jie and Li, Junhui and Zhu, Muhua and Qian, Longhua and Zhang, Min and Zhou, Guodong},
  booktitle = {Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  pages     = {5459--5468},
  year      = {2019},
  url       = {https://aclanthology.org/D19-1548/}
}`
      }
    ],

    experience: [
      {
        period: '2021 – Present',
        org: 'Alibaba Cloud · Qwen DianJin Team',
        role: 'LLM Algorithm Expert',
        url: 'https://tongyi.aliyun.com/dianjin',
        logo: 'assets/logos/alibaba-cloud.svg',
        logoAlt: 'Alibaba Cloud',
        logoFit: 'default',
        summary: 'I lead research on domain-specific LLM post-training and self-evolving agents, and oversee platform engineering for training and evaluating reasoning models, reward models, and language agents.'
      },
      {
        period: '2020',
        org: 'NetEase Fuxi AI Lab',
        role: 'NLP Research Intern',
        url: 'https://fuxi.163.com/',
        logo: 'assets/logos/netease-fuxi.png',
        logoAlt: 'NetEase Fuxi AI Lab',
        logoFit: 'default',
        summary: 'I worked on large-scale pre-training for dialogue models and controllable generation of knowledge-grounded responses in multi-turn conversations.'
      },
      {
        period: '2019 – 2020',
        org: 'Alibaba DAMO Academy',
        role: 'NLP Algorithm Intern',
        url: 'https://damo.alibaba.com/',
        logo: 'assets/logos/alibaba-damo.png',
        logoAlt: 'Alibaba DAMO Academy',
        logoFit: 'seal',
        summary: 'I studied terminology-constrained neural machine translation and word alignment for multilingual production systems.'
      }
    ],

    patents: [
      {
        id: 'cn122693053b',
        date: 'Nov 2026',
        title: 'Safety Protection Method, Device, and Storage Medium for Financial Models',
        inventors: 'Jie Zhu, Huaixia Dou',
        patentNo: 'CN122693053B',
        jurisdiction: 'Chinese Invention Patent',
        assignee: 'Alibaba Cloud'
      },
      {
        id: 'cn116932747b',
        date: 'Jan 2026',
        title: 'Method and Apparatus for Training a Classification Model and Performing Text Classification',
        inventors: 'Jie Zhu, Lifan Guo, Haifeng Zeng, Feng Chen',
        patentNo: 'CN116932747B',
        jurisdiction: 'Chinese Invention Patent',
        assignee: 'Alibaba Cloud'
      }
    ],

    honors: [
      {
        id: 'nlgiw2023',
        date: '2023',
        rank: '1st Place (Automatic Evaluation)',
        title: '1st Place (Automatic Evaluation) — Factuality-Consistent Generation',
        event: '2nd China Conference on Natural Language Generation and Intelligent Writing (NLGIW 2023)',
        keywords: ['NLGIW', 'NLGIW 2023', 'Factuality-Consistent Generation', '1st Place', 'Automatic Evaluation']
      },
      {
        id: 'lic2022',
        date: '2022',
        rank: '1st Place',
        title: '1st Place — Interpretable Sentiment Analysis',
        event: '4th Language and Intelligence Challenge (LIC 2022)',
        keywords: ['LIC', 'LIC 2022', 'Interpretable Sentiment Analysis', '1st Place']
      },
      {
        id: 'smp2020',
        date: '2020',
        rank: '2nd Place',
        title: '2nd Place — Knowledge-Driven Multi-Turn Dialogue',
        event: '9th Chinese National Conference on Social Media Processing (SMP 2020)',
        keywords: ['SMP', 'SMP 2020', 'Knowledge-Driven Multi-Turn Dialogue', '2nd Place']
      }
    ]
  };

  SITE_DATA.formatAuthorsHtml = function (authorsStr, highlightClass) {
    const cls = highlightClass || 'author-self';
    const escaped = String(authorsStr)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(/Jie Zhu(†)?/g, function (match, corrMark) {
      return '<strong class="' + cls + '">Jie Zhu' + (corrMark ? '<sup>†</sup>' : '') + '</strong>';
    });
  };

  SITE_DATA.renderNewsPartsHtml = function (parts) {
    function esc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
    return (parts || []).map(function (part) {
      if (typeof part === 'string') return esc(part);
      if (part && part.pubId) {
        return '<a class="news-link" href="#pub-' + esc(part.pubId) + '" data-jump-pub="' + esc(part.pubId) + '">' + esc(part.label) + '</a>';
      }
      if (part && part.patentId) {
        return '<a class="news-link" href="#patent-' + esc(part.patentId) + '" data-jump-patent="' + esc(part.patentId) + '">' + esc(part.label) + '</a>';
      }
      if (part && part.url) {
        return '<a class="news-link news-link-ext" href="' + esc(part.url) + '" target="_blank" rel="noopener noreferrer">' + esc(part.label) + '<span class="ext-arrow" aria-hidden="true">↗</span></a>';
      }
      return '';
    }).join('');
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
