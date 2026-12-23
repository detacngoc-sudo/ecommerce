import { images } from '../images.js';

export const ch4 = {
  id: 'ch4',
  number: '4',
  title: 'E-marketing và Digital Marketing',
  cover: images.japaneseGarden,
  sections: [
    {
      id: 'ch4-1',
      title: '4.1. Tổng quan về E-marketing & Marketing Mix 4P–4C',
      blocks: [
        {
          type: 'callout',
          variant: 'rose',
          icon: 'sparkles',
          title: 'Bản chất & Hai mục tiêu song hành',
          text: 'Marketing là gắn kết khách hàng (engage customers), xây dựng quan hệ bền chặt sinh lời và tạo giá trị cho khách hàng để thu về giá trị. Selling & Advertising chỉ là phần nổi tảng băng. Hai mục tiêu: (1) Thu hút khách hàng mới bằng lời hứa giá trị vượt trội; (2) Giữ chân và phát triển khách hiện tại bằng giá trị thực và sự hài lòng.',
        },
        {
          type: 'steps',
          items: [
            '<strong>Bước 1 (Tạo giá trị):</strong> Thấu hiểu thị trường, nhu cầu và mong muốn khách hàng.',
            '<strong>Bước 2 (Tạo giá trị):</strong> Thiết kế chiến lược marketing hướng tới giá trị (phân khúc, chọn mục tiêu, định vị, khác biệt hóa).',
            '<strong>Bước 3 (Tạo giá trị):</strong> Xây dựng chương trình marketing tích hợp (sản phẩm/thương hiệu, định giá, phân phối, truyền thông).',
            '<strong>Bước 4 (Tạo giá trị):</strong> Gắn kết khách hàng, xây dựng quan hệ sinh lời (CRM & PRM).',
            '<strong>Bước 5 (Thu về giá trị):</strong> Thu nhận lợi nhuận và tài sản khách hàng (lòng trung thành, Customer Lifetime Value, thị phần và tỷ trọng chi tiêu).',
          ],
        },
        {
          type: 'prose',
          text: 'Nền tảng bao trùm toàn quy trình: khai thác công nghệ marketing (marketing technology), quản trị thị trường toàn cầu (global markets) và trách nhiệm xã hội/môi trường (environmental and social responsibility).',
        },
        {
          type: 'subHeading',
          text: '4.1.2. Vòng lặp vận hành E-marketing (4 bước liên tục)',
        },
        {
          type: 'case',
          image: images.marketingTeam,
          title: 'Hasaki / Cocoon trên TikTok & App',
          text: '(1) Attract Visitors: chạy video ngắn TikTok thu hút đúng đối tượng. (2) Convert Visitors to Customers: dẫn về trang sản phẩm trên app/web có mã đơn đầu. (3) Retain & Grow: gửi push notification nhắc mua lại sau 2 tháng kèm tích điểm. (4) Measure & Optimize: dùng báo cáo CAC, ROI, tỷ lệ chuyển đổi để tắt quảng cáo kém hiệu quả và dồn ngân sách cho nội dung tốt nhất.',
        },
        {
          type: 'subHeading',
          text: '4.1.3. Chuyển dịch từ 4P sang 4C và bộ 4C mới kỷ nguyên số',
        },
        {
          type: 'diagram',
          diagramId: 'mix-4p-4c',
        },
        {
          type: 'table',
          headers: ['4P (Doanh nghiệp)', '4C (Khách hàng)', 'Bản chất cốt lõi', 'Ví dụ thực tiễn'],
          rows: [
            ['Product (Sản phẩm)', 'Consumer (Wants and needs)', 'Giải quyết đúng nhu cầu thay vì chỉ bán thứ doanh nghiệp có', 'Hệ sinh thái đồng bộ Apple'],
            ['Price (Giá)', 'Costs (Cost to satisfy)', 'Tổng chi phí (tiền, thời gian, công sức, rủi ro)', 'Miễn phí vận chuyển trên Shopee'],
            ['Place (Phân phối)', 'Convenience (Ease of buying)', 'Dễ tìm kiếm, đặt hàng và nhận sản phẩm mọi lúc mọi nơi', 'GrabFood/ShopeeFood giao 20–30 phút'],
            ['Promotion (Chiêu thị)', 'Communication (Give and take)', 'Giao tiếp hai chiều, lắng nghe thay vì áp đặt một chiều', 'Live chat, trả lời bình luận, livestream'],
          ],
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            { title: 'Co-creation (Đồng sáng tạo)', text: 'Khách hàng tham gia phát triển sản phẩm mới. LEGO Ideas: thiết kế đạt 10.000 lượt bình chọn được cân nhắc sản xuất thương mại.' },
            { title: 'Currency (Định giá linh hoạt)', text: 'Giá biến động theo cung – cầu dựa trên Big Data analytics (dynamic pricing). Vé máy bay, Agoda/Booking, cước Grab giờ cao điểm/mưa.' },
            { title: 'Communal activation (Kích hoạt cộng đồng)', text: 'Phân phối ngang hàng (peer-to-peer): thành viên gần nhau phục vụ nhau nhanh chóng. Airbnb, mạng lưới tài xế Grab.' },
            { title: 'Conversation (Đối thoại)', text: 'Khách hàng phản hồi chủ động qua review/rating, blog, diễn đàn. Đánh giá 5 sao kèm ảnh/video trên Shopee.' },
          ],
        },
        {
          type: 'subHeading',
          text: '4.1.4. Ưu nhược điểm & 4 đặc trưng vượt trội',
        },
        {
          type: 'chips',
          items: ['Personalized (Cá nhân hóa)', 'Participatory (Có sự tham gia)', 'Peer-to-peer (Ngang hàng)', 'Communal (Tính cộng đồng)'],
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Ưu điểm (từ 8 đặc trưng TMĐT)',
              text: 'Ubiquity (mọi lúc mọi nơi), Global reach (toàn cầu chi phí thấp), Universal standards (giảm chi phí phân phối), Information richness (video/âm thanh/ảnh/văn bản), Interactivity (biến khách thành co-producer), Information density (minh bạch, đo lường thời gian thực), Personalization/customization, Social technology (UGC).',
            },
            {
              title: 'Nhược điểm & thách thức',
              text: 'Quyền riêng tư và bảo mật (áp lực GDPR châu Âu, tấn công mạng, rò rỉ dữ liệu). Tin rác (spam) và mù quảng cáo (banner blindness). Cạnh tranh gay gắt và phụ thuộc Google, Meta, Amazon, Apple. Lan truyền khủng hoảng truyền thông nhanh. Hạn chế trải nghiệm giác quan vật lý.',
            },
          ],
        },
        {
          type: 'subHeading',
          text: '4.1.5. 8 thuật ngữ cốt lõi trong E-marketing',
        },
        {
          type: 'list',
          items: [
            '<strong>E-marketing:</strong> Phạm vi rộng nhất — mọi phương tiện điện tử (Internet, điện thoại, SMS, TV số, email...).',
            '<strong>Internet marketing:</strong> Triển khai trên nền tảng mạng Internet.',
            '<strong>Online marketing:</strong> Khi người dùng kết nối trực tuyến (website, công cụ tìm kiếm, MXH, email...).',
            '<strong>Digital marketing:</strong> Mọi kênh, thiết bị và công nghệ số (gồm cả online và số offline như màn hình LED, SMS, kiosk tương tác).',
            '<strong>Mobile marketing:</strong> Nhắm người dùng smartphone/tablet qua app, quảng cáo di động, tin nhắn, push notification, định vị.',
            '<strong>Web marketing:</strong> Tập trung quanh website và trình duyệt (SEO, nội dung web, banner web...).',
            '<strong>Interactive marketing:</strong> Đáp ứng hành động trực tiếp của người dùng theo thời gian thực (quảng cáo nhấp, chatbot, minigame, khảo sát tương tác).',
            '<strong>Contextual marketing:</strong> Phân phối quảng cáo phù hợp nội dung trang đang xem, vị trí, thời gian hoặc hoàn cảnh cụ thể (đi kèm công cụ khuyến mãi E-coupon).',
          ],
        },
      ],
    },
    {
      id: 'ch4-2',
      title: '4.2. Người tiêu dùng trực tuyến & Khảo sát online',
      blocks: [
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: 'Desktop truyền thống', text: 'Nơi làm việc/nhà riêng; nghiên cứu sâu, so sánh nhiều tab, giao dịch phức tạp giá trị cao.' },
            { title: 'Tablet (Máy tính bảng)', text: 'Đọc nội dung, giải trí, mua sắm thư giãn tại nhà.' },
            { title: 'Smartphone', text: 'Gắn liền mọi lúc mọi nơi; tìm kiếm nhanh, MXH, mua ngẫu hứng (m-commerce), dịch vụ định vị (local e-commerce).' },
          ],
        },
        {
          type: 'list',
          items: [
            '<strong>Chủ động tìm kiếm và so sánh:</strong> Tra cứu, xem review người mua trước và so sánh giá nhiều sàn.',
            '<strong>Nhạy cảm với bằng chứng xã hội (Social proof):</strong> Tin bạn bè, KOL/KOC và bình luận cộng đồng hơn quảng cáo thuần túy.',
            '<strong>Đòi hỏi cá nhân hóa và phản hồi tức thì:</strong> Gợi ý đúng nhu cầu và giải đáp ngay qua live chat/chatbot.',
            '<strong>Dấu vết dữ liệu (Digital footprint):</strong> Mọi lượt nhấp, thời gian dừng, thêm/bỏ giỏ đều ghi nhận, giúp hiểu khách hơn cửa hàng tạp hóa truyền thống.',
          ],
        },
        {
          type: 'subHeading',
          text: '4.2.2. Quy trình 6 bước thiết kế khảo sát trực tuyến (Online Survey)',
        },
        {
          type: 'steps',
          items: [
            'Xác định mục tiêu khảo sát (đo hài lòng sau mua, lý do bỏ giỏ hàng, nhu cầu tính năng mới).',
            'Xác định đối tượng mục tiêu (người vừa mua, người đăng ký email chưa mua, khách tiềm năng trên MXH).',
            'Thiết kế bảng câu hỏi ngắn gọn, kết hợp câu hỏi đóng (trắc nghiệm, thang Likert 1–5) và mở, kèm nhân khẩu học tương tự registration forms.',
            'Lựa chọn công cụ và phân phối: Google Forms, Typeform, SurveyMonkey hoặc tích hợp trong email/app/pop-up.',
            'Khuyến khích tham gia (Incentives): tặng mã giảm giá, e-coupon, tài liệu miễn phí, điểm thành viên.',
            'Phân tích kết quả và hành động: tổng hợp biểu đồ, lọc phân khúc để cải thiện sản phẩm và chiến dịch.',
          ],
        },
      ],
    },
    {
      id: 'ch4-3',
      title: '4.3. Chiến lược Digital Marketing & Omni-channel',
      blocks: [
        {
          type: 'subHeading',
          text: '4.3.1. 4 chiến lược giá trực tuyến & Long-tail marketing',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            { title: '1. Miễn phí / Freemium', text: 'Cung cấp bản cơ bản miễn phí để hút lượng lớn người dùng, thu tiền từ quảng cáo hoặc gói nâng cấp. Ví dụ: Spotify, Canva, Google Drive.' },
            { title: '2. Đa phiên bản (Versioning)', text: 'Cùng 1 sản phẩm có nhiều gói tính năng/tốc độ/dung lượng. Ví dụ: Adobe, Zoom, Netflix (Mobile, Basic, Standard, Premium).' },
            { title: '3. Bán theo gói (Bundling)', text: 'Gom nhiều sản phẩm liên quan giá ưu đãi hơn mua lẻ để tăng giá trị đơn. Ví dụ: Microsoft 365, combo sữa rửa mặt + toner + kem dưỡng.' },
            { title: '4. Định giá động (Dynamic pricing)', text: 'Điều chỉnh giá theo thời gian thực dựa trên cung – cầu và Big Data (gắn với Currency). Ví dụ: Vietjet, Vietnam Airlines.' },
          ],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'lightbulb',
          title: 'Chiến lược bổ trợ: Long-tail marketing',
          text: 'Tận dụng chi phí lưu trữ và hiển thị gần bằng 0 trên Internet để bán số lượng lớn sản phẩm ngách (niche products) có lượng tìm kiếm nhỏ lẻ nhưng tổng doanh thu cộng lại rất lớn (Amazon, Netflix).',
        },
        {
          type: 'subHeading',
          text: '4.3.2. Truyền thông tích hợp & Hệ thống công cụ Digital Marketing',
        },
        {
          type: 'chips',
          items: [
            'Website',
            'SEM / Search Engine Advertising',
            'Display Ads & Native Advertising',
            'Content Marketing',
            'E-mail Marketing (Opt-in)',
            'Lead Generation Marketing',
            'Affiliate Marketing',
            'Viral Marketing',
            'Social Marketing & Social Graph',
            'Mobile & Local (Geo-targeting)',
            'EBPP (4 mô hình: online banking, biller-direct, mobile, consolidator)',
          ],
        },
        {
          type: 'subHeading',
          text: '4.3.3. Kiến trúc Omni-channel',
        },
        {
          type: 'case',
          image: images.socialMedia,
          title: 'Thế Giới Di Động / Điện Máy Xanh & Uniqlo',
          text: 'Đồng bộ tồn kho theo thời gian thực giữa cửa hàng vật lý và website/app. Khách đặt online, nhận tại cửa hàng gần nhất (Click & Collect), tích điểm chung một tài khoản và đổi trả tại bất kỳ chi nhánh nào. Hệ thống lõi 9 phân hệ (Sản phẩm & Tồn kho, Khuyến mãi, CRM & Loyalty, Cung ứng & Giao hàng, WMS, Bảo hành & Hậu mãi, Báo cáo & Phân tích, Workflow, Tài chính & Kế toán) nối tới Web Shop, Mobile App, Marketplace, Affiliate, mSale, POS, Loyalty App, Online KIOSK, Chatbot, Social Plugin, OTT/Msg.',
        },
        {
          type: 'subHeading',
          text: '4.3.4. 3 nhóm chiến lược giữ chân khách hàng',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: 'Cá nhân hóa & hành vi', text: 'One-to-one marketing (Personalization), Behavioral targeting (Interest-based ads) và Retargeting (nhắm lại người đã xem web hoặc bỏ giỏ hàng).' },
            { title: 'Tùy biến & đồng sản xuất', text: 'Khách tự thiết kế màu sắc, thành phần, cấu hình: Nike By You (phối màu giày), Dell (chọn RAM/SSD laptop).' },
            { title: 'Dịch vụ khách hàng', text: 'FAQs tự tra cứu, Live chat thời gian thực và hệ thống phản hồi tự động / Intelligent agents / Chatbot 24/7.' },
          ],
        },
      ],
    },
    {
      id: 'ch4-4',
      title: '4.4. Công nghệ và dữ liệu trong Digital Marketing',
      blocks: [
        {
          type: 'subHeading',
          text: '4.4.1. Mạng quảng cáo (Advertising Networks — 5 bước)',
        },
        {
          type: 'diagram',
          diagramId: 'ad-network',
        },
        {
          type: 'subHeading',
          text: '4.4.2–4.4.4. Dữ liệu hành vi, Tracking Files & Big Data',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Nguồn dữ liệu hành vi cốt lõi',
              text: 'Web transaction logs (tích hợp trên web server) kết hợp Registration forms (tên, địa chỉ, SĐT, mã bưu điện, email, sở thích) và Shopping cart database (chọn sản phẩm, mua hàng, thanh toán). Bổ sung từ form sản phẩm, nhóm chat hỗ trợ, email Contact Us.',
            },
            {
              title: 'Tracking Files (Các tệp theo dõi)',
              text: 'Cookies (lưu trạng thái đăng nhập, giỏ hàng, lịch sử duyệt). Web beacons / Pixel theo dõi (ảnh siêu nhỏ vô hình đo mở email, lượt truy cập). Flash cookies (bền vững hơn cookie trình duyệt). Apps (hành vi, vị trí địa lý, mã định danh thiết bị).',
            },
          ],
        },
        {
          type: 'prose',
          text: '<strong>Big Data → Databases & Data Warehouses → Data Mining & Profiling:</strong> Hàng nghìn tỷ tương tác mỗi ngày được tổng hợp, làm sạch và khai phá bằng phần mềm business analytics / web analytics để dự đoán ý định mua chỉ trong vài mili-giây.',
        },
        {
          type: 'subHeading',
          text: '4.4.5. Hệ thống CRM 4 tầng & Tuân thủ GDPR',
        },
        {
          type: 'diagram',
          diagramId: 'crm-stack',
        },
        {
          type: 'photoPair',
          images: [images.analyticsChart, images.aiNetwork],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'shield',
          title: 'CRM 360° — Nhà cung cấp & Pháp lý',
          text: 'Các nền tảng hàng đầu: Oracle, SAP, Microsoft, Salesforce, SugarCRM (đa số dạng Cloud/SaaS). Mục tiêu tối thượng là góc nhìn 360 độ (360-degree view) về khách hàng để tăng giá trị vòng đời (high lifetime value). Thách thức lớn với doanh nghiệp toàn cầu dùng CRM đám mây là tuân thủ nghiêm ngặt quy định bảo vệ dữ liệu EU GDPR.',
        },
        {
          type: 'subHeading',
          text: 'Bảng tổng kết nhanh Chương 4',
        },
        {
          type: 'table',
          headers: ['Trụ cột Chương 4', 'Từ khóa bắt buộc phải nhớ', 'Ví dụ điển hình'],
          rows: [
            ['4.1 Tổng quan E-marketing', '2 mục tiêu; vòng lặp 4 bước; 4P → 4C; 4C mới (Co-creation, Currency, Communal activation, Conversation); 8 thuật ngữ', 'LEGO Ideas, Grab'],
            ['4.2 Người tiêu dùng trực tuyến', '3 nền tảng (Desktop/Tablet/Smartphone); dấu vết số; khảo sát online + incentive', 'Google Forms + mã giảm giá'],
            ['4.3 Chiến lược Digital Marketing', '4 chiến lược giá (Free, Versioning, Bundling, Dynamic); Omni-channel (9 lõi + kênh); Personalization/Retargeting/Chatbot', 'Netflix/Spotify, Thế Giới Di Động'],
            ['4.4 Công nghệ & Dữ liệu', 'Ad Network 5 bước; Logs + Registration + Cart; Cookies/Beacons/Apps; Big Data & Mining; CRM 360° & GDPR', 'Salesforce/Oracle CRM, Google Display Network'],
          ],
        },
      ],
    },
  ],
};
