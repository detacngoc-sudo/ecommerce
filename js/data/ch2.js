import { images } from '../images.js';

export const ch2 = {
  id: 'ch2',
  number: '2',
  title: 'Mô hình kinh doanh TMĐT',
  cover: images.sakuraFuji,
  sections: [
    {
      id: 'ch2-1-1',
      title: '2.1.1. Định nghĩa nền tảng',
      blocks: [
        {
          type: 'grid',
          cols: 3,
          items: [
            {
              title: 'Mô hình kinh doanh (Business model)',
              text: 'Tập hợp các hoạt động được lên kế hoạch nhằm tạo ra lợi nhuận trên thị trường (a set of planned activities designed to result in a profit in a marketplace).',
            },
            {
              title: 'Kế hoạch kinh doanh (Business plan)',
              text: 'Tài liệu mô tả chi tiết mô hình kinh doanh của một doanh nghiệp (a document that describes a firm\'s business model).',
            },
            {
              title: 'Mô hình kinh doanh TMĐT',
              text: 'Mô hình nhằm sử dụng và tận dụng các đặc tính độc đáo của Internet, Web và nền tảng di động (use and leverage the unique qualities of the Internet, the Web, and the mobile platform).',
            },
          ],
        },
      ],
    },
    {
      id: 'ch2-1-2',
      title: '2.1.2. 8 yếu tố cốt lõi của mô hình kinh doanh',
      blocks: [
        {
          type: 'table',
          headers: ['STT', 'Yếu tố cốt lõi', 'Định nghĩa & Nội dung chi tiết', 'Câu hỏi cốt lõi / Ví dụ'],
          rows: [
            ['1', 'Tuyên bố giá trị (Value proposition)', 'Cách sản phẩm/dịch vụ đáp ứng nhu cầu khách hàng: cá nhân hóa, tùy biến, tiện lợi, giảm chi phí tìm kiếm và giao hàng.', 'Tại sao khách hàng nên mua từ bạn? Amazon: lựa chọn vô song, giao nhanh, sách điện tử tải tức thì.'],
            ['2', 'Mô hình doanh thu (Revenue / Financial model)', 'Cách kiếm doanh thu, tạo lợi nhuận và tỷ suất sinh lời vượt trội trên vốn đầu tư (ROIC). Theo Porter (1985), có lợi nhuận thôi chưa đủ — phải vượt kênh đầu tư thay thế.', 'Bạn kiếm tiền bằng cách nào? Gồm 5 mô hình: Advertising, Subscription/Freemium, Transaction fee, Sales, Affiliate.'],
            ['3', 'Cơ hội thị trường (Market opportunity)', 'Tiềm năng doanh thu trong không gian thị trường (marketspace) mà công ty dự định tham gia.', 'Không gian thị trường nào bạn hướng tới và quy mô ra sao?'],
            ['4', 'Môi trường cạnh tranh (Competitive environment)', 'Các đối thủ trực tiếp và gián tiếp hoạt động trong cùng không gian thị trường.', 'Còn ai khác đang chiếm lĩnh thị trường này?'],
            ['5', 'Lợi thế cạnh tranh (Competitive advantage)', 'Đạt được khi sản xuất sản phẩm vượt trội hơn và/hoặc đưa ra thị trường với giá thấp hơn đối thủ.', 'Lợi thế đặc biệt nào bạn mang lại cho thị trường?'],
            ['6', 'Chiến lược thị trường (Market strategy)', 'Kế hoạch chi tiết vạch ra cách thâm nhập thị trường mới và thu hút khách hàng mới.', 'Bạn dự định quảng bá để thu hút đối tượng mục tiêu như thế nào?'],
            ['7', 'Phát triển tổ chức (Organizational development)', 'Cách công ty tổ chức công việc (cơ cấu phòng ban, tuyển dụng nhân sự theo từng giai đoạn tăng trưởng).', 'Những cấu trúc tổ chức nào cần có để thực thi kế hoạch?'],
            ['8', 'Đội ngũ quản lý (Management team)', 'Nhóm cá nhân dẫn dắt sự phát triển và mở rộng công ty (kinh nghiệm, năng lực lãnh đạo).', 'Kinh nghiệm và kỹ năng nào quan trọng đối với lãnh đạo?'],
          ],
        },
        {
          type: 'deepDive',
          title: 'Sự liên kết nhân quả giữa 8 yếu tố',
          paragraphs: [
            'Một mô hình TMĐT bền vững phải khép kín về logic: Tuyên bố giá trị (1) giải quyết nỗi đau thực tế trong Cơ hội thị trường (3) mà Môi trường cạnh tranh (4) chưa phục vụ tốt; Lợi thế cạnh tranh (5) giúp bảo vệ Tuyên bố giá trị; Chiến lược thị trường (6) đưa giá trị tới khách hàng để kích hoạt Mô hình doanh thu (2); và tất cả được vận hành bởi Phát triển tổ chức (7) cùng Đội ngũ quản lý (8).',
          ],
        },
      ],
    },
    {
      id: 'ch2-1-3',
      title: '2.1.3. Chi tiết 5 mô hình doanh thu TMĐT chính',
      blocks: [
        {
          type: 'steps',
          items: [
            '<strong>Mô hình quảng cáo (Advertising revenue model):</strong> Cung cấp nội dung/dịch vụ kèm diễn đàn quảng cáo và thu phí từ nhà quảng cáo. Lượng người xem và khả năng giữ chân (stickiness) quyết định giá quảng cáo. Ví dụ: Yahoo, Google, Facebook.',
            '<strong>Mô hình thuê bao (Subscription revenue model):</strong> Thu phí định kỳ để truy cập toàn bộ hoặc một phần nội dung/dịch vụ. Thường kết hợp chiến lược <strong>Freemium</strong> (miễn phí tính năng cơ bản, thu phí tính năng cao cấp). Ví dụ: Netflix, Spotify, báo điện tử trả phí.',
            '<strong>Mô hình phí giao dịch (Transaction fee model):</strong> Thu phí cho việc cho phép hoặc thực hiện giao dịch giữa người mua và người bán. Ví dụ: eBay, Uber (hoa hồng ~25%/chuyến), sàn chứng khoán trực tuyến.',
            '<strong>Mô hình bán hàng (Sales revenue model):</strong> Thu doanh thu trực tiếp bằng cách bán hàng hóa, thông tin hoặc dịch vụ. Ví dụ: Amazon, Apple Store online, Tiki Trading.',
            '<strong>Mô hình tiếp thị liên kết (Affiliate revenue model):</strong> Dẫn dắt hoạt động kinh doanh đến đối tác liên kết (affiliate) và nhận phí giới thiệu hoặc % doanh thu khi phát sinh giao dịch.',
          ],
        },
      ],
    },
    {
      id: 'ch2-1-4',
      title: '2.1.4. Huy động vốn & Khó khăn khi phân loại',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Huy động vốn cho startup TMĐT',
              text: 'Nguồn truyền thống gồm vốn tự có, vườn ươm (incubator), quỹ đầu tư mạo hiểm (venture capital), nhà đầu tư thiên thần. Xu hướng hiện đại phát triển mạnh là gọi vốn cộng đồng (Crowdfunding).',
            },
            {
              title: 'Khó khăn khi phân loại mô hình',
              text: 'Không có cách phân loại duy nhất tuyệt đối: e-tailer (B2C) và e-distributor (B2B) rất giống nhau, chỉ khác đối tượng khách hàng. Mobile, Social và Local e-commerce KHÔNG phải mô hình kinh doanh riêng biệt mà là nền tảng công nghệ/phân ngành nhỏ.',
            },
          ],
        },
        {
          type: 'case',
          image: images.ecommerceBox,
          title: 'Đa mô hình (Multiple business models) — Trường hợp Amazon',
          text: 'Các công ty lớn vận hành đồng thời nhiều mô hình để tận dụng thương hiệu và hạ tầng. Amazon vừa là nhà bán lẻ trực tuyến (e-tailer), vừa là nhà cung cấp nội dung (content provider — Prime Video, Kindle), nhà kiến tạo thị trường (market creator — Marketplace), và nhà cung cấp hạ tầng điện toán đám mây (AWS).',
        },
      ],
    },
    {
      id: 'ch2-1-5',
      title: '2.1.5. Các đơn vị hỗ trợ hạ tầng TMĐT',
      blocks: [
        {
          type: 'table',
          headers: ['Nhóm hạ tầng (Infrastructure Players)', 'Doanh nghiệp tiêu biểu'],
          rows: [
            ['Phần cứng — Máy chủ Web (Hardware: Web Servers)', 'HP, Dell, Lenovo'],
            ['Phần mềm máy chủ Web (Software: Web Server Software)', 'Microsoft, IBM/Red Hat, Oracle'],
            ['Nhà cung cấp đám mây (Cloud Providers)', 'Amazon Web Services (AWS), Microsoft Azure, IBM Cloud, Google Cloud Platform'],
            ['Dịch vụ lưu trữ (Hosting Services)', 'Liquid Web, WebIntellects, 1&1 Ionos, HostGator, Hostway'],
            ['Đăng ký tên miền (Domain Name Registration)', 'GoDaddy, Network Solutions, Dotster'],
            ['Mạng phân phối nội dung (CDN)', 'Akamai, Limelight Networks, Amazon CloudFront'],
          ],
        },
      ],
    },
    {
      id: 'ch2-2',
      title: '2.2. 7 mô hình kinh doanh B2C chính & Chuyên sâu',
      blocks: [
        {
          type: 'table',
          headers: ['STT', 'Mô hình', 'Bản chất & Đặc điểm', 'Ví dụ thực tiễn', 'Doanh thu chính'],
          rows: [
            ['1', 'E-tailer (Nhà bán lẻ trực tuyến)', 'Phiên bản online của cửa hàng bán lẻ. Gồm Virtual merchant, Bricks-and-clicks, Catalog merchant, Manufacturer-direct.', 'Amazon, Blue Nile, Walmart, Barnes & Noble, REI, Staples', 'Bán hàng (Sales)'],
            ['2', 'Community Provider (Cung cấp cộng đồng)', 'Môi trường trực tuyến cho người cùng sở thích giao lưu, chia sẻ. Gồm B2E, B2B, P2P và B2C.', 'Facebook, LinkedIn, cộng đồng chuyên môn', 'Quảng cáo, giới thiệu, thuê bao'],
            ['3', 'Content Provider (Cung cấp nội dung)', 'Phân phối thông tin và giải trí kỹ thuật số (tin tức, nhạc, video, ảnh, nghệ thuật) qua Web/App.', 'Spotify, Netflix, báo điện tử', 'Thuê bao, quảng cáo, affiliate'],
            ['4', 'Portal (Cổng thông tin)', 'Công cụ tìm kiếm mạnh kèm nội dung/dịch vụ tích hợp. Gồm tổng hợp (General) và chuyên ngành (Vortal).', 'Google, Yahoo', 'Quảng cáo, thuê bao, phí giao dịch'],
            ['5', 'Transaction Broker (Môi giới giao dịch)', 'Xử lý giao dịch online (chứng khoán, du lịch, việc làm), tiết kiệm thời gian và chi phí.', 'Expedia, Skyscanner, Monster, Wotif, IG', 'Phí giao dịch (Transaction fees)'],
            ['6', 'Market Creator (Kiến tạo thị trường)', 'Nền tảng số kết nối trực tiếp bên mua và bên bán. Lưu ý: kinh tế chia sẻ (Uber, Airbnb) là trung gian thu hoa hồng, không phải P2P thuần túy.', 'eBay, Alibaba, Uber, Airbnb', 'Phí giao dịch, hoa hồng'],
            ['7', 'Service Provider (Cung cấp dịch vụ)', 'Cung cấp dịch vụ số (tri thức, tư vấn chuyên môn, phần mềm đám mây) thay vì hàng vật lý.', 'Crunch.co.uk, Lawbite.co.uk, Envoy Global', 'Phí dịch vụ, thuê bao, Freemium'],
          ],
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Hiệu ứng cái đuôi dài (Long Tail effect)',
              text: 'Chi phí lưu kho số gần bằng 0 kết hợp tìm kiếm và thuật toán gợi ý giúp nhà bán lẻ (Amazon với hàng triệu đầu sách giá <= 2,99 USD) khai thác doanh thu lớn từ vô số sản phẩm ngách ít người mua, song song với 20% sản phẩm phổ thông tạo ra 80% doanh thu.',
            },
            {
              title: 'Đấu giá trực tuyến (Online Auctions — eBay)',
              text: 'Thu tiền từ mọi giai đoạn: phí niêm yết (listing fees), phí giao dịch trên giá bán thành công, phí thanh toán và phí hiển thị nổi bật. Rủi ro cần kiểm soát: bán dưới giá trị thị trường, khách không thanh toán, đặt giá ảo (false bidding) và thông đồng giá (bid rigging).',
            },
          ],
        },
      ],
    },
    {
      id: 'ch2-3',
      title: '2.3. Các mô hình kinh doanh B2B chính',
      blocks: [
        {
          type: 'subHeading',
          text: '2.3.1. Phân loại theo Laudon & Traver',
        },
        {
          type: 'table',
          headers: ['Nhóm lớn', 'Mô hình cụ thể', 'Ví dụ', 'Cơ chế hoạt động', 'Mô hình doanh thu'],
          rows: [
            ['Net Marketplace', 'E-distributor (Phân phối điện tử)', 'W.W. Grainger, Amazon Business, McMaster-Carr, NeweggBusiness', 'Kho bán sỉ online thuộc sở hữu 1 doanh nghiệp; cung cấp vật tư MRO và đầu vào gián tiếp. Grainger đạt 5,6 tỷ USD doanh thu TMĐT tại Mỹ năm 2019 (64% tổng doanh số Mỹ).', 'Bán hàng hóa (Sales of goods)'],
            ['Net Marketplace', 'E-procurement (Thu mua điện tử)', 'Ariba Supplier Network, Proactis', 'Đơn vị độc lập tạo thị trường số nơi hàng trăm nhà cung cấp và bên mua giao dịch đầu vào gián tiếp theo hợp đồng dài hạn hoặc mua ngay (spot sourcing).', 'Phí tạo lập thị trường, quản lý chuỗi cung ứng'],
            ['Net Marketplace', 'Exchange (Sàn giao dịch)', 'Go2Paper', 'Sàn theo chiều dọc (vertical) độc lập, trao đổi nguyên vật liệu đầu vào trực tiếp (direct inputs) cho 1 ngành sản xuất.', 'Phí và hoa hồng mỗi giao dịch'],
            ['Net Marketplace', 'Industry Consortium (Liên minh ngành)', 'The Seam, SupplyOn', 'Thị trường ngành dọc do các doanh nghiệp lớn cùng ngành liên minh sở hữu, mở cho nhà cung ứng tuyển chọn khắt khe.', 'Phí thành viên và hoa hồng giao dịch'],
            ['Private Industrial Network', 'Mạng công nghiệp tư nhân', 'Walmart, Procter & Gamble (P&G)', 'Mạng khép kín do 1 tập đoàn thiết lập để điều phối chuỗi cung ứng và chia sẻ dữ liệu chiến lược với đối tác chủ chốt.', 'Tối ưu chi phí sản xuất & phân phối (chủ tự đài thọ)'],
          ],
        },
        {
          type: 'subHeading',
          text: '2.3.2. Phân loại B2B theo hướng giao dịch',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            { title: 'Sell-side B2B (Phía bán)', text: 'Một người bán (Seller) thiết lập nền tảng cung ứng giải pháp/hàng hóa cho nhiều doanh nghiệp mua (Company A, B, C, D).' },
            { title: 'Buy-side B2B (Phía mua)', text: 'Một người mua lớn (Buyer) vận hành hệ thống thu mua từ tập hợp nhiều nhà cung cấp đối ứng (Company A, B, C, D).' },
            { title: 'Electronic Exchange (Sàn giao dịch điện tử)', text: 'Trung gian (An exchange) kết nối nhiều Sellers với nhiều Buyers, tích hợp thanh toán, kho vận, xác thực. Ví dụ: Kompass (vn.kompass.com) — danh bạ B2B toàn cầu hơn 34,86 triệu doanh nghiệp tại 65 quốc gia (Analyse – Target – Attract).' },
            { title: 'Collaborative Commerce (Thương mại cộng tác)', text: 'Hub Manager làm hạt nhân gắn kết trao đổi dữ liệu, R&D và thiết kế giữa Buyers, Sellers, hiệp hội ngành, trường đại học, cộng đồng và chính phủ.' },
          ],
        },
      ],
    },
    {
      id: 'ch2-4',
      title: '2.4. Mô hình TMĐT theo Nghị định 52/2013/NĐ-CP',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Nhóm A: Website TMĐT bán hàng',
              text: 'Do chính thương nhân, tổ chức, cá nhân thiết lập để bán hàng/cung ứng dịch vụ của mình: (1) Website bán lẻ trực tuyến (E-tailer website); (2) Website cung ứng dịch vụ trực tuyến (Service provider website).',
            },
            {
              title: 'Nhóm B: Website cung cấp dịch vụ TMĐT',
              text: 'Hạ tầng trung gian cho đối tác khác tham gia xúc tiến và bán hàng: (1) Sàn giao dịch TMĐT (E-marketplace); (2) Website khuyến mại trực tuyến (bán voucher/phiếu mua hàng theo hợp đồng đại lý); (3) Website đấu giá trực tuyến (Online auction websites).',
            },
          ],
        },
        {
          type: 'deepDive',
          title: 'Nghĩa vụ pháp lý phân biệt giữa Nhóm A và Nhóm B',
          paragraphs: [
            'Tại Việt Nam, website bán hàng (Nhóm A) thực hiện thủ tục Thông báo với Bộ Công Thương (logo xanh). Website cung cấp dịch vụ TMĐT (Nhóm B — sàn giao dịch, khuyến mại, đấu giá trực tuyến) phải thực hiện thủ tục Đăng ký phức tạp hơn (logo đỏ) do liên quan đến quyền lợi của nhiều thương nhân thứ ba và rủi ro tranh chấp giao dịch.',
          ],
        },
      ],
    },
    {
      id: 'ch2-5',
      title: '2.5. Tác động đến Chiến lược, Cấu trúc và Quy trình',
      blocks: [
        {
          type: 'subHeading',
          text: '2.5.1. 5 áp lực cạnh tranh của Michael Porter',
        },
        {
          type: 'diagram',
          diagramId: 'porter5',
        },
        {
          type: 'subHeading',
          text: '2.5.2. Tác động từ 8 đặc tính công nghệ TMĐT',
        },
        {
          type: 'table',
          headers: ['Đặc tính công nghệ', 'Tác động đến môi trường kinh doanh'],
          rows: [
            ['Tính phổ cập (Ubiquity)', 'Mở rộng tiếp cận 24/7; giảm chi phí giao dịch, nâng hiệu quả chuỗi cung ứng; tạo trải nghiệm khác biệt.'],
            ['Phạm vi toàn cầu (Global reach)', 'Xóa bỏ rào cản địa lý; tối ưu chi phí quy mô lớn; đặt doanh nghiệp vào cạnh tranh toàn cầu.'],
            ['Tiêu chuẩn toàn cầu (Universal standards)', 'Hạ chi phí liên lạc và vận hành máy chủ; loại bỏ xung đột phần mềm; thúc đẩy kinh doanh đa ngành.'],
            ['Tính phong phú (Richness)', 'Kết hợp văn bản, video, âm thanh tư vấn trực quan; giảm phụ thuộc đội ngũ tư vấn trực tiếp.'],
            ['Tính tương tác (Interactivity)', 'Kênh hai chiều thời gian thực; giảm đe dọa sản phẩm thay thế nhờ cấu hình theo nhu cầu cá nhân.'],
            ['Mật độ thông tin (Information density)', 'Minh bạch hóa giá và chi phí; chuyển cán cân thương lượng sang khách hàng; giảm chi phí xử lý dữ liệu.'],
            ['Cá nhân hóa / Tùy biến', 'Định hình thông điệp và sản phẩm riêng biệt; củng cố lòng trung thành và tăng rào cản rút lui.'],
            ['Công nghệ xã hội (Social technologies)', 'Chuyển quyền sáng tạo và khuếch trương nội dung sang người tiêu dùng; sản xuất nội dung phi tập trung.'],
          ],
        },
        {
          type: 'subHeading',
          text: '2.5.3–2.5.5. Chuỗi giá trị, Mạng lưới giá trị & Công nghệ đột phá',
        },
        {
          type: 'list',
          items: [
            '<strong>Chuỗi giá trị ngành (Industry Value Chains):</strong> Suppliers → Manufacturers (SCM) → Distributors (IMS) → Retailers (ECR) → Customers, hỗ trợ bởi Transporters (TMS). TMĐT cắt giảm ma sát, mở ra Kênh phân phối trực tiếp thay thế (Alternative Direct Channels) giúp sản xuất bán thẳng người tiêu dùng.',
            '<strong>Chuỗi giá trị doanh nghiệp (Firm Value Chains):</strong> Gồm 5 hoạt động cơ bản (Primary): (1) Hậu cần đầu vào (Inbound logistics), (2) Vận hành/Sản xuất (Operations), (3) Hậu cần đầu ra (Outbound logistics), (4) Bán hàng & Tiếp thị (Sales & marketing), (5) Dịch vụ khách hàng (After sales service); bên cạnh hoạt động hỗ trợ (Nhân lực, R&D, Mua sắm, Hạ tầng tổ chức).',
            '<strong>Chiến lược kinh doanh (Business strategy):</strong> Khác biệt hóa (Differentiation), Dẫn đầu chi phí (Cost advantage), Mở rộng toàn cầu (Global), Tập trung ngách (Focus).',
            '<strong>Mạng lưới giá trị (Firm value webs):</strong> Hệ sinh thái đối tác số hóa linh hoạt kết nối chuỗi cung ứng, vận tải, tài chính và khách hàng theo thời gian thực.',
            '<strong>Công nghệ đột phá (Disruptive) vs. duy trì (Sustaining):</strong> Disruptive làm thay đổi cấu trúc nền tảng và khai tử mô hình cũ; Sustaining chỉ cải thiện hiệu năng sản phẩm hiện có.',
          ],
        },
      ],
    },
  ],
};
