import { images } from '../images.js';

export const ch5 = {
  id: 'ch5',
  number: '5',
  title: 'An ninh và Thanh toán điện tử',
  cover: images.sakuraRiver,
  sections: [
    {
      id: 'ch5-1',
      title: '5.1. Môi trường an ninh & 16 rủi ro, mối đe dọa chính',
      blocks: [
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'Rủi ro góc độ Người tiêu dùng (Consumer)',
              text: 'Không nhận được hàng hóa/dịch vụ đúng mô tả hoặc tương xứng số tiền đã trả; lộ lọt thông tin cá nhân và dữ liệu tài chính.',
            },
            {
              title: 'Rủi ro góc độ Người bán (Merchant)',
              text: 'Bị quỵt nợ, thanh toán bằng thẻ tín dụng bị đánh cắp, chứng từ chuyển khoản giả mạo hoặc giao dịch bị đảo ngược gian lận.',
            },
          ],
        },
        {
          type: 'case',
          image: images.dataServer,
          title: 'Thị trường kinh tế ngầm (The Underground Economy Marketplace)',
          text: 'Dữ liệu thẻ, tài khoản ngân hàng, thông tin định danh cá nhân sau khi bị đánh cắp thường được trao đổi tại các sàn thương mại ngầm (Dark Web). Động lực kinh tế sinh lợi cao thúc đẩy các cuộc tấn công nhắm vào cổng TMĐT diễn ra liên tục.',
        },
        {
          type: 'subHeading',
          text: 'Hệ thống 16 rủi ro và mối đe dọa an ninh chính trong TMĐT',
        },
        {
          type: 'table',
          headers: ['STT', 'Mối đe dọa / Rủi ro', 'Cơ chế & Các biến thể cần nhớ'],
          rows: [
            ['1', 'Malicious Code (Mã độc)', 'Virus (cần người kích hoạt để nhân bản); Worm / Sâu máy tính (tự nhân bản lây qua mạng); Ransomware (khóa dữ liệu tống tiền); Trojan Horse (ngụy trang mở backdoor); Botnet (mạng máy tính ma tấn công diện rộng).'],
            ['2', 'Potentially Unwanted Programs (PUPs)', 'Cài ngầm không được chấp thuận: Adware (quảng cáo quấy nhiễu), Browser Parasites (chiếm quyền trình duyệt), Spyware (gián điệp hành vi, trộm mật khẩu).'],
            ['3', 'Phishing (Lừa đảo trực tuyến)', 'Email/website giả lập ngân hàng hoặc thương hiệu uy tín để chiếm đoạt thông tin; biến thể Vishing (lừa đảo qua cuộc gọi).'],
            ['4', 'Hacking, Cybervandalism & Hacktivism', 'Hacking (xâm nhập trái phép máy chủ/CSDL); Cybervandalism (phá hoại, defacement trang chủ); Hacktivism (tấn công vì mục đích chính trị/xã hội).'],
            ['5', 'Data Breaches (Rò rỉ dữ liệu)', 'Thất thoát CSDL khách hàng (định danh, thẻ, lịch sử mua) do lỗi cấu hình máy chủ hoặc bị khai thác lỗ hổng.'],
            ['6', 'Credit Card Fraud / Theft', 'Dùng thông tin thẻ bị đánh cắp mua sắm online, gây thiệt hại cho chủ thẻ và chi phí bồi hoàn cho người bán.'],
            ['7', 'Identity Fraud / Theft', 'Mạo danh cá nhân mở hạn mức tín dụng mới hoặc thực hiện hành vi kinh tế phi pháp.'],
            ['8', 'Spoofing, Pharming & Junk Websites', 'Spoofing (giả IP, email người gửi); Pharming (nhiễm độc DNS tự chuyển hướng sang tên miền giả); Spam Websites (thao túng SEO, phát tán mã độc).'],
            ['9', 'Sniffing & Man-in-the-Middle (MitM)', 'Sniffing (chặn bắt gói tin trên mạng/Wi-Fi không mã hóa); MitM (đứng giữa máy trạm và máy chủ để theo dõi hoặc sửa dữ liệu).'],
            ['10', 'DoS & DDoS (Từ chối dịch vụ)', 'Gửi lưu lượng truy cập khổng lồ từ nhiều nguồn làm cạn tài nguyên máy chủ, khiến người dùng thực không thể giao dịch.'],
            ['11', 'Insider Attacks (Tấn công nội bộ)', 'Gian lận hoặc phá hoại từ nhân sự/quản trị viên nội bộ có sẵn đặc quyền truy cập.'],
            ['12', 'Poorly Designed Software', 'Lỗ hổng mã nguồn ứng dụng web (SQL Injection, XSS) do kiểm thử không đạt chuẩn.'],
            ['13', 'Social Network Security Issues', 'Lợi dụng niềm tin qua liên kết độc hại, chiếm đoạt tài khoản MXH để thao túng người quen.'],
            ['14', 'Mobile Platform Security Issues', 'Cài ứng dụng lạ qua tệp APK, mất thiết bị di động hoặc kết nối Wi-Fi công cộng kém bảo mật.'],
            ['15', 'Cloud Security Issues', 'Cấu hình sai quyền kho lưu trữ (S3 Buckets), rò rỉ API key hoặc gián đoạn dịch vụ từ nhà cung cấp hạ tầng.'],
            ['16', 'IoT Security Issues', 'Thiết bị ngoại vi (camera giám sát, máy POS) không cập nhật firmware, dùng mật khẩu mặc định, dễ bị biến thành nguồn Botnet.'],
          ],
        },
      ],
    },
    {
      id: 'ch5-2',
      title: '5.2. An ninh TMĐT: 3 lớp bảo vệ, Mã hóa & Chữ ký số',
      blocks: [
        {
          type: 'subHeading',
          text: '5.2.1. Mô hình ba lớp bảo vệ đồng tâm (Lõi: DATA)',
        },
        {
          type: 'diagram',
          diagramId: 'security-layers',
        },
        {
          type: 'subHeading',
          text: '5.2.2. 6 chiều kích an ninh TMĐT & Sự đánh đổi',
        },
        {
          type: 'table',
          headers: ['Tiêu chí', 'Góc nhìn Khách hàng (Consumer)', 'Góc nhìn Người bán (Merchant)'],
          rows: [
            ['Tính toàn vẹn (Integrity)', 'Đơn hàng, thanh toán không bị chỉnh sửa trái phép trên đường truyền.', 'Số lượng đặt, đơn giá, số dư kho không bị can thiệp trái phép.'],
            ['Tính chống chối bỏ (Nonrepudiation)', 'Người bán không thể phủ nhận đã nhận tiền và xác nhận giao dịch.', 'Khách hàng không thể chối bỏ việc đặt hàng hay ủy quyền chuyển khoản.'],
            ['Tính xác thực (Authenticity)', 'Đang giao tiếp đúng với bên bán hợp pháp, không phải trang giả.', 'Khách hàng chính là chủ sở hữu thực của tài khoản và phương tiện thanh toán.'],
            ['Tính bí mật (Confidentiality)', 'Dữ liệu cá nhân, thông tin thẻ được giấu kín khỏi bên không có quyền.', 'Kế hoạch kinh doanh, hồ sơ đối tác, doanh thu không bị đánh cắp.'],
            ['Quyền riêng tư (Privacy)', 'Toàn quyền kiểm soát và giới hạn thu thập/khai thác thông tin cá nhân.', 'Khai thác dữ liệu đúng chính sách và pháp luật bảo vệ dữ liệu.'],
            ['Tính sẵn sàng (Availability)', 'Truy cập, chọn món và mua sắm ổn định bất kỳ lúc nào.', 'Máy chủ, hệ thống thanh toán hoạt động liên tục không đình trệ.'],
          ],
        },
        {
          type: 'callout',
          variant: 'gold',
          icon: 'scale',
          title: 'Sự đánh đổi trong quản trị an ninh (Trade-offs)',
          text: 'Tăng cường an ninh quá chặt thường làm giảm trải nghiệm mượt mà (thêm bước xác thực, tăng tỷ lệ bỏ giỏ hàng). Doanh nghiệp đồng thời phải cân đối giữa tính ẩn danh hợp pháp (Anonymity) của cá nhân và yêu cầu bảo đảm an toàn trật tự công cộng (Public Safety).',
        },
        {
          type: 'subHeading',
          text: '5.2.3. Cơ chế mã hóa dữ liệu (Encryption)',
        },
        {
          type: 'grid',
          cols: 3,
          items: [
            { title: 'Mã hóa đối xứng (Symmetric)', text: 'Dùng chung 1 khóa bí mật để mã hóa và giải mã. Rất nhanh nhưng gặp khó ở khâu phân phối khóa an toàn.' },
            { title: 'Mã hóa bất đối xứng (Public Key)', text: 'Cặp khóa toán học liên kết: Public Key (công bố rộng rãi) và Private Key (giữ tuyệt mật). Dữ liệu mã hóa bằng Public Key chỉ giải được bằng Private Key tương ứng.' },
            { title: 'Session Key & Digital Envelope', text: 'Kết hợp tốc độ đối xứng và an toàn công khai: sinh Session Key dùng 1 lần, mã hóa bằng Public Key máy chủ tạo Phong bì số (Digital Envelope), rồi trao đổi luồng dữ liệu bằng Session Key.' },
          ],
        },
        {
          type: 'subHeading',
          text: 'Chữ ký số vs. Chữ ký tay truyền thống',
        },
        {
          type: 'prose',
          text: '<strong>Chữ ký điện tử (Electronic Signature)</strong> là khái niệm tổng quát (tên gõ cuối email, ảnh chữ ký, OTP). <strong>Chữ ký số (Digital Signature)</strong> là dạng chuyên biệt dùng mật mã bất đối xứng kết hợp hàm băm (Hash Function) tạo tính xác thực và toàn vẹn tuyệt đối.',
        },
        {
          type: 'table',
          headers: ['Tiêu chí', 'Chữ ký tay truyền thống', 'Chữ ký số (Digital Signature)'],
          rows: [
            ['Bản chất xác thực', 'Đặc điểm chữ viết tay cá nhân', 'Cặp khóa mật mã (Private / Public Key)'],
            ['Hình thức thể hiện', 'Mực viết trên văn bản giấy vật lý', 'Chuỗi nhị phân mã hóa gắn vào tài liệu số'],
            ['Bảo vệ nội dung', 'Dễ bị sửa đổi một phần sau khi ký', 'Mọi chỉnh sửa dữ liệu gốc làm sai lệch mã băm, chữ ký mất hiệu lực ngay'],
            ['Thời gian & Chi phí', 'Cần in ấn, vận chuyển, gặp gỡ vật lý', 'Thực hiện tức thì trên môi trường mạng mọi lúc'],
            ['Kiểm tra pháp lý', 'Cảm quan hoặc giám định chữ viết', 'Xác thực tự động chính xác qua phần mềm giải mã'],
          ],
        },
        {
          type: 'diagram',
          diagramId: 'digital-signature',
        },
        {
          type: 'subHeading',
          text: 'Hạ tầng PKI, Tổ chức chứng thực CA & Giao thức kênh truyền',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            {
              title: 'PKI & Các tổ chức CA tiêu biểu',
              text: 'PKI (Public Key Infrastructure) gồm công nghệ, quy trình, chính sách, pháp lý để phân phối, quản lý, thu hồi chứng thư số (Digital Certificate). CA quốc tế: DigiCert, Sectigo (Comodo), GoDaddy, GlobalSign, VeriSign. CA Việt Nam: VNPT-CA, Viettel-CA, FPT-CA, BKAV-CA (khai hải quan, thuế điện tử, hóa đơn điện tử).',
            },
            {
              title: 'Giao thức bảo mật kênh truyền',
              text: 'SSL / TLS: kênh mật mã giữa trình duyệt và máy chủ qua cơ chế Handshake bảo vệ URL, cookie, số thẻ (TLS kế thừa SSL). HTTPS: HTTP trên nền TLS. HSTS: ép buộc trình duyệt chỉ dùng HTTPS, chống hạ cấp giao thức. WPA3: chuẩn mã hóa Wi-Fi mới nhất chống nghe lén vô tuyến.',
            },
          ],
        },
        {
          type: 'subHeading',
          text: '5.2.4. 6 biện pháp bảo đảm an toàn cho hệ thống TMĐT',
        },
        {
          type: 'chips',
          items: [
            'Firewalls & Proxy Servers',
            'IDS / IPS (Phát hiện & ngăn xâm nhập)',
            'VPN (Đường hầm mã hóa)',
            'Antivirus & Patch Management',
            'Least Privilege, MFA & Đào tạo nhận thức',
            'Security Audits & System Logs',
          ],
        },
        {
          type: 'photoPair',
          images: [images.cyberLock, images.aiNetwork],
        },
      ],
    },
    {
      id: 'ch5-3',
      title: '5.3. Hệ thống thanh toán điện tử (E-payment)',
      blocks: [
        {
          type: 'subHeading',
          text: '1. 5 phương thức thanh toán điện tử chính',
        },
        {
          type: 'grid',
          cols: 2,
          items: [
            { title: 'Thẻ tín dụng / Ghi nợ trực tuyến (Online Cards)', text: 'Cổng trung gian đối soát với ngân hàng phát hành. Phí chiết khấu giao dịch (MDR) khá cao đối với đơn hàng siêu nhỏ (Micro-payments).' },
            { title: 'Thanh toán thay thế (Alternative Payment)', text: 'Ví điện tử và cổng trung gian (PayPal, MoMo, ZaloPay, VNPay) liên kết trực tiếp tài khoản ngân hàng, hạn chế chia sẻ trực tiếp số thẻ cho website bán lẻ.' },
            { title: 'Thanh toán di động (Mobile Payments)', text: 'Quét mã QR hoặc giao tiếp trường gần (NFC) qua Apple Pay, Google Wallet trên thiết bị di động.' },
            { title: 'Tiền mã hóa (Cryptocurrencies)', text: 'Phi tập trung dựa trên sổ cái phân tán (Blockchain), loại bỏ trung gian tài chính nhưng biến động thị giá cao.' },
            { title: 'Hóa đơn & thanh toán điện tử (EBPP)', text: 'Tự động hóa xuất trình và thanh toán hóa đơn dịch vụ định kỳ (điện nước, viễn thông) trực tuyến.' },
          ],
        },
        {
          type: 'photoPair',
          images: [images.paymentTerminal, images.creditCard],
        },
        {
          type: 'subHeading',
          text: '2. Lợi ích và hạn chế của thanh toán điện tử',
        },
        {
          type: 'table',
          headers: ['Khía cạnh', 'Lợi ích mang lại', 'Rào cản & Hạn chế'],
          rows: [
            ['Khách hàng (Consumers)', 'Giao dịch 24/7 tức thì, không cần mang tiền mặt, dễ lưu vết chi tiêu cá nhân.', 'Rủi ro lừa đảo thông tin thẻ, lộ dữ liệu tài chính, phụ thuộc kết nối thiết bị.'],
            ['Doanh nghiệp (Merchants)', 'Thu hồi công nợ nhanh, tiết giảm chi phí kiểm đếm tiền mặt, phục vụ toàn cầu.', 'Chịu phí giao dịch cổng thanh toán, chi phí kỹ thuật, nguy cơ gian lận thẻ.'],
            ['Nền kinh tế (Economy)', 'Minh bạch tài chính, thu hẹp kinh tế ngầm, giảm chi phí in ấn và lưu thông tiền tệ.', 'Rủi ro an ninh mạng quy mô hệ thống; đòi hỏi năng lực kiểm soát rủi ro tài chính cao.'],
          ],
        },
        {
          type: 'subHeading',
          text: '3. 5 điều kiện phát triển bền vững',
        },
        {
          type: 'steps',
          items: [
            '<strong>Hạ tầng viễn thông – CNTT ổn định:</strong> Mạng di động và băng thông rộng phủ khắp, khả năng phục hồi dữ liệu cao.',
            '<strong>Chuẩn mực an toàn bảo mật nghiêm ngặt:</strong> Xác thực hai bước (2FA/MFA), sinh trắc học và phòng vệ gian lận ứng dụng máy học.',
            '<strong>Hành lang pháp lý hoàn thiện:</strong> Bảo vệ người tiêu dùng, xử lý tranh chấp khiếu nại minh bạch và quy chuẩn bảo vệ dữ liệu cá nhân.',
            '<strong>Hệ sinh thái tài chính tích hợp:</strong> Thanh toán liên ngân hàng thông suốt theo thời gian thực (Real-time).',
            '<strong>Niềm tin và kỹ năng số của xã hội:</strong> Nâng cao nhận biết rủi ro và kỹ năng phòng chống gian lận trực tuyến.',
          ],
        },
      ],
    },
  ],
};
