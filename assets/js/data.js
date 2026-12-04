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
      lead: 'Hệ thống LLM & RAG phục vụ đội ngũ QA kiểm thử phần mềm ô tô.',
      meta: [
        { label: 'Đơn vị', value: 'VinFast JSC', num: false },
        { label: 'Vị trí', value: 'AI Engineer', num: false },
        { label: 'Thời gian', value: '[MM/2026] - Hiện tại', num: true },
        { label: 'Quy mô', value: '20 đến 30 người dùng', num: true }
      ],
      tabsAria: 'Các hệ thống xây dựng tại VinFast',
      tabs: [
        {
          id: 'exp-t1', panelId: 'exp-p1', tabLabel: 'Trùng lặp Jira',
          heading: 'Phát hiện trùng lặp Jira', stat: '~1.800 ticket',
          svgAria: 'Luồng phát hiện trùng lặp Jira qua cache, hybrid scoring và Qdrant nối endpoint vLLM',
          svgLines: [[108, 134], [250, 276], [404, 430]], packetStartX: 108,
          svgBoxes: [
            { x: 4, w: 104, label: 'Jira MCP', highlight: false },
            { x: 134, w: 116, label: 'Cache & Retry', highlight: false },
            { x: 276, w: 128, label: '75/25 + ECU', highlight: true },
            { x: 430, w: 106, label: 'Qdrant / vLLM', highlight: false }
          ],
          bullets: [
            'Hybrid scoring 75% semantic / 25% lexical kết hợp luật phạt sai lệch ECU và tính năng xe.',
            'Migrate kho vector từ ChromaDB sang Qdrant cho khoảng 1.800 ticket.',
            'Bổ sung retry backoff và cache embedding giảm độ trễ truy vấn.',
            'Tích hợp endpoint vLLM nội bộ (OpenAI-compatible), Gemini fallback và Jira MCP server.'
          ],
          tags: ['Qdrant', 'vLLM endpoint', 'Gemini fallback', 'Jira MCP', 'Embeddings']
        },
        {
          id: 'exp-t2', panelId: 'exp-p2', tabLabel: 'QA Agent VIVI',
          heading: 'QA Agent cho trợ lý VIVI', stat: '281 test case',
          svgAria: 'Luồng QA Agent VIVI chạy luật tất định trước qua Qwen3.5-4B local và chuyển ca thấp cho người duyệt',
          svgLines: [[112, 138], [262, 288], [412, 436]], packetStartX: 112,
          svgBoxes: [
            { x: 4, w: 108, label: '281 Cases', highlight: false },
            { x: 138, w: 124, label: 'Rule Engine', highlight: false },
            { x: 288, w: 124, label: 'Qwen3.5-4B', highlight: true },
            { x: 436, w: 100, label: 'Human Review', highlight: false }
          ],
          bullets: [
            'Đánh giá 281 test case thuộc nhóm "Command" của hệ thống hội thoại trên xe.',
            'Rule engine chạy lọc tất định trước; Qwen3.5-4B local chỉ xử lý phần ngữ nghĩa.',
            'Xuất đầy đủ kết quả, lý do đánh giá, độ tin cậy và Requirement ID.',
            'Tự động chuyển các ca độ tin cậy thấp cho kỹ sư duyệt kiểm.'
          ],
          tags: ['Rule Engine', 'Qwen3.5-4B', 'Python', 'Human-in-the-loop']
        },
        {
          id: 'exp-t3', panelId: 'exp-p3', tabLabel: 'Kiểm tra & RAG',
          heading: 'Kiểm tra mâu thuẫn & RAG', stat: '5 nhóm lỗi',
          svgAria: 'Luồng kiểm tra song song nhiều file Excel, truy vết FRS sang Jira và Codebeamer qua n8n và Flowise',
          svgLines: [[112, 138], [260, 286], [404, 428]], packetStartX: 112,
          svgBoxes: [
            { x: 4, w: 108, label: 'Multi-Excel', highlight: false },
            { x: 138, w: 122, label: '5 Rule Checks', highlight: false },
            { x: 286, w: 118, label: 'RAG Trace', highlight: true },
            { x: 428, w: 108, label: 'Jira / n8n', highlight: false }
          ],
          bullets: [
            'Engine phát hiện mâu thuẫn 5 loại trên Excel chạy song song nhiều tệp đầu vào.',
            'Ứng dụng RAG sinh test case từ tài liệu đặc tả.',
            'Truy vết tự động FRS sang Jira đối chiếu mức độ khớp yêu cầu.',
            'Tích hợp đồng bộ qua Jira REST API, Codebeamer, n8n và Flowise.'
          ],
          tags: ['RAG', 'Jira REST API', 'Codebeamer', 'n8n', 'Flowise']
        },
        {
          id: 'exp-t4', panelId: 'exp-p4', tabLabel: 'On-premises',
          heading: 'Kiến trúc AI On-premises', stat: '14B local',
          svgAria: 'Kế hoạch hạ tầng GPU Linux chạy container suy luận Qwen2.5-14B và embedding Ollama',
          svgLines: [[110, 136], [260, 286], [412, 436]], packetStartX: 110,
          svgBoxes: [
            { x: 4, w: 106, label: 'QA Clients', highlight: false },
            { x: 136, w: 124, label: 'Ollama Docker', highlight: false },
            { x: 286, w: 126, label: 'Qwen2.5-14B', highlight: true },
            { x: 436, w: 100, label: 'Linux GPU', highlight: false }
          ],
          bullets: [
            'Lập kế hoạch hạ tầng GPU Linux vận hành AI nội bộ, giảm phụ thuộc cloud.',
            'Tách độc lập container phục vụ suy luận Qwen2.5-14B-Instruct.',
            'Triển khai riêng dịch vụ embedding nomic-embed-text qua Ollama và Docker.'
          ],
          tags: ['Qwen2.5-14B-Instruct', 'nomic-embed-text', 'Ollama', 'Docker', 'Linux GPU']
        }
      ]
    },
    projects: {
      heading: '2. Năm dự án AI & Web',
      lead: 'Mỗi dự án trình bày theo chuỗi Vấn đề, Cách làm, Kiến trúc, Kết quả đo và Giới hạn.',
      tabsAria: 'Chọn dự án để xem case study chi tiết',
      labels: {
        problem: 'Vấn đề',
        approach: 'Cách làm',
        arch: 'Sơ đồ kiến trúc',
        results: 'Kết quả',
        limits: 'Giới hạn và bước tiếp',
        stack: 'Stack',
        repoLink: 'Mã nguồn GitHub',
        demoLink: 'Mở Demo'
      },
      items: [
        {
          id: 'proj-t1', panelId: 'proj-p1',
          rowTitle: 'FluentLoop', rowMeta: '91,8% keep', rowMetaNum: true,
          heading: 'FluentLoop – Trợ lý luyện nói & ngữ pháp',
          problem: 'Người luyện nói tiếng Anh thiếu phản hồi ngữ pháp tức thì có bằng chứng nguồn và mô hình ngôn ngữ nhỏ dễ sửa làm sai lệch ý gốc.',
          approach: 'Ứng dụng Next.js chạy Whisper STT ngay trong trình duyệt, Agent Router nối Grammar RAG (grounding chặt, từ chối khi thiếu bằng chứng), Kokoro TTS + avatar; fine-tune Qwen3-1.7B qua Unsloth QLoRA trên bộ 807 / 267 / 43 (train/dev/blind-test, đã kiểm rò rỉ) cùng bộ test E2E, retrieval, adversarial và language-boundary.',
          svgAria: 'Kiến trúc FluentLoop: Browser Whisper qua Agent Router và Grammar RAG, Qwen3-1.7B QLoRA rồi Kokoro TTS',
          svgLines: [[118, 142], [268, 294], [418, 442]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Whisper STT', highlight: false },
            { x: 142, w: 126, label: 'Grammar RAG', highlight: false },
            { x: 294, w: 124, label: 'Qwen3-1.7B', highlight: true },
            { x: 442, w: 94, label: 'Kokoro TTS', highlight: false }
          ],
          results: [
            { value: '80,9%', label: 'Sửa đúng (exact match)' },
            { value: '90,0%', label: 'Đạt nới lỏng (relaxed)' },
            { value: '91,8%', label: 'Giữ nghĩa gốc (blind-test 43 ca)' }
          ],
          limits: 'Mở rộng dữ liệu hội thoại nhiều lượt tự nhiên và tối ưu thời gian nạp mô hình speech trên trình duyệt yếu.',
          tags: ['Next.js', 'Whisper STT', 'Grammar RAG', 'Unsloth QLoRA', 'Qwen3-1.7B', 'Kokoro TTS'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t2', panelId: 'proj-p2',
          rowTitle: 'Phone Store AI Sales Assistant', rowMeta: 'LangGraph', rowMetaNum: false,
          heading: 'Phone Store AI Sales Assistant',
          problem: 'Chatbot tư vấn điện thoại một lượt dễ mất ngữ cảnh so sánh giữa nhiều máy và hay suy đoán sai giá bán hoặc chính sách bảo hành.',
          approach: 'Dùng LangGraph điều phối hội thoại nhiều lượt kèm bộ nhớ hội thoại; cung cấp tool tìm kiếm, so sánh thông số, tra giá và tồn kho kết hợp RAG trên catalog và tài liệu chính sách.',
          svgAria: 'Kiến trúc LangGraph cho Phone Store: Intent Router, LangGraph State, Tool tìm/tra giá và Policy RAG',
          svgLines: [[118, 148], [274, 304], [418, 442]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Intent Router', highlight: false },
            { x: 148, w: 126, label: 'LangGraph State', highlight: true },
            { x: 304, w: 114, label: 'Catalog Tools', highlight: false },
            { x: 442, w: 94, label: 'Policy RAG', highlight: false }
          ],
          results: [
            { value: '[điền số đo]', label: 'Độ chính xác hội thoại nhiều lượt' },
            { value: '[điền số đo]', label: 'Tỷ lệ gọi đúng tool / trích nguồn' }
          ],
          limits: 'Chưa chuẩn hóa bộ test benchmark tự động cho các câu hỏi gài bẫy chính sách và nhiều phiên song song.',
          tags: ['LangGraph', 'Tool Calling', 'RAG', 'Conversation Memory', 'Python'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t3', panelId: 'proj-p3',
          rowTitle: 'TechStore Webshop', rowMeta: '11 module', rowMetaNum: true,
          heading: 'TechStore Webshop (Full-stack)',
          problem: 'Cửa hàng linh kiện PC cần giao diện mua sắm tích hợp công cụ chọn cấu hình PC Builder, trợ lý hỏi đáp và hệ thống quản trị đồng nhất.',
          approach: 'Phát triển frontend React 18 + TypeScript + Tailwind nối API Node.js + Express; hoàn thiện trang quản trị 11 module, PC Builder kiểm tra tương thích, chatbot và tự động hóa CI/CD qua GitHub Actions + Docker triển khai trên Render.',
          svgAria: 'Kiến trúc TechStore: React 18 + TypeScript qua Express API nối Admin 11 module và Docker CI/CD',
          svgLines: [[124, 154], [268, 298], [418, 442]], packetStartX: 124,
          svgBoxes: [
            { x: 4, w: 120, label: 'React 18 + TS', highlight: false },
            { x: 154, w: 114, label: 'Express API', highlight: false },
            { x: 298, w: 120, label: '11 Admin Tabs', highlight: true },
            { x: 442, w: 94, label: 'Docker Render', highlight: false }
          ],
          results: [
            { value: '11', label: 'Module quản trị vận hành' },
            { value: 'CI/CD', label: 'GitHub Actions + Docker lên Render' }
          ],
          limits: 'Cần bổ sung phân trang phía máy chủ cho bảng đơn hàng lớn và gắn giám sát thời gian phản hồi dịch vụ chatbot.',
          tags: ['React 18', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/NPAnhDuc/webshop',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t4', panelId: 'proj-p4',
          rowTitle: 'YOLO X-quang bàn tay', rowMeta: 'mAP [điền]', rowMetaNum: true,
          heading: 'YOLO phát hiện khớp ngón tay X-quang',
          problem: 'Các khớp ngón tay trên phim X-quang có kích thước nhỏ, dễ nhiễu mô mềm và chồng lấn vùng xương gây khó cho mô hình phát hiện chuẩn.',
          approach: 'Tiền xử lý ảnh X-quang bằng OpenCV để chuẩn hóa kích thước và tương phản cục bộ, huấn luyện mô hình YOLO nhận diện vùng khớp ngón tay và đánh giá trên tập held-out độc lập.',
          svgAria: 'Pipeline Vision: Ảnh X-quang qua tiền xử lý OpenCV vào mô hình YOLO và đánh giá held-out mAP',
          svgLines: [[114, 144], [262, 292], [414, 440]], packetStartX: 114,
          svgBoxes: [
            { x: 4, w: 110, label: 'Hand X-ray', highlight: false },
            { x: 144, w: 118, label: 'OpenCV Prep', highlight: false },
            { x: 292, w: 122, label: 'YOLO Detect', highlight: true },
            { x: 440, w: 96, label: 'Held-out mAP', highlight: false }
          ],
          results: [
            { value: 'mAP@0.5 = [điền]', label: 'Đo trên tập held-out' }
          ],
          limits: 'Cần bổ sung ảnh dự đoán kèm bounding box minh họa và thử nghiệm thêm trên ảnh X-quang từ nguồn thiết bị khác.',
          tags: ['YOLO', 'PyTorch', 'OpenCV'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t5', panelId: 'proj-p5',
          rowTitle: 'Phân loại võng mạc tiểu đường', rowMeta: '2×T4 GPU', rowMetaNum: true,
          heading: 'Phân loại võng mạc tiểu đường (5 lớp)',
          problem: 'Phân loại 5 mức độ bệnh lý võng mạc từ ảnh đáy mắt gặp mất cân bằng lớp nặng và khác biệt phân bố giữa các bộ dữ liệu bệnh viện.',
          approach: 'Gộp 5 bộ dữ liệu chuẩn (APTOS, DDR, IDRiD, EyePACS, Messidor); kết hợp Swin-T và ResNet50 theo cơ chế ensemble soft-voting, huấn luyện song song trên 2 GPU T4 qua DataParallel.',
          svgAria: 'Pipeline phân loại võng mạc: 5 bộ dữ liệu gộp vào Swin-T và ResNet50 (2xT4 DataParallel) rồi soft-voting ra 5 lớp',
          svgLines: [[118, 146], [278, 306], [426, 450]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: '5 Merged Sets', highlight: false },
            { x: 146, w: 132, label: 'Swin-T + ResNet', highlight: true },
            { x: 306, w: 120, label: '2xT4 Parallel', highlight: false },
            { x: 450, w: 86, label: 'Soft-Vote', highlight: false }
          ],
          results: [
            { value: '[Accuracy / QWK]', label: 'Chỉ số đánh giá đa lớp' },
            { value: '5 bộ', label: 'APTOS · DDR · IDRiD · EyePACS · Messidor' }
          ],
          limits: 'Cần bổ sung đánh giá domain shift riêng trên từng bộ dữ liệu độc lập và hiệu chuẩn ngưỡng xác suất lâm sàng.',
          tags: ['PyTorch', 'Swin-T', 'ResNet50', 'DataParallel', '2×T4 GPU'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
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
      lead: 'Internal LLM & RAG QA systems for automotive software engineering.',
      meta: [
        { label: 'Company', value: 'VinFast JSC', num: false },
        { label: 'Role', value: 'AI Engineer', num: false },
        { label: 'Period', value: '[MM/2026] - Present', num: true },
        { label: 'Users', value: '20 to 30 internal', num: true }
      ],
      tabsAria: 'Systems built at VinFast',
      tabs: [
        {
          id: 'exp-t1', panelId: 'exp-p1', tabLabel: 'Jira Duplicates',
          heading: 'Jira Duplicate Detection', stat: '~1,800 tickets',
          svgAria: 'Jira duplicate detection pipeline with cache, hybrid scoring, Qdrant and vLLM endpoint',
          svgLines: [[108, 134], [250, 276], [404, 430]], packetStartX: 108,
          svgBoxes: [
            { x: 4, w: 104, label: 'Jira MCP', highlight: false },
            { x: 134, w: 116, label: 'Cache & Retry', highlight: false },
            { x: 276, w: 128, label: '75/25 + ECU', highlight: true },
            { x: 430, w: 106, label: 'Qdrant / vLLM', highlight: false }
          ],
          bullets: [
            'Hybrid 75% semantic / 25% lexical scoring paired with ECU and vehicle-feature mismatch penalty rules.',
            'Migrated vector retrieval from ChromaDB to Qdrant across ~1,800 tickets.',
            'Added exponential retry backoff and embedding cache to cut duplicate API latency.',
            'Integrated internal OpenAI-compatible vLLM endpoint, Gemini fallback, and Jira MCP server.'
          ],
          tags: ['Qdrant', 'vLLM endpoint', 'Gemini fallback', 'Jira MCP', 'Embeddings']
        },
        {
          id: 'exp-t2', panelId: 'exp-p2', tabLabel: 'VIVI QA Agent',
          heading: 'QA Agent for VIVI', stat: '281 test cases',
          svgAria: 'VIVI QA pipeline running deterministic rules first, local Qwen3.5-4B semantics, and human review routing',
          svgLines: [[112, 138], [262, 288], [412, 436]], packetStartX: 112,
          svgBoxes: [
            { x: 4, w: 108, label: '281 Cases', highlight: false },
            { x: 138, w: 124, label: 'Rule Engine', highlight: false },
            { x: 288, w: 124, label: 'Qwen3.5-4B', highlight: true },
            { x: 436, w: 100, label: 'Human Review', highlight: false }
          ],
          bullets: [
            'Evaluated 281 test cases in the in-car assistant "Command" category.',
            'Runs deterministic validation rules first; local Qwen3.5-4B handles semantic judgment only.',
            'Outputs structured verdicts, reasoning, confidence scores, and Requirement IDs.',
            'Routes low-confidence evaluations automatically to human reviewers.'
          ],
          tags: ['Rule Engine', 'Qwen3.5-4B', 'Python', 'Human-in-the-loop']
        },
        {
          id: 'exp-t3', panelId: 'exp-p3', tabLabel: 'Validation & RAG',
          heading: 'Multi-File Validation & RAG', stat: '5 conflict types',
          svgAria: 'Parallel multi-Excel contradiction checks and FRS-to-Jira traceability via RAG, n8n and Flowise',
          svgLines: [[112, 138], [260, 286], [404, 428]], packetStartX: 112,
          svgBoxes: [
            { x: 4, w: 108, label: 'Multi-Excel', highlight: false },
            { x: 138, w: 122, label: '5 Rule Checks', highlight: false },
            { x: 286, w: 118, label: 'RAG Trace', highlight: true },
            { x: 428, w: 108, label: 'Jira / n8n', highlight: false }
          ],
          bullets: [
            'Parallel contradiction engine detecting 5 conflict categories across multiple Excel sheets.',
            'RAG pipeline generating test cases grounded in technical specification docs.',
            'Automated FRS-to-Jira traceability verification across engineering tickets.',
            'Orchestrated workflows with Jira REST API, Codebeamer, n8n, and Flowise.'
          ],
          tags: ['RAG', 'Jira REST API', 'Codebeamer', 'n8n', 'Flowise']
        },
        {
          id: 'exp-t4', panelId: 'exp-p4', tabLabel: 'On-Premises',
          heading: 'On-Premises AI Plan', stat: '14B local',
          svgAria: 'Linux GPU on-premises plan with containerized Qwen2.5-14B inference and Ollama embeddings',
          svgLines: [[110, 136], [260, 286], [412, 436]], packetStartX: 110,
          svgBoxes: [
            { x: 4, w: 106, label: 'QA Clients', highlight: false },
            { x: 136, w: 124, label: 'Ollama Docker', highlight: false },
            { x: 286, w: 126, label: 'Qwen2.5-14B', highlight: true },
            { x: 436, w: 100, label: 'Linux GPU', highlight: false }
          ],
          bullets: [
            'Planned local Linux GPU AI infrastructure to eliminate external cloud dependency.',
            'Isolated 14B inference (Qwen2.5-14B-Instruct) and embedding containers.',
            'Standardized local serving stack using nomic-embed-text, Ollama, and Docker.'
          ],
          tags: ['Qwen2.5-14B-Instruct', 'nomic-embed-text', 'Ollama', 'Docker', 'Linux GPU']
        }
      ]
    },
    projects: {
      heading: '2. Five AI & Web Case Studies',
      lead: 'Structured by Problem, Approach, Architecture, Measured Results, and Limits.',
      tabsAria: 'Select a project case study',
      labels: {
        problem: 'Problem',
        approach: 'Approach',
        arch: 'Architecture',
        results: 'Results',
        limits: 'Limits & Next Steps',
        stack: 'Stack',
        repoLink: 'GitHub Repo',
        demoLink: 'Live Demo'
      },
      items: [
        {
          id: 'proj-t1', panelId: 'proj-p1',
          rowTitle: 'FluentLoop', rowMeta: '91.8% keep', rowMetaNum: true,
          heading: 'FluentLoop – Speaking & Grammar Assistant',
          problem: 'English speaking learners lack immediate grammar feedback grounded in verified rules, while small LLMs easily distort original speaker intent.',
          approach: 'Built Next.js app with in-browser Whisper STT, Agent Router + grounded Grammar RAG (refuses when evidence is missing), Kokoro TTS + avatar; QLoRA fine-tuned Qwen3-1.7B via Unsloth on leak-checked 807 / 267 / 43 (train/dev/blind-test) split with E2E, retrieval, adversarial, and language-boundary tests.',
          svgAria: 'FluentLoop architecture: Browser Whisper through Agent + Grammar RAG, Qwen3-1.7B QLoRA, and Kokoro TTS',
          svgLines: [[118, 142], [268, 294], [418, 442]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Whisper STT', highlight: false },
            { x: 142, w: 126, label: 'Grammar RAG', highlight: false },
            { x: 294, w: 124, label: 'Qwen3-1.7B', highlight: true },
            { x: 442, w: 94, label: 'Kokoro TTS', highlight: false }
          ],
          results: [
            { value: '80.9%', label: 'Exact correction match' },
            { value: '90.0%', label: 'Relaxed match' },
            { value: '91.8%', label: 'Preservation accuracy (43 blind cases)' }
          ],
          limits: 'Expand multi-turn conversational grammar data and cut cold speech-model initialization time on low-end browsers.',
          tags: ['Next.js', 'Whisper STT', 'Grammar RAG', 'Unsloth QLoRA', 'Qwen3-1.7B', 'Kokoro TTS'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t2', panelId: 'proj-p2',
          rowTitle: 'Phone Store AI Sales Assistant', rowMeta: 'LangGraph', rowMetaNum: false,
          heading: 'Phone Store AI Sales Assistant',
          problem: 'Single-turn retail bots lose comparison context across phone models and hallucinate pricing or warranty terms.',
          approach: 'Orchestrated multi-turn conversation state using LangGraph with search, spec comparison, price/stock lookup tools backed by catalog + policy RAG and conversation memory.',
          svgAria: 'Phone Store LangGraph flow: Intent Router through LangGraph State to Catalog Tools and Policy RAG',
          svgLines: [[118, 148], [274, 304], [418, 442]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: 'Intent Router', highlight: false },
            { x: 148, w: 126, label: 'LangGraph State', highlight: true },
            { x: 304, w: 114, label: 'Catalog Tools', highlight: false },
            { x: 442, w: 94, label: 'Policy RAG', highlight: false }
          ],
          results: [
            { value: '[fill metric]', label: 'Multi-turn task accuracy' },
            { value: '[fill metric]', label: 'Tool / policy grounding rate' }
          ],
          limits: 'Needs an automated multi-turn adversarial evaluation suite to benchmark concurrent sessions and policy edge cases.',
          tags: ['LangGraph', 'Tool Calling', 'RAG', 'Conversation Memory', 'Python'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t3', panelId: 'proj-p3',
          rowTitle: 'TechStore Webshop', rowMeta: '11 modules', rowMetaNum: true,
          heading: 'TechStore Webshop (Full-Stack)',
          problem: 'PC hardware commerce requires compatibility checks in a PC Builder, an embedded AI assistant, and unified admin operations.',
          approach: 'Built React 18 + TypeScript + Tailwind storefront and 11-module admin portal over Node.js + Express backend with PC Builder, AI chatbot, and GitHub Actions + Docker CI/CD deploying to Render.',
          svgAria: 'TechStore architecture: React 18 + TS via Express API to 11 Admin Tabs and Docker CI/CD',
          svgLines: [[124, 154], [268, 298], [418, 442]], packetStartX: 124,
          svgBoxes: [
            { x: 4, w: 120, label: 'React 18 + TS', highlight: false },
            { x: 154, w: 114, label: 'Express API', highlight: false },
            { x: 298, w: 120, label: '11 Admin Tabs', highlight: true },
            { x: 442, w: 94, label: 'Docker Render', highlight: false }
          ],
          results: [
            { value: '11', label: 'Integrated admin portal modules' },
            { value: 'CI/CD', label: 'GitHub Actions + Docker to Render' }
          ],
          limits: 'Requires server-side pagination for large order ledgers and latency monitoring on embedded chatbot routes.',
          tags: ['React 18', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'Docker', 'GitHub Actions'],
          repoUrl: 'https://github.com/NPAnhDuc/webshop',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t4', panelId: 'proj-p4',
          rowTitle: 'Hand X-ray YOLO', rowMeta: 'mAP [fill]', rowMetaNum: true,
          heading: 'Hand X-ray Finger Joint Detection',
          problem: 'Finger joints in hand radiographs are small, low-contrast, and frequently overlap adjacent bone structures.',
          approach: 'Applied OpenCV contrast normalization and preprocessing, trained a YOLO detector for finger-joint localization, and evaluated on a held-out split.',
          svgAria: 'Vision flow: Hand X-ray through OpenCV Prep into YOLO Detect and Held-out mAP evaluation',
          svgLines: [[114, 144], [262, 292], [414, 440]], packetStartX: 114,
          svgBoxes: [
            { x: 4, w: 110, label: 'Hand X-ray', highlight: false },
            { x: 144, w: 118, label: 'OpenCV Prep', highlight: false },
            { x: 292, w: 122, label: 'YOLO Detect', highlight: true },
            { x: 440, w: 96, label: 'Held-out mAP', highlight: false }
          ],
          results: [
            { value: 'mAP@0.5 = [fill]', label: 'Held-out test set evaluation' }
          ],
          limits: 'Needs annotated prediction bounding-box previews and cross-device generalization checks.',
          tags: ['YOLO', 'PyTorch', 'OpenCV'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
        },
        {
          id: 'proj-t5', panelId: 'proj-p5',
          rowTitle: 'Diabetic Retinopathy Grading', rowMeta: '2×T4 GPU', rowMetaNum: true,
          heading: 'Diabetic Retinopathy Grading (5 Classes)',
          problem: 'Five-grade fundus screening suffers from heavy class imbalance and illumination domain shift across clinical cohorts.',
          approach: 'Merged 5 datasets (APTOS, DDR, IDRiD, EyePACS, Messidor); trained Swin-T + ResNet50 soft-voting ensemble across 2×T4 GPUs via DataParallel.',
          svgAria: 'Retinopathy pipeline: 5 Merged Sets into Swin-T + ResNet, 2xT4 DataParallel, and Soft-Voting',
          svgLines: [[118, 146], [278, 306], [426, 450]], packetStartX: 118,
          svgBoxes: [
            { x: 4, w: 114, label: '5 Merged Sets', highlight: false },
            { x: 146, w: 132, label: 'Swin-T + ResNet', highlight: true },
            { x: 306, w: 120, label: '2xT4 Parallel', highlight: false },
            { x: 450, w: 86, label: 'Soft-Vote', highlight: false }
          ],
          results: [
            { value: '[Accuracy / QWK]', label: 'Multi-grade held-out score' },
            { value: '5 sets', label: 'APTOS, DDR, IDRiD, EyePACS, Messidor' }
          ],
          limits: 'Requires out-of-distribution testing per clinical camera domain and probability calibration before deployment.',
          tags: ['PyTorch', 'Swin-T', 'ResNet50', 'DataParallel', '2×T4 GPU'],
          repoUrl: '',
          demoUrl: '',
          previewImg: ''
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
