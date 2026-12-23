import { images } from '../images.js';

export const ch3 = {
  id: 'ch3',
  number: '3',
  title: 'Xây dựng sự hiện diện TMĐT',
  cover: images.tokyoSakura,
  sections: [
    {
      id: 'ch3-1',
      title: '3.1. Nhìn nhận sự hiện diện TMĐT',
      blocks: [
        {
          type: 'prose',
          text: 'Công cụ xây dựng hệ thống TMĐT ngày càng rẻ và mạnh mẽ hơn, nhưng sự bùng nổ của thiết bị di động và mạng xã hội buộc doanh nghiệp quản trị đồng bộ trên cả ba nền tảng: <strong>Web, Di động (Mobile) và Mạng xã hội (Social Networks)</strong>.',
        },
        {
          type: 'subHeading',
          text: '3.1.1. 9 câu hỏi cốt lõi trước khi bắt đầu',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: '1. Ý tưởng (Visioning process)', text: 'Tầm nhìn, tuyên bố giá trị và sự khác biệt của dự án TMĐT là gì?' },
            { title: '2. Ngân sách (Costs of developing)', text: 'Nguồn vốn đầu tư ban đầu và dự phòng vận hành/bảo trì lấy ở đâu?' },
            { title: '3. Mô hình kinh doanh', text: 'Vận hành B2C, B2B, C2C hay kết hợp (E-tailer, Market Creator, Service Provider...)?' },
            { title: '4. Mô hình doanh thu', text: 'Kiếm tiền từ bán hàng, quảng cáo, thuê bao/freemium, phí giao dịch hay affiliate?' },
            { title: '5. Đối tượng mục tiêu', text: 'Nhân khẩu học (tuổi, giới tính, thu nhập), lối sống, hành vi và địa lý khách hàng.' },
            { title: '6. Đặc điểm thị trường', text: 'Quy mô thị trường, tốc độ tăng trưởng, đối thủ trực tiếp và gián tiếp.' },
            { title: '7. Nguồn nội dung (Content sources)', text: 'Tự sản xuất, thuê ngoài hay nội dung do người dùng tạo (UGC)?' },
            { title: '8. Phân tích SWOT', text: 'Điểm mạnh, điểm yếu, cơ hội và thách thức khi bước vào TMĐT.' },
            { title: '9. Lộ trình thời gian (Timelines)', text: 'Các mốc từ lên ý tưởng, thiết kế, xây dựng, kiểm thử đến Go-live.' },
          ],
        },
        {
          type: 'subHeading',
          text: '3.1.2. Bản đồ sự hiện diện TMĐT (E-commerce Presence Map — Figure 3.2)',
        },
        {
          type: 'table',
          headers: ['Loại hình hiện diện', 'Nền tảng (Platforms)', 'Hoạt động cốt lõi (Activities)', 'Ví dụ thực tiễn'],
          rows: [
            ['1. Website / App', 'Desktop, Tablet, Smartphone', 'Tiếp thị công cụ tìm kiếm (SEO/SEM), Display ads, Affiliate, Sponsorships, Email marketing', 'Website Thế Giới Di Động, ứng dụng Shopee, Tiki'],
            ['2. Mạng xã hội (Social Media)', 'Social networks, Blogs, Video, Games', 'Xây dựng cộng đồng, chia sẻ nội dung, Livestream bán hàng, quảng cáo theo hành vi, tương tác trực tiếp', 'Fanpage Facebook, TikTok Shop, YouTube review'],
            ['3. Truyền thông ngoại tuyến (Offline Media)', 'TV, Radio, Báo chí in ấn', 'Tiếp thị tích hợp đa nền tảng (Integrated / Multiplatform marketing): điều hướng khách offline vào web/app', 'Biển OOH có mã QR tải ứng dụng Grab/ShopeeFood'],
          ],
        },
        {
          type: 'callout',
          variant: 'jade',
          icon: 'lightbulb',
          title: 'Nguyên tắc vàng',
          text: 'Nhu cầu của khách hàng phải là yếu tố dẫn dắt lựa chọn công nghệ: tìm sản phẩm dễ dàng, xem thông tin trực quan, thanh toán nhanh gọn và nhận hàng nhanh chóng từ kho.',
        },
      ],
    },
    {
      id: 'ch3-2',
      title: '3.2. Vòng đời phát triển hệ thống (SDLC — 5 giai đoạn)',
      blocks: [
        {
          type: 'diagram',
          diagramId: 'sdlc',
        },
        {
          type: 'subHeading',
          text: 'Giai đoạn 1 & 2: Phân tích và Thiết kế hệ thống',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Giai đoạn 1 — Systems Analysis / Planning',
              text: 'Xác định 3 yếu tố nền tảng: (1) Mục tiêu kinh doanh (Business objectives); (2) Chức năng hệ thống (System functionality — giỏ hàng, thanh toán, tìm kiếm, đánh giá); (3) Yêu cầu thông tin (Information requirements — tồn kho thời gian thực, lịch sử đơn, hành vi người dùng).',
            },
            {
              title: 'Giai đoạn 2 — System Design',
              text: 'Thiết kế logic (Logical design): luồng dữ liệu, nghiệp vụ ở mức khái niệm (giỏ hàng → thanh toán → kho). Thiết kế vật lý (Physical design): chuyển thành thông số phần cứng, phần mềm, cấu hình máy chủ, băng thông, cơ sở dữ liệu.',
            },
          ],
        },
        {
          type: 'subHeading',
          text: 'Giai đoạn 3: Xây dựng (In-house vs. Outsourcing) & Lưu trữ (Host)',
        },
        {
          type: 'table',
          headers: ['Quy mô doanh nghiệp', 'Giải pháp tiêu biểu', 'Đặc điểm nổi bật'],
          rows: [
            ['Nhỏ và vừa (SMEs)', 'Shopify, Bigcommerce, Vendio, mã nguồn mở (WooCommerce)', 'Chi phí khởi điểm thấp, dễ triển khai, kéo thả, không cần đội ngũ IT đông đảo'],
            ['Tầm trung (Mid-range)', 'HCL Commerce, Sitecore Experience Commerce', 'Lưu lượng lớn hơn, tích hợp ERP/CRM và tùy biến quy trình cao hơn'],
            ['Cao cấp / Tập đoàn lớn (High-end)', 'SAP Hybris Commerce, Oracle ATG Web Commerce, Magento (Adobe Commerce)', 'Kiến trúc mạnh, chịu tải cực cao, đa quốc gia, đa tiền tệ và nghiệp vụ phức tạp'],
          ],
        },
        {
          type: 'prose',
          text: 'Doanh nghiệp ra 2 quyết định độc lập: (1) <strong>Build</strong> — tự phát triển nội bộ (In-house) hay thuê ngoài (Outsourcing); (2) <strong>Host</strong> — đặt máy chủ riêng (In-house) hay thuê Web hosting provider. Nhiều giải pháp hiện có dưới dạng SaaS đám mây.',
        },
        {
          type: 'subHeading',
          text: 'Giai đoạn 4: 5 loại kiểm thử hệ thống',
        },
        {
          type: 'steps',
          items: [
            '<strong>Unit testing (Kiểm thử đơn vị):</strong> Kiểm tra riêng lẻ từng mô-đun nhỏ (nút Thêm vào giỏ hàng, ô nhập mã giảm giá).',
            '<strong>System testing (Kiểm thử hệ thống):</strong> Kiểm tra toàn bộ hệ thống khi các mô-đun ghép nối xem có đồng bộ và trơn tru không.',
            '<strong>Acceptance testing (Kiểm thử chấp nhận):</strong> Xác nhận hệ thống đáp ứng đúng mục tiêu kinh doanh và yêu cầu người dùng cuối/chủ doanh nghiệp.',
            '<strong>A/B testing (Split testing):</strong> Tạo 2 phiên bản A và B của trang/nút bấm (nút Mua ngay đỏ vs. xanh), chia ngẫu nhiên người dùng để đo tỷ lệ chuyển đổi.',
            '<strong>Multivariate testing (Kiểm thử đa biến):</strong> Xác định nhiều yếu tố (tiêu đề, hình ảnh, nút CTA), tạo nhiều phiên bản cho từng yếu tố rồi kiểm thử các tổ hợp duy nhất.',
          ],
        },
        {
          type: 'subHeading',
          text: 'Giai đoạn 5: Triển khai, Bảo trì và Tối ưu hóa',
        },
        {
          type: 'case',
          image: images.laptopWork,
          title: 'Thực tế bảo trì & Quy tắc 40.000 USD',
          text: 'Hệ thống luôn có thể hỏng hóc khó lường (break down unpredictably) và cần bảo trì liên tục (sửa lỗi, vá bảo mật, cập nhật nội dung). Chi phí bảo trì hàng năm tương đương chi phí phát triển ban đầu: website xây dựng ban đầu tốn 40.000 USD cần dự trù ngân sách bảo trì hàng năm xấp xỉ mức tương đương.',
        },
        {
          type: 'chips',
          items: [
            'Độ khả dụng 99%+',
            'Design for scalability',
            'End-to-end delivery',
            'Plan for growth',
            'High-speed performance',
            'Tối ưu workload',
            'Benchmarking đối thủ',
          ],
        },
        {
          type: 'table',
          headers: ['Nhóm yếu tố (Figure 4.10 — Laudon)', 'Kỹ thuật tối ưu cốt lõi'],
          rows: [
            ['1. Nội dung trang (Page Content)', 'Tối ưu mã HTML, nén/tối ưu hình ảnh, kiến trúc website hợp lý (site architecture), định dạng/kiểu trang hiệu quả'],
            ['2. Khởi tạo trang (Page Generation)', 'Giảm thời gian phản hồi máy chủ (server response time), device-based accelerators, phân bổ tài nguyên, đặt ngưỡng, giám sát hiệu suất'],
            ['3. Phân phối trang (Page Delivery)', 'Mạng phân phối nội dung (CDNs), bộ nhớ đệm biên (Edge caching), tối ưu băng thông (Bandwidth)'],
          ],
        },
        {
          type: 'list',
          items: [
            '<strong>Công cụ phân tích & đo lường website:</strong> Google Analytics (lưu lượng, hành vi, chuyển đổi); Similarweb.com (ước tính đối thủ); SEMrush.com / Ahrefs (từ khóa, backlink, SEO); Google PageSpeed Insights, GTmetrix.com, Pingdom (tốc độ tải desktop & mobile); Google Search Console (lập chỉ mục, lỗi crawl, thứ hạng); SEOmoz Page Strength Tool, GoogleRankings.com, Alexa.',
            '<strong>Phương pháp thay thế SDLC:</strong> Prototyping (bản mẫu nhanh lấy phản hồi sớm) và Agile (phát triển lặp theo sprint ngắn, linh hoạt thích ứng thị trường).',
          ],
        },
      ],
    },
    {
      id: 'ch3-3',
      title: '3.3. Cân nhắc kỹ thuật: Phần cứng, Phần mềm & Hạ tầng',
      blocks: [
        {
          type: 'subHeading',
          text: '3.3.1. Phần cứng (Hardware)',
        },
        {
          type: 'prose',
          text: 'Đảm bảo đủ dung lượng nền tảng (platform capacity) đáp ứng giờ cao điểm mà không lãng phí vốn đầu tư lúc bình thường (tránh sập web dịp Flash Sale).',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: '1. Tốc độ (Speed)', text: 'Phản hồi yêu cầu khách hàng nhanh chóng.' },
            { title: '2. Dung lượng (Capacity)', text: 'Lưu trữ và xử lý lượng dữ liệu, giao dịch lớn.' },
            { title: '3. Khả năng mở rộng (Scalability)', text: 'Dễ dàng nâng cấp sức mạnh khi lưu lượng tăng đột biến.' },
          ],
        },
        {
          type: 'list',
          items: [
            '<strong>4 câu hỏi đánh giá tốc độ website:</strong> (1) Số người dùng đồng thời (simultaneous users)? (2) Bản chất yêu cầu (tin tĩnh hay giỏ hàng/thanh toán phức tạp)? (3) Loại thông tin yêu cầu (văn bản nhẹ hay video/ảnh độ phân giải cao)? (4) Băng thông (bandwidth) khả dụng?',
          ],
        },
        {
          type: 'subHeading',
          text: '3.3.2. Phần mềm (Software) & 9 tiêu chí lựa chọn (Laudon)',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Kiến trúc đơn tầng (Single-tier)',
              text: 'Website sơ khai gồm 1 máy chủ chạy web server cơ bản trả về HTML tĩnh cho trình duyệt — không xử lý giao dịch tiền tệ trực tuyến.',
            },
            {
              title: 'Kiến trúc đa tầng (Multi-tiered)',
              text: 'Tách bạch Web server (giao diện), Application server (logic giỏ hàng, thuế, phí ship), Database server (sản phẩm, khách hàng), kết nối ERP/CRM/kho.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'alert',
          title: 'Chi phí ẩn khi chọn nền tảng phần mềm',
          text: 'Chi phí mua bản quyền chỉ là phần nổi; chi phí thực sự thường ẩn ở khâu đào tạo nhân sự sử dụng công cụ và tích hợp vào quy trình kinh doanh lẫn văn hóa tổ chức.',
        },
        {
          type: 'chips',
          items: [
            '1. Chức năng (SaaS)',
            '2. Đa mô hình (m-commerce)',
            '3. Mô hình hóa quy trình',
            '4. Quản trị trực quan & báo cáo',
            '5. Hiệu suất & Scalability',
            '6. Kết nối ERP / kế toán / kho',
            '7. Tuân thủ tiêu chuẩn kỹ thuật',
            '8. Toàn cầu & đa văn hóa (đa ngôn ngữ, tiền tệ)',
            '9. Thuế & vận chuyển địa phương',
          ],
        },
        {
          type: 'subHeading',
          text: '3.3.3. Các đơn vị hạ tầng hỗ trợ (Infrastructure Players)',
        },
        {
          type: 'table',
          headers: ['Nhóm hạ tầng', 'Doanh nghiệp tiêu biểu'],
          rows: [
            ['Web Servers (Hardware)', 'HP, Dell, Lenovo'],
            ['Web Server Software', 'Microsoft, IBM, Red Hat Linux (Apache), Oracle'],
            ['Cloud Providers', 'Amazon Web Services (AWS), Microsoft Azure, IBM Cloud, Google Cloud Platform'],
            ['Hosting Services', 'Liquid Web, WebIntellects, 1&1, HostGator, Hostway'],
            ['Domain Name Registration', 'GoDaddy, Network Solutions, Dotster'],
            ['CDNs', 'Akamai, Limelight Networks, Amazon CloudFront'],
          ],
        },
        {
          type: 'photoPair',
          images: [images.serverRack, images.techCircuit],
        },
      ],
    },
    {
      id: 'ch3-4',
      title: '3.4. Mobile Website và Ứng dụng di động',
      blocks: [
        {
          type: 'table',
          headers: ['Hình thức', 'Ưu điểm nổi bật', 'Nhược điểm'],
          rows: [
            ['Mobile Website / Responsive Web Design', 'Chi phí thấp (1 mã nguồn cho mọi thiết bị), tốt cho SEO thu hút khách mới, không cần tải/cập nhật', 'Tốc độ chậm hơn app cài sẵn, hạn chế truy cập sâu phần cứng, không gửi push notification linh hoạt'],
            ['Native App (Swift/Obj-C, Kotlin/Java)', 'UX mượt và nhanh nhất, khai thác tối đa camera, GPS, sinh trắc học, push notification, chạy một phần offline, giữ chân tốt', 'Chi phí phát triển & bảo trì cao (nhiều OS), tốn dung lượng máy, khách phải chủ động tải'],
            ['Hybrid App / PWA', 'Dùng chung một phần mã nguồn, trải nghiệm gần giống app ngay trên trình duyệt, tiết kiệm chi phí', 'Hiệu năng và quyền truy cập phần cứng sâu có thể thấp hơn Native App'],
          ],
        },
        {
          type: 'case',
          image: images.mobileApp,
          title: 'Chiến lược song hành: Shopee, Grab, Thế Giới Di Động',
          text: 'Ưu tiên Mobile Website khi là startup, ngân sách hạn chế, sản phẩm mua ít lần (nội thất, gia dụng lớn) hoặc cần kéo khách từ SEO. Đầu tư Mobile App khi tệp khách trung thành lớn, tần suất cao (giao đồ ăn, đặt xe, bán lẻ, ngân hàng số). Shopee, Grab và Thế Giới Di Động triển khai song song cả hai: Web đón khách Google, App giữ chân bằng flash sale, voucher và thông báo đẩy.',
        },
      ],
    },
  ],
};
