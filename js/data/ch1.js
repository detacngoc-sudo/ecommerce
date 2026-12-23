import { images } from '../images.js';

export const ch1 = {
  id: 'ch1',
  number: '1',
  title: 'Tổng quan về Thương mại điện tử',
  cover: images.heroSakura,
  sections: [
    {
      id: 'ch1-1-1',
      title: '1.1.1. Định nghĩa về Thương mại điện tử',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Laudon & Traver (2022) — Thực tiễn',
              text: 'Sử dụng Internet để thực hiện các giao dịch kinh doanh (Use of Internet to transact business), bao gồm Web, trình duyệt di động (mobile browsers) và ứng dụng di động (apps).',
            },
            {
              title: 'Laudon & Traver (2022) — Học thuật',
              text: 'Các giao dịch thương mại được số hóa giữa và trong các tổ chức cũng như cá nhân (digitally enabled commercial transactions between and among organizations and individuals).',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'scale',
          title: 'Nghị định 52/2013/NĐ-CP — Khoản 1, Điều 3',
          text: '"Hoạt động thương mại điện tử là việc tiến hành một phần hoặc toàn bộ quy trình của hoạt động thương mại bằng phương tiện điện tử có kết nối với mạng Internet, mạng viễn thông di động hoặc các mạng mở khác."',
        },
        {
          type: 'callout',
          variant: 'rose',
          icon: 'book',
          title: 'Luật Thương mại Việt Nam — Khoản 1, Điều 3',
          text: '"Hoạt động thương mại là hoạt động nhằm mục đích sinh lợi, bao gồm mua bán hàng hóa, cung ứng dịch vụ, đầu tư, xúc tiến thương mại và các hoạt động nhằm mục đích sinh lợi khác."',
        },
        {
          type: 'case',
          image: images.coffeeShop,
          title: 'ShopeeFood & Giao dịch lai (Online + Offline)',
          text: 'Một giao dịch không nhất thiết diễn ra 100% trên mạng mới là TMĐT. Chỉ cần một khâu (tìm kiếm, đặt hàng, ký hợp đồng, thanh toán hoặc giao nhận) thực hiện qua phương tiện điện tử có kết nối mạng vì mục đích sinh lợi đã cấu thành TMĐT. Khách hàng đặt trà sữa qua ứng dụng ShopeeFood (online) và trả tiền mặt khi nhận hàng (offline) vẫn là giao dịch TMĐT.',
        },
        {
          type: 'deepDive',
          title: 'Phân tích chuyên sâu: Ba điều kiện cấu thành TMĐT theo pháp luật Việt Nam',
          paragraphs: [
            'Khi xét một hành vi có phải hoạt động TMĐT theo Nghị định 52/2013/NĐ-CP hay không, cần kiểm tra đủ 3 yếu tố: (1) Có bản chất là hoạt động thương mại nhằm mục đích sinh lợi (không phải trao đổi phi lợi nhuận giữa bạn bè hay cơ quan nhà nước thực thi công vụ); (2) Có ít nhất một công đoạn trong chuỗi giao dịch (quảng cáo, đặt hàng, giao kết hợp đồng, thanh toán hoặc giao hàng) dùng phương tiện điện tử; (3) Phương tiện đó phải kết nối mạng mở (Internet, 3G/4G/5G), phân biệt với mạng kín nội bộ không mở.',
            'Theo Laudon & Traver, từ "commercial transactions" nhấn mạnh sự chuyển giao giá trị (thường là tiền tệ) vượt qua ranh giới cá nhân/tổ chức; còn "digitally enabled" nhấn mạnh nền tảng kỹ thuật số là chất xúc tác tạo ra giao dịch đó.',
          ],
        },
      ],
    },
    {
      id: 'ch1-1-2',
      title: '1.1.2. Các nền tảng mạng viễn thông',
      blocks: [
        {
          type: 'chips',
          items: [
            'Telephone networks (Mạng điện thoại)',
            'Television networks (Mạng truyền hình)',
            'Intranet (Mạng nội bộ)',
            'Extranet (Mạng ngoại bộ)',
            'Internet (Mạng toàn cầu)',
            '3G / 4G / 5G & thế hệ tiếp theo',
          ],
        },
        {
          type: 'diagram',
          diagramId: 'chaffey-rings',
        },
        {
          type: 'list',
          items: [
            '<strong>Intranet (Mạng nội bộ — Lõi trong cùng):</strong> Dành riêng cho nội bộ doanh nghiệp (Company only), thường do bộ phận IT quản trị nhằm chia sẻ dữ liệu nhân sự, quy trình vận hành và tài liệu tác nghiệp nội bộ.',
            '<strong>Extranet (Mạng ngoại bộ — Lớp giữa):</strong> Cung cấp quyền truy cập có kiểm soát cho đối tác chiến lược bên ngoài như nhà cung cấp, khách hàng doanh nghiệp, cộng tác viên (Suppliers, customers, collaborators), phục vụ thu mua và marketing (Purchasing/marketing).',
            '<strong>Internet (Mạng toàn cầu — Lớp ngoài cùng):</strong> Kết nối mở với toàn thế giới (The world), nơi doanh nghiệp xúc tiến thương mại, truyền thông thương hiệu và bán lẻ trực tiếp tới công chúng.',
          ],
        },
        {
          type: 'deepDive',
          title: 'So sánh bảo mật và phân quyền giữa Intranet, Extranet và Internet',
          paragraphs: [
            'Intranet được bảo vệ bởi tường lửa nội bộ và xác thực nhân viên (SSO/VPN), ngăn người ngoài truy cập dữ liệu nhạy cảm như bảng lương hay công thức sản xuất. Extranet mở một "cửa ngõ có kiểm soát" (thường dùng tài khoản đối tác hoặc VPN site-to-site) để nhà cung cấp xem mức tồn kho và gửi hóa đơn tự động. Internet hoàn toàn công khai, dựa trên giao thức mở TCP/IP và bảo mật kênh truyền qua HTTPS/TLS.',
          ],
        },
      ],
    },
    {
      id: 'ch1-1-3',
      title: '1.1.3. Sản phẩm trong Thương mại điện tử',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Hàng hóa truyền thống / hữu hình (Physical goods)',
              text: 'Sản phẩm vật lý như quần áo, sách in, thiết bị điện tử, gia dụng. Đặt mua trực tuyến nhưng phải đóng gói và vận chuyển vật lý tới tay người mua.',
            },
            {
              title: 'Hàng hóa số (Digital goods)',
              text: 'Tồn tại dưới dạng bit dữ liệu, số hóa hoàn toàn và tải trực tiếp qua mạng với chi phí biên gần bằng 0: sách điện tử Kindle, sách nói Audible, tệp âm thanh MP3, phần mềm máy tính, video kỹ thuật số.',
            },
          ],
        },
        {
          type: 'case',
          image: images.globalTrade,
          title: 'Cao Sao Vàng ("Golden Star" Balsam 4G) trên Amazon.com',
          text: 'Sản phẩm vật lý quy mô nhỏ của Việt Nam niêm yết bán xuyên biên giới trên Amazon.com với giá 3,99 USD + 4,49 USD phí vận chuyển. Trường hợp này chứng minh hàng hóa truyền thống vẫn có thể tiếp cận thị trường toàn cầu nhờ TMĐT xuyên biên giới.',
        },
        {
          type: 'case',
          image: images.digitalBooks,
          title: 'Dịch vụ số & Hàng hóa số (Kindle, Audible, E-learning, Streaming)',
          text: 'Nhóm Dịch vụ bao gồm đặt phòng khách sạn, vé máy bay, đào tạo từ xa (E-learning), tư vấn y tế/pháp lý trực tuyến, dịch vụ tài chính – ngân hàng số và phát trực tuyến (streaming). Với hàng hóa số, chi phí sản xuất bản đầu tiên cao nhưng chi phí sao chép và phân phối thêm một bản mới gần như bằng 0.',
        },
        {
          type: 'deepDive',
          title: 'Đặc thù kinh tế học của hàng hóa số',
          paragraphs: [
            'Hàng hóa số có 3 đặc tính kinh tế nổi bật: (1) Không hao mòn khi sử dụng (một bản nhạc nghe 10.000 lần vẫn giữ nguyên chất lượng); (2) Chi phí biên sản xuất và giao nhận gần bằng 0 (Marginal cost ≈ 0), cho phép doanh nghiệp áp dụng mô hình Freemium, Bundling hoặc bán theo gói thuê bao; (3) Nguy cơ sao chép trái phép cao, đòi hỏi cơ chế quản lý bản quyền số (DRM) và mô hình truy cập thay vì sở hữu tệp gốc.',
          ],
        },
      ],
    },
    {
      id: 'ch1-1-4',
      title: '1.1.4. Mô hình MSDP và IMBSA',
      blocks: [
        {
          type: 'subHeading',
          text: 'A. Mô hình ngang MSDP (The Horizontal Model of E-commerce)',
        },
        {
          type: 'diagram',
          diagramId: 'msdp',
        },
        {
          type: 'steps',
          items: [
            '<strong>M — Marketing, Research, Advertising:</strong> Tiếp thị, nghiên cứu thị trường, quảng cáo. Sử dụng website giới thiệu sản phẩm (Brochureware), tối ưu hóa công cụ tìm kiếm (SEO) và mạng quảng cáo số.',
            '<strong>S — Sale / Contract:</strong> Bán hàng / Hợp đồng. Hệ thống website tích hợp giỏ hàng, hoàn tất đơn và chữ ký điện tử.',
            '<strong>D — Delivery:</strong> Giao nhận. Phân phối hàng hóa số (Digital delivery) qua tải tệp trực tuyến hoặc tích hợp phần mềm quản lý vận tải, kết nối nhà xe/đơn vị logistics (link with suppliers).',
            '<strong>P — Payment:</strong> Thanh toán. Thanh toán điện tử (E-payment) hoặc tích hợp cổng thanh toán bên thứ ba (thẻ ngân hàng, cổng trung gian, ví điện tử).',
          ],
        },
        {
          type: 'subHeading',
          text: 'B. Mô hình IMBSA (Cấu trúc TMĐT toàn cầu theo UNCTAD)',
        },
        {
          type: 'diagram',
          diagramId: 'imbsa',
        },
        {
          type: 'table',
          headers: ['Tầng (Layer)', 'Trọng tâm (Focus)', 'Đơn vị dẫn dắt (Leaders)', 'Đơn vị hỗ trợ (Helpers)'],
          rows: [
            ['5. Applications (Ứng dụng)', 'Triển khai thực tế (B2C, B2B, B2G), xây dựng hệ thống website TMĐT an toàn', 'Doanh nghiệp (B2C, B2B), Chính phủ (B2G)', 'ITC, UNCTAD, UNDP, World Bank (InfoDev)'],
            ['4. Sectoral rules (Quy tắc ngành)', 'Tiêu chuẩn, hướng dẫn, chính sách riêng biệt của từng ngành kinh tế', 'Hiệp hội ngành hàng, WTO, tổ chức chuyên ngành quốc tế', 'UNCTAD, WB, UNDP, OECD, ICC'],
            ['3. Basic rules (Quy tắc cơ bản)', 'Quy định pháp lý nền tảng, sở hữu trí tuệ, quản trị tên miền', 'WTO, WIPO, UNCITRAL, ICANN', 'UNCTAD, OECD, GBA, GIIC'],
            ['2. Messages (Thông điệp / Chuẩn dữ liệu)', 'Chuẩn hóa định dạng trao đổi thông tin, giao thức mạng', 'ISO, ITU, ISOC, UNECE/CEFACT, W3C', 'UNCTAD, cơ quan tiêu chuẩn quốc gia'],
            ['1. Infrastructure (Hạ tầng)', 'Hạ tầng viễn thông, mạng vật lý và thiết bị phần cứng', 'ITU, World Bank, khối viễn thông tư nhân, chính phủ', 'UNCTAD'],
          ],
        },
        {
          type: 'deepDive',
          title: 'Mối quan hệ phụ thuộc giữa 5 tầng IMBSA',
          paragraphs: [
            'IMBSA được xây từ dưới lên như nền móng tòa nhà: Tầng 1 (Hạ tầng cáp quang, 5G, máy chủ) quyết định tốc độ và độ phủ; Tầng 2 (TCP/IP, HTML, XML, EDI) giúp máy tính toàn cầu nói cùng một ngôn ngữ; Tầng 3 (UNCITRAL, WIPO, ICANN) đảm bảo hợp đồng điện tử, bản quyền và tên miền được công nhận; Tầng 4 xử lý quy tắc đặc thù từng ngành (ví dụ chuẩn bảo mật thẻ PCI-DSS cho tài chính, IATA cho hàng không); chỉ khi 4 tầng dưới vững, Tầng 5 (sàn Shopee, hệ thống B2B, cổng dịch vụ công) mới vận hành an toàn.',
          ],
        },
      ],
    },
    {
      id: 'ch1-1-5',
      title: '1.1.5. Phân biệt E-commerce và E-business',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Quan điểm Dave Chaffey',
              text: 'Có 3 cách nhìn: (a) Giao thoa một phần; (b) Đồng nhất; (c) TMĐT là tập con của Kinh doanh điện tử (được công nhận rộng rãi nhất). E-commerce trao đổi với external stakeholders; E-business bao trùm cả nội bộ (within the organization) lẫn bên ngoài.',
            },
            {
              title: 'Quan điểm Laudon & Traver',
              text: 'E-business là số hóa quy trình nội bộ trong ranh giới doanh nghiệp (within a firm) gắn với ERP, SCM nội bộ, CRM lưu trữ nội bộ. E-commerce là giao dịch vượt qua ranh giới tổ chức (cross firm boundaries) để trao đổi giá trị thương mại.',
            },
          ],
        },
        {
          type: 'table',
          headers: ['Khái niệm', 'Phạm vi hoạt động', 'Đối tượng chính', 'Hệ thống tiêu biểu'],
          rows: [
            ['Buy-side e-commerce', 'Mua sắm nguyên nhiên vật liệu, dịch vụ đầu vào', 'Nhà cung ứng (Suppliers)', 'Extranet, hệ thống thu mua B2B'],
            ['Sell-side e-commerce', 'Bán sản phẩm, phân phối dịch vụ đầu ra', 'Người mua trung gian hoặc người tiêu dùng cuối (Customers)', 'Website bán hàng, App, sàn TMĐT'],
            ['E-business', 'Liên kết toàn diện Buy-side, Sell-side và quy trình nội bộ', 'Nhân viên nội bộ, nhà cung cấp, khách hàng, đối tác', 'Intranet, ERP, SCM, CRM'],
          ],
        },
        {
          type: 'deepDive',
          title: 'Mẹo ghi nhớ nhanh trong thực tế',
          paragraphs: [
            'Mọi hoạt động làm tăng tốc sản xuất, chấm công tự động, quản trị nhân sự số hay lưu trữ kho trong công ty đều là E-business (chưa chắc tạo giao dịch mua bán ra bên ngoài). Khi có giao dịch trao đổi giá trị qua mạng với khách hàng hoặc nhà cung cấp thì đó là E-commerce.',
          ],
        },
      ],
    },
    {
      id: 'ch1-1-6',
      title: '1.1.6. Các loại hình tổ chức TMĐT',
      blocks: [
        {
          type: 'subHeading',
          text: 'Phân loại theo mức độ hiện diện vật lý',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            {
              title: 'Brick-and-mortar (Truyền thống)',
              text: 'Chỉ vận hành tại điểm bán vật lý (physical/offline), không có kênh mua bán kỹ thuật số.',
            },
            {
              title: 'Virtual / Pure-play (Thuần trực tuyến)',
              text: 'Toàn bộ tiếp cận và bán hàng diễn ra trên nền tảng số (digital/online), không có cửa hàng vật lý: Shopee, Tiki, Spotify, Netflix.',
            },
            {
              title: 'Click-and-mortar / Click-and-brick',
              text: 'Kết hợp cả mạng lưới cửa hàng vật lý lẫn kênh bán trực tuyến: Thế Giới Di Động, FPT Shop, Bách Hóa Xanh, Zara.',
            },
          ],
        },
        {
          type: 'subHeading',
          text: 'Phân loại theo mức độ số hóa của giao dịch',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Pure e-commerce (TMĐT hoàn toàn)',
              text: 'Chuỗi giá trị từ sản phẩm, quy trình đặt mua đến vận chuyển đều được số hóa (mua phần mềm, sách điện tử, nội dung nghe nhìn trực tuyến).',
            },
            {
              title: 'Partial e-commerce (TMĐT từng phần)',
              text: 'Giao dịch xử lý trực tuyến nhưng khâu bàn giao thành phẩm đòi hỏi tác động vật lý ngoài đời thực (mua quần áo, thực phẩm qua sàn và giao chuyển phát).',
            },
          ],
        },
        {
          type: 'photoPair',
          images: [images.ecommerceStore, images.pinterestRetail],
        },
      ],
    },
    {
      id: 'ch1-1-7',
      title: '1.1.7. Đa kênh (Multi-channel) và Hợp kênh (Omni-channel)',
      blocks: [
        {
          type: 'table',
          headers: ['Tiêu chí', 'Multi-channel (Đa kênh)', 'Omni-channel (Hợp kênh)'],
          rows: [
            ['Trọng tâm', 'Từng kênh riêng lẻ (Showroom, Website, Sàn TMĐT, Tổng đài)', 'Lấy khách hàng làm trung tâm (Customer-centric)'],
            ['Kết nối dữ liệu', 'Hoạt động độc lập; tồn kho, khuyến mãi và thông tin khách hàng bị phân mảnh', 'Đồng bộ thời gian thực trên mọi điểm chạm (App, Web, Showroom, Kiosk, MXH)'],
            ['Trải nghiệm khách hàng', 'Thiếu xuyên suốt giữa online và offline', 'Liền mạch: xem trên mạng, lấy mã qua app, thử tại cửa hàng, giao về nhà'],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'omnichannel',
        },
        {
          type: 'steps',
          items: [
            '<strong>Bước 1 — Thiết lập hệ thống quản trị trung tâm (Core System):</strong> Hoàn thiện 9 phân hệ cốt lõi gồm (1) Quản lý Sản phẩm & Tồn kho, (2) Quản lý Khuyến mãi, (3) CRM & Loyalty, (4) Quản trị Cung ứng & Giao vận, (5) Hệ thống kho bãi (WMS), (6) Dịch vụ Sau bán hàng & Bảo hành, (7) Báo cáo & Phân tích số liệu, (8) Tự động hóa quy trình (Workflow), (9) Tài chính & Kế toán.',
            '<strong>Bước 2 — Kết nối đa dạng các kênh bán hàng vệ tinh:</strong> Mobile Application, Web Store, Hệ thống máy POS, Ứng dụng Loyalty, Kiosk tra cứu, Kênh OTT/Tin nhắn (Zalo/Messenger), Social Plugin, Chatbot AI, Bán hàng di động (mSale), Mạng lưới Tiếp thị liên kết (Affiliate), Sàn giao dịch TMĐT.',
          ],
        },
      ],
    },
    {
      id: 'ch1-2-1',
      title: '1.2.1. Các mốc phát triển của Internet (OECD, 1998)',
      blocks: [
        {
          type: 'timeline',
          items: [
            { year: '1969', text: 'Khởi tạo mạng ARPAnet, nền móng kỹ thuật sơ khai của hạ tầng Internet.' },
            { year: '1989', text: 'Phát minh giao thức mạng WWW và ngôn ngữ đánh dấu siêu văn bản HTML.' },
            { year: '1991', text: 'Quỹ Khoa học Quốc gia Hoa Kỳ (NSF) chính thức cấp phép khai thác Internet cho hoạt động thương mại.' },
            { year: '1993', text: 'Trình duyệt đồ họa đầu tiên mang tên Mosaic được công bố bởi Đại học Illinois.' },
            { year: '1994', text: 'Ra mắt trình duyệt thương mại Netscape Navigator.' },
            { year: '1995', text: 'Bước ngoặt thương mại số khi Dell, Cisco và Amazon bắt đầu vận hành kinh doanh trực tuyến quy mô lớn.' },
          ],
        },
      ],
    },
    {
      id: 'ch1-2-2',
      title: '1.2.2. Ba giai đoạn tiến hóa của TMĐT',
      blocks: [
        {
          type: 'steps',
          items: [
            '<strong>Giai đoạn 1 — Phát minh (Invention: 1995–2000):</strong> Giao dịch chủ yếu sản phẩm đơn giản dễ đóng gói (sách, đĩa CD nhạc). Băng thông thấp, giao diện văn bản thuần và ảnh tĩnh. Kỳ vọng thái quá về "thương mại không ma sát" (friction-free commerce — thị trường hoàn hảo, giá minh bạch tuyệt đối, loại bỏ hoàn toàn trung gian). Đặt niềm tin vào "lợi thế người dẫn đầu" (first-mover advantages). Kết thúc bằng sự sụp đổ của bong bóng công nghệ Dot-com (năm 2000) do thiếu dòng tiền bền vững.',
            '<strong>Giai đoạn 2 — Củng cố (Consolidation: 2001–2006):</strong> Tái cấu trúc mô hình kinh doanh, chú trọng tỷ suất lợi nhuận ròng và giá trị thực tế thay vì tăng trưởng số lượng người dùng đơn thuần. Tập đoàn bán lẻ truyền thống áp dụng chiến lược Click-and-mortar; hình thành nền tảng quảng cáo tìm kiếm có định hướng (Google AdWords).',
            '<strong>Giai đoạn 3 — Tái phát minh (Reinvention: 2007–nay):</strong> Động lực từ điện thoại thông minh (iPhone năm 2007), điện toán đám mây và mạng xã hội. Chuyển dịch sang thương mại di động (M-commerce), kinh tế chia sẻ theo yêu cầu (Uber, Grab, Airbnb) và nội dung do người dùng tạo (UGC).',
          ],
        },
        {
          type: 'deepDive',
          title: 'Bài học cốt lõi từ bong bóng Dot-com (2000)',
          paragraphs: [
            'Sự sụp đổ Dot-com không phải vì Internet thất bại, mà vì chi phí thu hút khách hàng cao hơn giá trị vòng đời khách hàng và niềm tin sai lầm rằng "ai mở trước sẽ thắng mãi mãi". Trong giai đoạn củng cố và tái phát minh, lợi nhuận, trải nghiệm di động, dữ liệu và hiệu ứng mạng lưới mới là yếu tố sống còn.',
          ],
        },
      ],
    },
    {
      id: 'ch1-2-3',
      title: '1.2.3. Ứng dụng di động (Apps) và Nền tảng Web',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Thế mạnh của Mobile App',
              text: 'Tối ưu tốc độ xử lý nhờ nén dữ liệu cục bộ; khai thác sâu phần cứng (GPS định vị, camera, thông báo đẩy, quét vân tay/khuôn mặt); hỗ trợ vận hành ngoại tuyến và tăng tần suất quay lại.',
            },
            {
              title: 'Hạn chế của Mobile App',
              text: 'Chiếm dụng dung lượng bộ nhớ; đòi hỏi người dùng tải về cài đặt; chi phí phát triển và cập nhật phân mảnh trên nhiều hệ điều hành; rào cản tìm kiếm tự nhiên qua SEO.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'jade',
          icon: 'lightbulb',
          title: 'Mối quan hệ bổ trợ giữa Web và App',
          text: 'Ứng dụng di động không triệt tiêu trang web truyền thống. Web đóng vai trò mở rộng phạm vi tiếp cận (phễu khách hàng mới từ tìm kiếm và chia sẻ liên kết), trong khi App đóng vai trò giữ chân và tối ưu hóa giá trị vòng đời khách hàng trung thành.',
        },
      ],
    },
    {
      id: 'ch1-2-4',
      title: '1.2.4. Các xu hướng chuyển dịch chủ đạo',
      blocks: [
        {
          type: 'grid',
          cols: 3,
          items: [
            {
              title: 'Kinh doanh (Business)',
              text: 'Bán lẻ trực tuyến tăng trưởng trên 20%/năm, đặc biệt tại châu Á – Thái Bình Dương. M-commerce chiếm ưu thế. Social e-commerce và Local e-commerce (giao đồ ăn, đặt xe) bùng nổ. B2B áp đảo về tổng giá trị tiền tệ. Ngân sách tiếp thị dịch chuyển sang quảng cáo di động và dữ liệu người dùng.',
            },
            {
              title: 'Công nghệ (Technology)',
              text: 'Điện toán di động và OTT/nhắn tin là giao diện hàng ngày. Điện toán đám mây (Cloud Computing) giảm chi phí phần cứng hạ tầng. Dữ liệu lớn (Big Data) kết hợp AI và Business/Web Analytics dự đoán nhu cầu theo thời gian thực. IoT và trợ lý ảo/loa thông minh thúc đẩy mua sắm bằng giọng nói.',
            },
            {
              title: 'Xã hội (Society)',
              text: 'Nội dung người dùng tạo lập (UGC) chi phối quyết định mua và uy tín thương hiệu. Gia tăng rủi ro bảo mật, quyền riêng tư và lộ lọt dữ liệu. Khung pháp lý siết chặt toàn cầu (tiêu biểu là GDPR của EU). Tranh chấp sở hữu trí tuệ số, chống độc quyền Big Tech và phúc lợi lao động gig economy.',
            },
          ],
        },
      ],
    },
    {
      id: 'ch1-3',
      title: '1.3. 8 đặc điểm độc đáo của công nghệ TMĐT',
      blocks: [
        {
          type: 'table',
          headers: ['STT', 'Đặc điểm', 'Bản chất & Ý nghĩa chiến lược', 'Ví dụ thực tiễn'],
          rows: [
            ['1', 'Tính phổ cập (Ubiquity)', 'Hiện diện mọi không gian và thời gian; dỡ bỏ rào cản địa lý, tạo marketspace, giảm chi phí giao dịch.', 'Mua sắm trực tuyến bất kỳ lúc nào trên thiết bị cá nhân.'],
            ['2', 'Phạm vi toàn cầu (Global reach)', 'Tiếp cận xuyên biên giới quốc gia/vùng lãnh thổ mà không cần chi nhánh cồng kềnh.', 'Cơ sở thủ công Việt Nam bán trực tiếp sang Bắc Mỹ qua nền tảng số.'],
            ['3', 'Tiêu chuẩn toàn cầu (Universal standards)', 'Giao thức mở thống nhất toàn cầu (TCP/IP, HTTP, HTML); hạ chi phí gia nhập thị trường và tìm kiếm thông tin.', 'Một website chuẩn HTML hiển thị trên mọi trình duyệt toàn cầu.'],
            ['4', 'Tính phong phú của thông tin (Information richness)', 'Truyền tải đồng thời văn bản, âm thanh chất lượng cao, hình ảnh chi tiết, video trực tiếp, 3D; xóa đánh đổi giữa reach và richness.', 'Trang sản phẩm tích hợp video quay cận cảnh và mô hình 3D xoay 360 độ.'],
            ['5', 'Tính tương tác (Interactivity)', 'Trao đổi phản hồi hai chiều thời gian thực; người mua tham gia chủ động, tăng niềm tin chốt đơn.', 'Phiên livestream bán hàng, chatbot tự động giải đáp thắc mắc.'],
            ['6', 'Mật độ thông tin (Information density)', 'Khối lượng và chất lượng thông tin tăng vọt khi chi phí thu thập/lưu trữ giảm; minh bạch giá và chi phí, cho phép định giá linh hoạt.', 'So sánh giá và thông số giữa hàng chục nhà bán chỉ trong vài giây.'],
            ['7', 'Cá nhân hóa / Tùy biến (Personalization / Customization)', 'Điều chỉnh thông điệp (personalization) hoặc thiết kế sản phẩm/dịch vụ (customization) theo từng cá nhân.', 'Hệ thống gợi ý mặt hàng liên quan dựa trên lịch sử duyệt web.'],
            ['8', 'Công nghệ xã hội (Social technology)', 'Người dùng tự tạo lập, xuất bản và chia sẻ nội dung cá nhân (UGC) đến mạng xã hội; lan tỏa tự nhiên.', 'Đánh giá, ảnh/video thật của người mua giúp củng cố niềm tin cộng đồng.'],
          ],
        },
      ],
    },
    {
      id: 'ch1-4',
      title: '1.4. Phân loại Thương mại điện tử',
      blocks: [
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: 'B2C (Business-to-Consumer)', text: 'Giao dịch trực tiếp giữa doanh nghiệp và người tiêu dùng cá nhân cuối cùng (gian hàng chính hãng trên sàn, website thương hiệu).' },
            { title: 'B2B (Business-to-Business)', text: 'Giao dịch giữa doanh nghiệp với doanh nghiệp (linh kiện, nguyên phụ liệu, hàng sỉ). Chiếm quy mô giá trị vốn lớn nhất nền kinh tế số.' },
            { title: 'C2C (Consumer-to-Consumer)', text: 'Giao dịch trực tiếp giữa các cá nhân tiêu dùng qua nền tảng trung gian (chợ rao vặt, diễn đàn đồ đã qua sử dụng).' },
            { title: 'M-commerce (Mobile e-commerce)', text: 'Giao dịch khởi tạo và hoàn tất qua thiết bị cầm tay thông minh (smartphone, tablet).' },
            { title: 'Social e-commerce', text: 'Mua bán tích hợp trực tiếp trong mạng xã hội, tận dụng kết nối bạn bè và nội dung cộng đồng.' },
            { title: 'Local e-commerce', text: 'TMĐT dựa trên định vị địa lý, phục vụ nhu cầu phát sinh gần người dùng (gọi xe, giao thức ăn nhanh).' },
          ],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'alert',
          title: 'Lưu ý phân loại chuẩn học thuật',
          text: 'B2C, B2B, C2C phân loại theo chủ thể tham gia giao dịch; còn M-commerce, Social e-commerce và Local e-commerce phân loại theo công nghệ nền tảng hoặc không gian bối cảnh.',
        },
      ],
    },
    {
      id: 'ch1-5',
      title: '1.5. Lợi ích và Hạn chế của TMĐT',
      blocks: [
        {
          type: 'subHeading',
          text: '1.5.1. Lợi ích đối với Tổ chức, Khách hàng và Xã hội',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            {
              title: 'Tổ chức / Doanh nghiệp',
              text: 'Cắt giảm chi phí mặt bằng, nhân sự trực tiếp, ấn phẩm in ấn; bán lẻ liên tục 24/7 không giới hạn địa lý. Quản trị CRM cá nhân hóa chăm sóc, ưu đãi tự động. Ứng dụng Big Data tùy biến giải pháp theo từng tệp khách hàng.',
            },
            {
              title: 'Khách hàng',
              text: 'Giá cạnh tranh hơn nhờ giảm trung gian (D2C), tiết kiệm chi phí cửa hàng và áp lực cạnh tranh giá minh bạch. Thuận tiện tìm kiếm, so sánh thông số, xem phản hồi và đặt hàng mọi lúc không cần di chuyển.',
            },
            {
              title: 'Xã hội',
              text: 'Phát triển bền vững (giảm di chuyển, áp lực giao thông, khí thải, giấy tờ). Nâng cao dịch vụ công (E-government). Rút ngắn khoảng cách tri thức giúp quốc gia đang phát triển tiếp cận giáo dục và công nghệ toàn cầu.',
            },
          ],
        },
        {
          type: 'subHeading',
          text: '1.5.2. Rào cản Kỹ thuật và Phi kỹ thuật',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Rào cản Kỹ thuật (Technical Limitations)',
              text: 'Chi phí công nghệ ban đầu (hạ tầng mạng, máy chủ, phần mềm, bảo mật). Thiếu chuẩn mực kỹ thuật hợp nhất giữa các khu vực. Hạn chế hạ tầng viễn thông (tắc nghẽn giờ cao điểm, vùng sâu vùng xa). Vòng đời phần mềm ngắn buộc tái đầu tư và đào tạo định kỳ. Rủi ro vận hành thanh toán điện tử (nghẽn ngân hàng trung gian, lỗi dòng tiền).',
            },
            {
              title: 'Rào cản Phi kỹ thuật / Thương mại',
              text: 'E ngại bảo mật và quyền riêng tư (lộ thẻ, rò rỉ dữ liệu, gian lận). Chênh lệch kỳ vọng và thực tế (không sờ/thử sản phẩm, rủi ro không khớp hình, độ trễ đổi trả). Khung pháp lý đi sau tốc độ đổi mới (thuế, tranh chấp xuyên biên giới). Thói quen dùng tiền mặt (COD) và văn hóa mua trực tiếp tại cửa hàng.',
            },
          ],
        },
      ],
    },
  ],
};
