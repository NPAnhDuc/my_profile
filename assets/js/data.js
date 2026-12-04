/* Config-driven bilingual portfolio data (vi + en) */
globalThis.PORTFOLIO_DATA = {
  shared: {
    brandName: 'Nguyễn Phan Anh Đức',
    roleTitle: 'AI Engineer',
    cvUrl: './cv/Nguyen-Phan-Anh-Duc-AI-Engineer.pdf',
    email: '30102004duc@gmail.com',
    phoneDisplay: '0911 518 651',
    phoneHref: 'tel:0911518651',
    githubHandle: 'github.com/NPAnhDuc',
    githubUrl: 'https://github.com/NPAnhDuc',
    githubReposUrl: 'https://github.com/NPAnhDuc?tab=repositories',
    cloudFallbackLight: './assets/img/embedding-fallback.webp',
    cloudFallbackDark: './assets/img/embedding-fallback-dark.webp',
    cloudWidth: 760,
    cloudHeight: 520,
    photoSrc: './assets/img/avatar.webp',
    photoWidth: 480,
    photoHeight: 480,
    tickerItems: ['PyTorch', 'LangGraph', 'Qdrant', 'QLoRA', 'Qwen3', 'YOLO', 'FastAPI', 'Next.js']
  },
  vi: {
    meta: {
      title: 'Nguyễn Phan Anh Đức – AI Engineer',
      description: 'Nguyễn Phan Anh Đức – AI Engineer tại VinFast: xây dựng công cụ QA dùng LLM, RAG, agent (LangGraph, MCP), fine-tune LLM nhỏ (QLoRA) và computer vision (YOLO, Swin-T).'
    },
    ui: {
      skip: 'Bỏ qua tới nội dung',
      navAria: 'Điều hướng chính',
      homeAria: 'Trang chủ Nguyễn Phan Anh Đức',
      langGroupAria: 'Chọn ngôn ngữ',
      modeAria: 'Chuyển chế độ sáng tối',
      menuLabel: 'Menu',
      downloadCv: 'Tải CV (PDF)',
      downloadCvShort: 'Tải CV',
      githubIconAria: 'Mở GitHub của Nguyễn Phan Anh Đức',
      pause: 'Tạm dừng',
      play: 'Phát',
      modeToDark: 'Tối',
      modeToLight: 'Sáng',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      openProfile: 'Mở hồ sơ',
      openRepo: 'Mở repo',
      openGithub: 'Mở GitHub',
      tickerAria: 'Công nghệ cốt lõi',
      footerUpdatedLabel: 'Cập nhật lần cuối:',
      footerUpdatedValue: '[tháng/năm]'
    },
    nav: [
      { href: '#experience', label: 'Kinh nghiệm' },
      { href: '#projects', label: 'Dự án' },
      { href: '#repos', label: 'GitHub' },
      { href: '#skills', label: 'Kỹ năng' },
      { href: '#contact', label: 'Liên hệ' }
    ],
    navEmailLabel: 'Email',
    hero: {
      identity: 'Nguyễn Phan Anh Đức – AI Engineer',
      title: 'AI Engineer xây hệ thống LLM & Vision chạy thật',
      lead: 'AI Engineer tại VinFast, làm công cụ QA dùng LLM cho kiểm thử phần mềm ô tô; hướng chính là RAG, agent (LangGraph, MCP), fine-tune LLM nhỏ (QLoRA) và computer vision (YOLO, Swin-T).',
      ctaPrimary: 'Liên hệ',
      ctaSecondary: 'Xem dự án',
      metrics: [
        { value: '281', count: 281, decimals: 0, suffix: '', label: 'test case được QA Agent đánh giá (VIVI)' },
        { value: '1.800', count: 1800, decimals: 0, suffix: '', label: 'ticket Jira được đánh chỉ mục trong Qdrant' },
        { value: '91,8%', count: 91.8, decimals: 1, suffix: '%', label: 'preservation accuracy sau QLoRA (FluentLoop)' }
      ],
      canvasAria: 'Biểu đồ không gian điểm 3D bốn cụm AI thực tế: RAG/QA, Fine-tuning QLoRA, Computer Vision và Web Engineering',
      fallbackAlt: 'Biểu đồ trực quan 4 cụm kiến trúc AI thực tế (RAG, QLoRA, YOLO, Web)',
      clustersAria: 'Lọc cụm năng lực trên biểu đồ 3D',
      clusters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'rag', label: 'RAG & QA' },
        { id: 'ft', label: 'Fine-tune QLoRA' },
        { id: 'cv', label: 'Vision' }
      ],
      callouts: {
        all: { pName: 'Qdrant + vLLM', pVal: '1.800 ticket', sName: 'Qwen3-1.7B', sVal: '91,8% giữ nghĩa' },
        rag: { pName: 'QA Agent VIVI', pVal: '281 test case', sName: 'Trùng lặp Jira', sVal: '20–30 người dùng' },
        ft: { pName: 'Dữ liệu FluentLoop', pVal: '807 / 267 / 43', sName: 'Qwen3-1.7B QLoRA', sVal: '80,9% sửa đúng' },
        cv: { pName: 'Võng mạc Swin-T', pVal: '5 bộ dữ liệu gộp', sName: 'YOLO X-quang tay', sVal: 'Đo trên tập held-out' }
      }
    },
    experience: {
      heading: '1. Kinh nghiệm tại VinFast',
      lead: 'Công cụ QA.',
      meta: [
        { label: 'Đơn vị', value: 'VinFast JSC', num: false },
        { label: 'Vị trí', value: 'AI Engineer', num: false },
        { label: 'Thời gian', value: 'Hiện tại', num: false },
        { label: 'Người dùng', value: '20 đến 30', num: true }
      ],
      tabsAria: 'Các hệ thống xây dựng tại VinFast',
      tabs: [
        {
          id: 'exp-t1', panelId: 'exp-p1', tabLabel: 'Trùng lặp Jira',
          heading: 'Tìm trùng Jira ticket', stat: '1.800 ticket',
          bullets: [
            'Lai 75% semantic, 25% lexical và luật ECU.',
            'Dùng Qdrant kèm retry backoff, LRU cache.'
          ],
          stack: 'Qdrant, vLLM, Gemini fallback, Jira MCP'
        },
        {
          id: 'exp-t2', panelId: 'exp-p2', tabLabel: 'Trợ lý VIVI',
          heading: 'QA Agent trợ lý VIVI', stat: '281 case',
          bullets: [
            'Luật chạy trước, Qwen3.5-4B kiểm tra ngữ nghĩa.',
            'Xuất kết quả, độ tin cậy, chuyển ca thấp cho người duyệt.'
          ],
          stack: 'Tích hợp: Rule Engine, Qwen3.5-4B, Python'
        },
        {
          id: 'exp-t3', panelId: 'exp-p3', tabLabel: 'Kiểm tra và RAG',
          heading: 'Xác thực và sinh test case', stat: '5 nhóm lỗi',
          bullets: [
            'Kiểm tra mâu thuẫn Excel song song trước khi gọi LLM.',
            'Truy vết FRS sang Jira và đối chiếu MATCH hay MISMATCH.'
          ],
          stack: 'Tích hợp: RAG, Jira REST API, Codebeamer, n8n, Flowise'
        },
        {
          id: 'exp-t4', panelId: 'exp-p4', tabLabel: 'On-Premises',
          heading: 'Triển khai AI nội bộ', stat: 'Qwen2.5-14B',
          bullets: [
            'Thiết kế hạ tầng chạy trên Linux GPU giảm phụ thuộc cloud.',
            'Tách dịch vụ suy luận 14B và embedding theo từng container.'
          ],
          stack: 'Tích hợp: Qwen2.5-14B-Instruct, nomic-embed-text, Ollama, Docker'
        }
      ]
    },
    projects: {
      heading: '2. Năm hệ thống AI và Web',
      lead: 'LLM, LangGraph, web và Vision.',
      tabsAria: 'Chọn dự án để xem chi tiết',
      items: [
        {
          id: 'proj-t1', panelId: 'proj-p1',
          rowTitle: 'FluentLoop', rowMeta: '91,8%', rowMetaNum: true,
          heading: 'FluentLoop, trợ lý luyện nói',
          desc: 'Next.js, Whisper, Kokoro TTS, RAG và Qwen3-1.7B.',
          svgAria: 'Sơ đồ luồng xử lý FluentLoop: Giọng nói qua Whisper, Grammar RAG, Qwen3-1.7B và Kokoro TTS',
          svgLines: [[114, 146], [264, 296], [412, 438]], packetStartX: 114,
          svgBoxes: [
            { x: 4, w: 110, label: 'Whisper STT', highlight: false },
            { x: 146, w: 118, label: 'Grammar RAG', highlight: false },
            { x: 296, w: 116, label: 'Qwen3-1.7B', highlight: true },
            { x: 438, w: 98, label: 'Kokoro TTS', highlight: false }
          ],
          metrics: [
            { label: 'Bộ dữ liệu', value: '807 / 267 / 43', num: true },
            { label: 'Sửa chuẩn', value: '80,9%', num: true },
            { label: 'Giữ nghĩa', value: '91,8%', num: true }
          ],
          stack: 'Next.js, Whisper, Kokoro TTS, Unsloth, Qwen3-1.7B',
          repoUrl: ''
        },
        {
          id: 'proj-t2', panelId: 'proj-p2',
          rowTitle: 'Phone Store Assistant', rowMeta: 'LangGraph', rowMetaNum: false,
          heading: 'Phone Store AI Assistant',
          desc: 'Trợ lý bán hàng đa lượt bằng LangGraph tìm kiếm, so sánh, tra giá và tồn kho qua RAG.',
          svgAria: 'Sơ đồ luồng LangGraph: Ý định người dùng qua bộ định tuyến đến công cụ tra giá và bộ nhớ hội thoại',
          svgLines: [[118, 152], [274, 306], [414, 438]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Intent Router', highlight: false },
            { x: 152, w: 122, label: 'LangGraph State', highlight: true },
            { x: 306, w: 108, label: 'Tool Search', highlight: false },
            { x: 438, w: 98, label: 'Policy RAG', highlight: false }
          ],
          metrics: [
            { label: 'Điều phối', value: 'LangGraph', num: false },
            { label: 'Truy xuất', value: 'Vector RAG', num: false },
            { label: 'Ngữ cảnh', value: 'Đa lượt', num: false }
          ],
          stack: 'LangGraph, Tool calling, RAG, Python',
          repoUrl: ''
        },
        {
          id: 'proj-t3', panelId: 'proj-p3',
          rowTitle: 'TechStore Webshop', rowMeta: '11 module', rowMetaNum: true,
          heading: 'TechStore PC Studio',
          desc: 'Sàn bán PC full-stack với cổng quản trị 11 phân hệ, PC Builder, chatbot AI và Docker CI/CD.',
          svgAria: 'Sơ đồ kiến trúc TechStore: React Storefront qua Express API đến cổng Admin 11 module và Docker',
          svgLines: [[126, 160], [274, 306], [420, 444]], packetStartX: 126,
          svgBoxes: [
            { x: 4, w: 122, label: 'React Storefront', highlight: false },
            { x: 160, w: 114, label: 'Express API', highlight: false },
            { x: 306, w: 114, label: '11 Admin Tabs', highlight: true },
            { x: 444, w: 92, label: 'Docker CI', highlight: false }
          ],
          metrics: [
            { label: 'Quản trị', value: '11 module', num: true },
            { label: 'Triển khai', value: 'Docker CI/CD', num: false },
            { label: 'GitHub', value: '28 commit', num: true }
          ],
          stack: 'React, TypeScript, Tailwind, Express',
          repoUrl: 'https://github.com/NPAnhDuc/webshop'
        },
        {
          id: 'proj-t4', panelId: 'proj-p4',
          rowTitle: 'YOLO X-quang tay', rowMeta: 'PyTorch', rowMetaNum: false,
          heading: 'Nhận diện khớp ngón tay X-quang',
          desc: 'Train YOLO phát hiện khớp ngón tay trên X-quang bàn tay, đánh giá mAP trên tập held-out.',
          svgAria: 'Sơ đồ thị giác máy tính: Ảnh X-quang qua tiền xử lý OpenCV vào mô hình YOLO và đánh giá mAP',
          svgLines: [[118, 152], [266, 300], [412, 438]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Hand X-ray', highlight: false },
            { x: 152, w: 114, label: 'OpenCV Prep', highlight: false },
            { x: 300, w: 112, label: 'YOLO Detect', highlight: true },
            { x: 438, w: 98, label: 'Held-out mAP', highlight: false }
          ],
          metrics: [
            { label: 'Mô hình', value: 'YOLO', num: false },
            { label: 'Thước đo', value: 'Held-out mAP', num: false },
            { label: 'Xử lý', value: 'OpenCV', num: false }
          ],
          stack: 'YOLO, PyTorch, OpenCV',
          repoUrl: ''
        },
        {
          id: 'proj-t5', panelId: 'proj-p5',
          rowTitle: 'Võng mạc tiểu đường', rowMeta: '2×T4 GPU', rowMetaNum: true,
          heading: 'Phân loại võng mạc tiểu đường',
          desc: 'Ensemble Swin-T và ResNet50 phân loại 5 mức bệnh trên dữ liệu gộp 5 nguồn y tế.',
          svgAria: 'Sơ đồ phân loại võng mạc: 5 bộ dữ liệu gộp chạy song song Swin-T và ResNet50 qua soft-voting ra 5 lớp',
          svgLines: [[122, 152], [276, 306], [420, 444]], packetStartX: 122,
          svgBoxes: [
            { x: 4, w: 118, label: '5 Datasets', highlight: false },
            { x: 152, w: 124, label: 'Swin-T + ResNet', highlight: true },
            { x: 306, w: 114, label: 'Soft-Voting', highlight: false },
            { x: 444, w: 92, label: '5 Grades', highlight: false }
          ],
          metrics: [
            { label: 'Phân lớp', value: '5 mức', num: true },
            { label: 'Dữ liệu', value: '5 bộ gộp', num: true },
            { label: 'Phần cứng', value: '2×T4 GPU', num: true }
          ],
          stack: 'PyTorch, Swin Transformer, ResNet50, Kaggle',
          repoUrl: ''
        }
      ]
    },
    repos: {
      heading: '3. Dự án trên GitHub',
      lead: 'github.com/NPAnhDuc',
      tabsAria: 'Nhóm repository GitHub',
      columns: ['Repository', 'Chức năng', 'Công nghệ', 'Trạng thái'],
      groups: [
        {
          id: 'repo-t1', panelId: 'repo-g1', label: 'AI và Web (6)',
          rows: [
            { name: 'webshop', url: 'https://github.com/NPAnhDuc/webshop', purpose: 'Sàn bán PC TechStore', stack: 'React, TypeScript, Express', vis: 'Public', priv: false },
            { name: 'Tool-English', url: 'https://github.com/NPAnhDuc/Tool-English', purpose: 'Web luyện nói FluentLoop', stack: 'Next.js, Kokoro TTS', vis: 'Private', priv: true },
            { name: 'Bai_TH_KTDL', url: 'https://github.com/NPAnhDuc/Bai_TH_KTDL', purpose: 'Thực hành Khai thác dữ liệu', stack: 'Python, TensorFlow', vis: 'Public', priv: false },
            { name: 'music_recommend', url: 'https://github.com/NPAnhDuc/music_recommend', purpose: 'Gợi ý bài hát TF-IDF', stack: 'Jupyter, Streamlit', vis: 'Public', priv: false },
            { name: 'car_recommed', url: 'https://github.com/NPAnhDuc/car_recommed', purpose: 'Gợi ý xe hơi cosine', stack: 'Jupyter, Scikit-learn', vis: 'Public', priv: false },
            { name: 'nodel-cho-be-iu', url: 'https://github.com/NPAnhDuc/nodel-cho-be-iu', purpose: 'Giáng sinh 3D cử chỉ tay', stack: 'Three.js, MediaPipe', vis: 'Public', priv: false }
          ]
        },
        {
          id: 'repo-t2', panelId: 'repo-g2', label: 'Kiểm thử (6)',
          rows: [
            { name: 'Create_testcase', url: 'https://github.com/NPAnhDuc/Create_testcase', purpose: 'Sinh test case từ CAN', stack: 'Python, Tkinter', vis: 'Private', priv: true },
            { name: 'Tool_export_csv', url: 'https://github.com/NPAnhDuc/Tool_export_csv', purpose: 'Xuất log QAuto ra Excel', stack: 'Python, PowerShell', vis: 'Private', priv: true },
            { name: 'do-tuong-dong-comparator', url: 'https://github.com/NPAnhDuc/do-tuong-dong-comparator', purpose: 'So sánh test plan VF6', stack: 'Streamlit, gspread', vis: 'Public', priv: false },
            { name: 'Tool_clean_data', url: 'https://github.com/NPAnhDuc/Tool_clean_data', purpose: 'Chuẩn hóa Excel kiểm thử', stack: 'Python, Pandas', vis: 'Public', priv: false },
            { name: 'Do_Tuong_Dong', url: 'https://github.com/NPAnhDuc/Do_Tuong_Dong', purpose: 'Kho khởi tạo đo tương đồng', stack: 'Chưa có commit', vis: 'Public', priv: false },
            { name: 'desktop-tutorial', url: 'https://github.com/NPAnhDuc/desktop-tutorial', purpose: 'Làm quen GitHub Desktop', stack: 'Markdown', vis: 'Private', priv: true }
          ]
        }
      ]
    },
    skills: {
      heading: '4. LLM, Vision và học vấn',
      lead: 'Từ fine-tune mô hình đến hệ thống web.',
      tabsAria: 'Nhóm kỹ năng kỹ thuật',
      tabs: [
        {
          id: 'sk-t1', panelId: 'sk-p1', label: 'AI, Agents và Vision',
          rows: [
            { k: 'Mô hình LLM', v: 'RAG, Agentic RAG, LLM-as-judge, Unsloth QLoRA' },
            { k: 'Tác tử AI', v: 'LangGraph, tool calling, MCP, human-in-loop' },
            { k: 'Thị giác máy', v: 'YOLO, Swin-T, ResNet, EfficientNet, OpenCV, MediaPipe' },
            { k: 'Học máy', v: 'PyTorch, Scikit-learn, XGBoost, LightGBM, đa GPU' }
          ]
        },
        {
          id: 'sk-t2', panelId: 'sk-p2', label: 'Backend, Web và Công cụ',
          rows: [
            { k: 'Phục vụ mô hình', v: 'Ollama, GGUF, AWQ, Docker, vLLM' },
            { k: 'Dữ liệu và API', v: 'Python, SQL, Pandas, Qdrant, ChromaDB, FastAPI, Express' },
            { k: 'Giao diện Web', v: 'React, TypeScript, Next.js, Tailwind, Streamlit' },
            { k: 'Quy trình QA', v: 'Git, GitHub Actions, Linux, n8n, Flowise, Jira, Codebeamer' }
          ]
        }
      ],
      edu: [
        { k: 'ĐH Công nghiệp Hà Nội (2022 đến 2026)', v: 'KHMT, dự kiến tốt nghiệp 2026' },
        { k: 'Chứng chỉ và ngoại ngữ', v: 'AI Fullstack (VTI Academy), tiếng Anh kỹ thuật' }
      ],
      photoAlt: 'Cổng sạc xe điện trong ánh sáng thành phố buổi tối',
      photoSlotAlt: 'Xe điện đang cắm sạc ban đêm, đại diện cho mảng phần mềm ô tô',
      photoCaption: 'Xe điện VinFast.'
    },
    contact: {
      heading: '5. Liên hệ Hà Nội',
      lead: 'Trao đổi vị trí AI Engineer.',
      ctaLabel: 'Gửi email ngay',
      phoneLabel: 'Điện thoại',
      locLabel: 'Khu vực',
      locValue: 'Mễ Trì, Hà Nội'
    },
    footer: {
      location: 'Hà Nội, Việt Nam.'
    }
  },
  en: {
    meta: {
      title: 'Nguyen Phan Anh Duc – AI Engineer',
      description: 'Engineering portfolio of Nguyen Phan Anh Duc – AI Engineer at VinFast building LLM QA agents, RAG, LangGraph, MCP, QLoRA fine-tuning, and computer vision systems.'
    },
    ui: {
      skip: 'Skip to content',
      navAria: 'Main navigation',
      homeAria: 'Nguyen Phan Anh Duc home',
      langGroupAria: 'Select language',
      modeAria: 'Toggle light and dark theme',
      menuLabel: 'Menu',
      downloadCv: 'Download CV (PDF)',
      downloadCvShort: 'CV PDF',
      githubIconAria: 'Open GitHub profile NPAnhDuc',
      pause: 'Pause',
      play: 'Play',
      modeToDark: 'Dark',
      modeToLight: 'Light',
      copy: 'Copy',
      copied: 'Copied',
      openProfile: 'Open profile',
      openRepo: 'Open repo',
      openGithub: 'Open GitHub',
      tickerAria: 'Core engineering stack',
      footerUpdatedLabel: 'Last updated:',
      footerUpdatedValue: '[MM/YYYY]'
    },
    nav: [
      { href: '#experience', label: 'Experience' },
      { href: '#projects', label: 'Projects' },
      { href: '#repos', label: 'GitHub' },
      { href: '#skills', label: 'Skills' },
      { href: '#contact', label: 'Contact' }
    ],
    navEmailLabel: 'Email',
    hero: {
      identity: 'Nguyen Phan Anh Duc – AI Engineer',
      title: 'AI Engineer building LLM & vision systems that ship.',
      lead: 'AI Engineer at VinFast building LLM-powered QA tooling for automotive software testing; focused on RAG, agents (LangGraph, MCP), small-LLM QLoRA fine-tuning, and computer vision (YOLO, Swin-T).',
      ctaPrimary: 'Contact',
      ctaSecondary: 'View projects',
      metrics: [
        { value: '281', count: 281, decimals: 0, suffix: '', label: 'test cases evaluated by QA Agent (VIVI)' },
        { value: '1,800', count: 1800, decimals: 0, suffix: '', label: 'Jira tickets indexed in Qdrant' },
        { value: '91.8%', count: 91.8, decimals: 1, suffix: '%', label: 'preservation accuracy after QLoRA (FluentLoop)' }
      ],
      canvasAria: 'Interactive 3D point cloud representing four practical AI systems clusters',
      fallbackAlt: 'Static visualization of four AI architecture clusters (RAG, QLoRA, YOLO, Web)',
      clustersAria: 'Filter 3D architecture clusters',
      clusters: [
        { id: 'all', label: 'All' },
        { id: 'rag', label: 'RAG & QA' },
        { id: 'ft', label: 'QLoRA Tuning' },
        { id: 'cv', label: 'Vision' }
      ],
      callouts: {
        all: { pName: 'Qdrant + vLLM', pVal: '1,800 tickets', sName: 'Qwen3-1.7B', sVal: '91.8% preserved' },
        rag: { pName: 'VIVI QA Agent', pVal: '281 test cases', sName: 'Jira Duplicate', sVal: '20–30 internal users' },
        ft: { pName: 'FluentLoop Dataset', pVal: '807 / 267 / 43', sName: 'Qwen3-1.7B QLoRA', sVal: '80.9% exact match' },
        cv: { pName: 'Fundus Swin-T', pVal: '5 merged datasets', sName: 'Hand X-ray YOLO', sVal: 'Held-out evaluation' }
      }
    },
    experience: {
      heading: '1. Experience at VinFast',
      lead: 'QA tooling.',
      meta: [
        { label: 'Company', value: 'VinFast JSC', num: false },
        { label: 'Role', value: 'AI Engineer', num: false },
        { label: 'Period', value: 'Present', num: false },
        { label: 'Users', value: '20 to 30', num: true }
      ],
      tabsAria: 'Systems built at VinFast',
      tabs: [
        {
          id: 'exp-t1', panelId: 'exp-p1', tabLabel: 'Jira Duplicates',
          heading: 'Jira Duplicate Ticket Detector', stat: '1,800 tickets',
          bullets: [
            'Hybrid 75% semantic, 25% lexical and ECU rules.',
            'Qdrant vector search with backoff and LRU cache.'
          ],
          stack: 'Qdrant, vLLM, Gemini fallback, Jira MCP'
        },
        {
          id: 'exp-t2', panelId: 'exp-p2', tabLabel: 'VIVI Agent',
          heading: 'VIVI In-Car Chatbot QA Agent', stat: '281 cases',
          bullets: [
            'Deterministic rules run first; local Qwen3.5-4B handles semantics.',
            'Outputs result, reason, confidence and routes low scores to review.'
          ],
          stack: 'Stack: Rule Engine, Qwen3.5-4B, Python'
        },
        {
          id: 'exp-t3', panelId: 'exp-p3', tabLabel: 'Validation & RAG',
          heading: 'Rule-First Validation and RAG', stat: '5 categories',
          bullets: [
            'Parallel Excel contradiction checks before calling the LLM.',
            'FRS-to-Jira traceability and test-plan diffing via n8n, Flowise.'
          ],
          stack: 'Stack: RAG, Jira REST API, Codebeamer, n8n, Flowise'
        },
        {
          id: 'exp-t4', panelId: 'exp-p4', tabLabel: 'On-Premises',
          heading: 'On-Premises AI Architecture', stat: 'Qwen2.5-14B',
          bullets: [
            'Designed Linux GPU local deployment to reduce cloud reliance.',
            'Containerized 14B inference and embedding services with Ollama.'
          ],
          stack: 'Stack: Qwen2.5-14B-Instruct, nomic-embed-text, Ollama, Docker'
        }
      ]
    },
    projects: {
      heading: '2. Five AI and Web Systems',
      lead: 'Fine-tuning, LangGraph, web and vision.',
      tabsAria: 'Select a system to inspect details',
      items: [
        {
          id: 'proj-t1', panelId: 'proj-p1',
          rowTitle: 'FluentLoop', rowMeta: '91.8%', rowMetaNum: true,
          heading: 'FluentLoop Speaking Assistant',
          desc: 'Next.js, Whisper, Kokoro TTS, RAG and Qwen3-1.7B.',
          svgAria: 'FluentLoop architecture flow: browser Whisper to Grammar RAG, Qwen3-1.7B and Kokoro TTS',
          svgLines: [[114, 146], [264, 296], [412, 438]], packetStartX: 114,
          svgBoxes: [
            { x: 4, w: 110, label: 'Whisper STT', highlight: false },
            { x: 146, w: 118, label: 'Grammar RAG', highlight: false },
            { x: 296, w: 116, label: 'Qwen3-1.7B', highlight: true },
            { x: 438, w: 98, label: 'Kokoro TTS', highlight: false }
          ],
          metrics: [
            { label: 'Dataset', value: '807 / 267 / 43', num: true },
            { label: 'Correction', value: '80.9%', num: true },
            { label: 'Preservation', value: '91.8%', num: true }
          ],
          stack: 'Next.js, Whisper, Kokoro TTS, Unsloth, Qwen3-1.7B',
          repoUrl: ''
        },
        {
          id: 'proj-t2', panelId: 'proj-p2',
          rowTitle: 'Phone Store Assistant', rowMeta: 'LangGraph', rowMetaNum: false,
          heading: 'Phone Store AI Assistant',
          desc: 'Multi-turn LangGraph sales assistant routing product search, comparisons, stock and price lookup.',
          svgAria: 'LangGraph workflow diagram: Intent Router through LangGraph State to Tool Search and Policy RAG',
          svgLines: [[118, 152], [274, 306], [414, 438]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Intent Router', highlight: false },
            { x: 152, w: 122, label: 'LangGraph State', highlight: true },
            { x: 306, w: 108, label: 'Tool Search', highlight: false },
            { x: 438, w: 98, label: 'Policy RAG', highlight: false }
          ],
          metrics: [
            { label: 'Orchestrator', value: 'LangGraph', num: false },
            { label: 'Retrieval', value: 'Vector RAG', num: false },
            { label: 'Context', value: 'Multi-turn', num: false }
          ],
          stack: 'LangGraph, Tool calling, RAG, Python',
          repoUrl: ''
        },
        {
          id: 'proj-t3', panelId: 'proj-p3',
          rowTitle: 'TechStore Webshop', rowMeta: '11 modules', rowMetaNum: true,
          heading: 'TechStore PC Studio',
          desc: 'Full-stack PC commerce with 11-module admin portal, PC Builder, AI chatbot and Docker CI/CD.',
          svgAria: 'TechStore system diagram: React Storefront through Express API to 11 Admin Tabs and Docker CI',
          svgLines: [[126, 160], [274, 306], [420, 444]], packetStartX: 126,
          svgBoxes: [
            { x: 4, w: 122, label: 'React Storefront', highlight: false },
            { x: 160, w: 114, label: 'Express API', highlight: false },
            { x: 306, w: 114, label: '11 Admin Tabs', highlight: true },
            { x: 444, w: 92, label: 'Docker CI', highlight: false }
          ],
          metrics: [
            { label: 'Admin portal', value: '11 modules', num: true },
            { label: 'Deploy', value: 'Docker CI/CD', num: false },
            { label: 'GitHub', value: '28 commits', num: true }
          ],
          stack: 'React, TypeScript, Tailwind, Express',
          repoUrl: 'https://github.com/NPAnhDuc/webshop'
        },
        {
          id: 'proj-t4', panelId: 'proj-p4',
          rowTitle: 'Hand X-ray YOLO', rowMeta: 'PyTorch', rowMetaNum: false,
          heading: 'Hand X-ray Finger Joint Detection',
          desc: 'Trained YOLO for finger-joint detection on hand X-rays and evaluated mAP on held-out test set.',
          svgAria: 'Vision pipeline: Hand X-ray through OpenCV Prep into YOLO Detect and Held-out mAP evaluation',
          svgLines: [[118, 152], [266, 300], [412, 438]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Hand X-ray', highlight: false },
            { x: 152, w: 114, label: 'OpenCV Prep', highlight: false },
            { x: 300, w: 112, label: 'YOLO Detect', highlight: true },
            { x: 438, w: 98, label: 'Held-out mAP', highlight: false }
          ],
          metrics: [
            { label: 'Model', value: 'YOLO', num: false },
            { label: 'Metric', value: 'Held-out mAP', num: false },
            { label: 'Vision', value: 'OpenCV', num: false }
          ],
          stack: 'YOLO, PyTorch, OpenCV',
          repoUrl: ''
        },
        {
          id: 'proj-t5', panelId: 'proj-p5',
          rowTitle: 'Retinopathy Ensemble', rowMeta: '2×T4 GPU', rowMetaNum: true,
          heading: 'Diabetic Retinopathy Grading',
          desc: 'Weighted soft-voting Swin-T and ResNet50 ensemble across 5 merged fundus datasets.',
          svgAria: 'Retinopathy classification pipeline: 5 Datasets into Swin-T + ResNet, Soft-Voting and 5 Grades',
          svgLines: [[122, 152], [276, 306], [420, 444]], packetStartX: 122,
          svgBoxes: [
            { x: 4, w: 118, label: '5 Datasets', highlight: false },
            { x: 152, w: 124, label: 'Swin-T + ResNet', highlight: true },
            { x: 306, w: 114, label: 'Soft-Voting', highlight: false },
            { x: 444, w: 92, label: '5 Grades', highlight: false }
          ],
          metrics: [
            { label: 'Classes', value: '5 grades', num: true },
            { label: 'Datasets', value: '5 merged', num: true },
            { label: 'Compute', value: '2×T4 GPU', num: true }
          ],
          stack: 'PyTorch, Swin Transformer, ResNet50, Kaggle',
          repoUrl: ''
        }
      ]
    },
    repos: {
      heading: '3. GitHub Projects',
      lead: 'github.com/NPAnhDuc',
      tabsAria: 'GitHub repository categories',
      columns: ['Repository', 'Purpose', 'Stack', 'Visibility'],
      groups: [
        {
          id: 'repo-t1', panelId: 'repo-g1', label: 'AI and Web (6)',
          rows: [
            { name: 'webshop', url: 'https://github.com/NPAnhDuc/webshop', purpose: 'TechStore PC e-commerce', stack: 'React, TypeScript, Express', vis: 'Public', priv: false },
            { name: 'Tool-English', url: 'https://github.com/NPAnhDuc/Tool-English', purpose: 'FluentLoop browser TTS practice', stack: 'Next.js, Kokoro TTS', vis: 'Private', priv: true },
            { name: 'Bai_TH_KTDL', url: 'https://github.com/NPAnhDuc/Bai_TH_KTDL', purpose: 'Data mining labs: Apriori to CNN', stack: 'Python, TensorFlow', vis: 'Public', priv: false },
            { name: 'music_recommend', url: 'https://github.com/NPAnhDuc/music_recommend', purpose: 'TF-IDF song recommendation', stack: 'Jupyter, Streamlit', vis: 'Public', priv: false },
            { name: 'car_recommed', url: 'https://github.com/NPAnhDuc/car_recommed', purpose: 'Cosine car recommender', stack: 'Jupyter, Scikit-learn', vis: 'Public', priv: false },
            { name: 'nodel-cho-be-iu', url: 'https://github.com/NPAnhDuc/nodel-cho-be-iu', purpose: '3D hand-tracked Christmas scene', stack: 'Three.js, MediaPipe', vis: 'Public', priv: false }
          ]
        },
        {
          id: 'repo-t2', panelId: 'repo-g2', label: 'Testing (6)',
          rows: [
            { name: 'Create_testcase', url: 'https://github.com/NPAnhDuc/Create_testcase', purpose: 'Rule-based CAN test generator', stack: 'Python, Tkinter', vis: 'Private', priv: true },
            { name: 'Tool_export_csv', url: 'https://github.com/NPAnhDuc/Tool_export_csv', purpose: 'Windows .exe QAuto log reporter', stack: 'Python, PowerShell', vis: 'Private', priv: true },
            { name: 'do-tuong-dong-comparator', url: 'https://github.com/NPAnhDuc/do-tuong-dong-comparator', purpose: 'VF6 test plan comparator', stack: 'Streamlit, gspread', vis: 'Public', priv: false },
            { name: 'Tool_clean_data', url: 'https://github.com/NPAnhDuc/Tool_clean_data', purpose: 'Streamlit Excel ID cleaner', stack: 'Python, Pandas', vis: 'Public', priv: false },
            { name: 'Do_Tuong_Dong', url: 'https://github.com/NPAnhDuc/Do_Tuong_Dong', purpose: 'Similarity tool starter repo', stack: 'No commits yet', vis: 'Public', priv: false },
            { name: 'desktop-tutorial', url: 'https://github.com/NPAnhDuc/desktop-tutorial', purpose: 'GitHub Desktop tutorial', stack: 'Markdown', vis: 'Private', priv: true }
          ]
        }
      ]
    },
    skills: {
      heading: '4. LLM, Vision and Education',
      lead: 'From model fine-tuning to web shipping.',
      tabsAria: 'Technical skill categories',
      tabs: [
        {
          id: 'sk-t1', panelId: 'sk-p1', label: 'AI, Agents and Vision',
          rows: [
            { k: 'LLM & NLP', v: 'RAG, Agentic RAG, LLM-as-judge, Unsloth QLoRA' },
            { k: 'AI Agents', v: 'LangGraph, tool calling, MCP, human-in-the-loop' },
            { k: 'Computer Vision', v: 'YOLO, Swin-T, ResNet, EfficientNet, OpenCV, MediaPipe' },
            { k: 'ML / DL', v: 'PyTorch, Scikit-learn, XGBoost, LightGBM, multi-GPU' }
          ]
        },
        {
          id: 'sk-t2', panelId: 'sk-p2', label: 'Backend, Web and Ops',
          rows: [
            { k: 'Model Serving', v: 'Ollama, GGUF, AWQ, Docker, vLLM' },
            { k: 'Data & API', v: 'Python, SQL, Pandas, Qdrant, ChromaDB, FastAPI, Express' },
            { k: 'Frontend', v: 'React, TypeScript, Next.js, Tailwind, Streamlit' },
            { k: 'QA & Ops', v: 'Git, GitHub Actions, Linux, n8n, Flowise, Jira, Codebeamer' }
          ]
        }
      ],
      edu: [
        { k: 'Hanoi University of Industry (2022 to 2026)', v: 'B.Sc. Computer Science, graduating 2026' },
        { k: 'Certs and languages', v: 'AI Fullstack (VTI Academy), technical English' }
      ],
      photoAlt: 'Close-up of an electric car charging with city lights at dusk',
      photoSlotAlt: 'Electric vehicle charging plug representing automotive software domain',
      photoCaption: 'VinFast EV.'
    },
    contact: {
      heading: '5. Connect in Hanoi',
      lead: 'Open for AI Engineer roles.',
      ctaLabel: 'Send email',
      phoneLabel: 'Phone',
      locLabel: 'Location',
      locValue: 'Me Tri, Hanoi'
    },
    footer: {
      location: 'Hanoi, Vietnam.'
    }
  }
};
