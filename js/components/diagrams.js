import { icons } from '../icons.js';

// Simple deterministic digest simulator for demonstrating Digital Signature integrity
function demoDigest(str) {
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex = (n) => (n >>> 0).toString(16).padStart(8, '0').toUpperCase();
  return `${hex(h1)}-${hex(h2)}-${hex(h1 ^ h2)}-${hex((h1 + h2) | 0)}`;
}

const diagramBuilders = {
  'chaffey-rings': {
    title: 'Intranet — Extranet — Internet (Dave Chaffey)',
    render(el) {
      const data = {
        intranet: {
          title: 'Intranet (Mạng nội bộ — Lõi trong cùng)',
          body: 'Dành riêng cho nội bộ doanh nghiệp (Company only), thường do bộ phận IT quản trị nhằm chia sẻ dữ liệu nhân sự, quy trình vận hành và tài liệu tác nghiệp nội bộ.',
        },
        extranet: {
          title: 'Extranet (Mạng ngoại bộ — Lớp giữa)',
          body: 'Cung cấp quyền truy cập có kiểm soát cho đối tác chiến lược bên ngoài: nhà cung cấp, khách hàng doanh nghiệp, cộng tác viên (Suppliers, customers, collaborators) phục vụ thu mua và marketing.',
        },
        internet: {
          title: 'Internet (Mạng toàn cầu — Lớp ngoài cùng)',
          body: 'Kết nối mở với toàn thế giới (The world), nơi doanh nghiệp xúc tiến thương mại, truyền thông thương hiệu và bán lẻ trực tiếp tới công chúng.',
        },
      };
      let active = 'intranet';
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="concentric-wrap">
            <svg class="concentric-ring-svg" viewBox="0 0 280 280" role="img" aria-label="Intranet Extranet Internet">
              <circle class="ring-node" data-ring="internet" cx="140" cy="140" r="128" fill="${active === 'internet' ? '#cf527d' : '#fde4ed'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="${active === 'internet' ? '#fff' : '#63394d'}" pointer-events="none">Internet</text>
              <circle class="ring-node" data-ring="extranet" cx="140" cy="140" r="88" fill="${active === 'extranet' ? '#cf527d' : '#f9cadb'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="${active === 'extranet' ? '#fff' : '#4a2638'}" pointer-events="none">Extranet</text>
              <circle class="ring-node" data-ring="intranet" cx="140" cy="140" r="48" fill="${active === 'intranet' ? '#ae3962' : '#f2a3be'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="${active === 'intranet' ? '#fff' : '#331926'}" pointer-events="none">Intranet</text>
            </svg>
            <div class="diagram-detail-card">
              <h4>${data[active].title}</h4>
              <p class="prose">${data[active].body}</p>
            </div>
          </div>
        `;
        el.querySelectorAll('.ring-node').forEach((n) => {
          n.addEventListener('click', () => {
            active = n.dataset.ring;
            draw();
          });
        });
      };
      draw();
    },
  },

  msdp: {
    title: 'Mô hình ngang MSDP',
    render(el) {
      const stages = [
        { k: 'M', lbl: 'Marketing', title: 'M — Marketing, Research, Advertising', body: 'Tiếp thị, nghiên cứu thị trường, quảng cáo. Sử dụng website giới thiệu (Brochureware), tối ưu hóa công cụ tìm kiếm (SEO) và mạng quảng cáo số.' },
        { k: 'S', lbl: 'Sale / Contract', title: 'S — Sale / Contract', body: 'Bán hàng và giao kết hợp đồng. Hệ thống website tích hợp giỏ hàng, hoàn tất đơn và chữ ký điện tử.' },
        { k: 'D', lbl: 'Delivery', title: 'D — Delivery', body: 'Phân phối hàng hóa số (Digital delivery) qua tải tệp trực tuyến hoặc tích hợp phần mềm vận tải, kết nối nhà xe và đơn vị logistics (link with suppliers).' },
        { k: 'P', lbl: 'Payment', title: 'P — Payment', body: 'Thanh toán điện tử (E-payment) hoặc tích hợp cổng thanh toán bên thứ ba: thẻ ngân hàng, cổng trung gian, ví điện tử.' },
      ];
      let idx = 0;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="msdp-rail">
            ${stages.map((s, i) => `
              <button class="msdp-node ${i === idx ? 'active' : ''}" data-i="${i}">
                <span class="letter">${s.k}</span>
                <span class="lbl">${s.lbl}</span>
              </button>
            `).join('')}
          </div>
          <div class="diagram-detail-card">
            <h4>${stages[idx].title}</h4>
            <p class="prose">${stages[idx].body}</p>
          </div>
        `;
        el.querySelectorAll('.msdp-node').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  imbsa: {
    title: 'Cấu trúc 5 tầng IMBSA (UNCTAD)',
    render(el) {
      const layers = [
        { num: '5', name: 'Applications (Ứng dụng)', focus: 'Triển khai thực tế (B2C, B2B, B2G), xây dựng hệ thống website TMĐT an toàn.', leaders: 'Doanh nghiệp (B2C, B2B), Chính phủ (B2G)', helpers: 'ITC, UNCTAD, UNDP, World Bank (InfoDev)' },
        { num: '4', name: 'Sectoral rules (Quy tắc ngành)', focus: 'Tiêu chuẩn, hướng dẫn, chính sách riêng biệt của từng ngành kinh tế.', leaders: 'Hiệp hội ngành hàng, WTO, tổ chức chuyên ngành quốc tế', helpers: 'UNCTAD, WB, UNDP, OECD, ICC' },
        { num: '3', name: 'Basic rules (Quy tắc cơ bản)', focus: 'Quy định pháp lý nền tảng, sở hữu trí tuệ, quản trị tên miền.', leaders: 'WTO, WIPO, UNCITRAL, ICANN', helpers: 'UNCTAD, OECD, GBA, GIIC' },
        { num: '2', name: 'Messages (Thông điệp / Chuẩn dữ liệu)', focus: 'Chuẩn hóa định dạng trao đổi thông tin, giao thức mạng.', leaders: 'ISO, ITU, ISOC, UNECE/CEFACT, W3C', helpers: 'UNCTAD, cơ quan tiêu chuẩn quốc gia' },
        { num: '1', name: 'Infrastructure (Hạ tầng)', focus: 'Hạ tầng viễn thông, mạng vật lý và thiết bị phần cứng.', leaders: 'ITU, World Bank, khối viễn thông tư nhân, chính phủ', helpers: 'UNCTAD' },
      ];
      let idx = 0;
      const draw = () => {
        const cur = layers[idx];
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="concentric-wrap">
            <div class="stack-layers">
              ${layers.map((l, i) => `
                <button class="stack-layer-btn ${i === idx ? 'active' : ''}" data-i="${i}">
                  <strong>${l.num}. ${l.name}</strong>
                  ${icons.chevRight('icon icon-sm')}
                </button>
              `).join('')}
            </div>
            <div class="diagram-detail-card">
              <h4>Tầng ${cur.num}: ${cur.name}</h4>
              <p class="prose"><strong>Trọng tâm:</strong> ${cur.focus}</p>
              <p class="prose"><strong>Đơn vị dẫn dắt:</strong> ${cur.leaders}</p>
              <p class="prose"><strong>Đơn vị hỗ trợ:</strong> ${cur.helpers}</p>
            </div>
          </div>
        `;
        el.querySelectorAll('.stack-layer-btn').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  omnichannel: {
    title: 'Kiến trúc Omni-channel (9 phân hệ lõi + 11 kênh vệ tinh)',
    render(el) {
      const core = [
        '1. Sản phẩm & Tồn kho',
        '2. Quản lý Khuyến mãi',
        '3. CRM & Loyalty',
        '4. Cung ứng & Giao vận',
        '5. Hệ thống kho bãi (WMS)',
        '6. Bảo hành & Hậu mãi',
        '7. Báo cáo & Phân tích',
        '8. Workflow',
        '9. Tài chính & Kế toán',
      ];
      const channels = [
        'Mobile Application',
        'Web Store',
        'Hệ thống máy POS',
        'Ứng dụng Loyalty',
        'Online KIOSK',
        'OTT / Zalo / Messenger',
        'Social Plugin',
        'Chatbot AI',
        'mSale',
        'Affiliate',
        'Marketplace (Sàn TMĐT)',
      ];
      el.innerHTML = `
        <div class="diagram-head"><h3>${this.title}</h3></div>
        <div class="omni-layout">
          <div class="omni-cluster">
            <h4>Core System</h4>
            <div class="chip-cloud">
              ${core.map((c) => `<span class="mini-chip gold">${c}</span>`).join('')}
            </div>
          </div>
          <div class="omni-cluster">
            <h4>Kênh bán hàng vệ tinh</h4>
            <div class="chip-cloud">
              ${channels.map((c) => `<span class="mini-chip">${c}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    },
  },

  porter5: {
    title: '5 áp lực cạnh tranh của Michael Porter trong TMĐT',
    render(el) {
      const forces = [
        { k: 'substitutes', label: 'Sản phẩm thay thế', body: 'Gia tăng nhanh nhờ phương thức số vượt trội: nền tảng chiếu phim trực tuyến thay thiết bị vật lý, đặt vé online thay phòng vé vật lý.' },
        { k: 'buyers', label: 'Quyền lực khách hàng', body: 'Tăng vọt nhờ minh bạch hóa thông tin giá, thông số kỹ thuật và đánh giá sản phẩm trên diện rộng.' },
        { k: 'suppliers', label: 'Quyền lực nhà cung cấp', body: 'Giảm khi bên mua có nhiều lựa chọn đầu vào; tuy nhiên nhà cung cấp lớn có thể bán thẳng (DTC) để bỏ bớt trung gian.' },
        { k: 'entry', label: 'Rào cản gia nhập', body: 'Hạ tầng ban đầu giảm mạnh (không cần cửa hàng vật lý), nhưng rào cản từ first-mover advantages và hiệu ứng mạng lưới lại kiên cố hơn.' },
        { k: 'rivalry', label: 'Cạnh tranh nội ngành', body: 'Áp lực cạnh tranh giá tăng cao trong khi ranh giới thị trường địa lý bị xóa nhòa.' },
      ];
      let idx = 0;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="diagram-tabs">
            ${forces.map((f, i) => `<button class="diagram-tab ${i === idx ? 'active' : ''}" data-i="${i}">${f.label}</button>`).join('')}
          </div>
          <div class="diagram-detail-card">
            <h4>${forces[idx].label}</h4>
            <p class="prose">${forces[idx].body}</p>
          </div>
        `;
        el.querySelectorAll('.diagram-tab').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  sdlc: {
    title: 'Vòng đời phát triển hệ thống SDLC (5 giai đoạn)',
    render(el) {
      const phases = [
        { lbl: '1. Phân tích', title: 'Phân tích / Lập kế hoạch (Systems Analysis / Planning)', body: 'Xác định mục tiêu kinh doanh (Business objectives), chức năng hệ thống (System functionality) và yêu cầu thông tin (Information requirements).' },
        { lbl: '2. Thiết kế', title: 'Thiết kế hệ thống (System Design)', body: 'Chuyển từ thiết kế logic (luồng dữ liệu, nghiệp vụ) sang thiết kế vật lý (phần cứng, phần mềm, máy chủ, băng thông, CSDL).' },
        { lbl: '3. Xây dựng', title: 'Xây dựng hệ thống (Build & Host)', body: 'Hai quyết định độc lập: tự phát triển (In-house) hay thuê ngoài (Outsourcing); tự đặt máy chủ hay thuê Web hosting provider.' },
        { lbl: '4. Kiểm thử', title: 'Kiểm thử hệ thống (5 loại)', body: 'Unit testing, System testing, Acceptance testing, A/B testing (Split testing) và Multivariate testing.' },
        { lbl: '5. Bảo trì', title: 'Triển khai, Bảo trì & Tối ưu hóa', body: 'Sửa lỗi, vá bảo mật, benchmarking đối thủ, tối ưu hiệu suất (Page Content, Page Generation, Page Delivery). Chi phí bảo trì năm ~ chi phí đầu tư ban đầu.' },
      ];
      let idx = 0;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="diagram-tabs">
            ${phases.map((p, i) => `<button class="diagram-tab ${i === idx ? 'active' : ''}" data-i="${i}">${p.lbl}</button>`).join('')}
          </div>
          <div class="diagram-detail-card">
            <h4>${phases[idx].title}</h4>
            <p class="prose">${phases[idx].body}</p>
          </div>
        `;
        el.querySelectorAll('.diagram-tab').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  'mix-4p-4c': {
    title: 'Chuyển dịch Marketing Mix: 4P → 4C → 4C kỷ nguyên số',
    render(el) {
      const sets = [
        { id: 'p', lbl: '4P (Doanh nghiệp)', items: ['Product (Sản phẩm)', 'Price (Giá bán)', 'Place (Phân phối)', 'Promotion (Chiêu thị)'] },
        { id: 'c', lbl: '4C (Khách hàng)', items: ['Consumer (Wants & needs)', 'Costs (Cost to satisfy)', 'Convenience (Ease of buying)', 'Communication (Give & take)'] },
        { id: 'd', lbl: '4C mới (Kỷ nguyên số)', items: ['Co-creation (LEGO Ideas)', 'Currency (Dynamic pricing — Grab)', 'Communal activation (Airbnb)', 'Conversation (Review Shopee)'] },
      ];
      let idx = 2;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="diagram-tabs">
            ${sets.map((s, i) => `<button class="diagram-tab ${i === idx ? 'active' : ''}" data-i="${i}">${s.lbl}</button>`).join('')}
          </div>
          <div class="info-grid two-col">
            ${sets[idx].items.map((t) => `<div class="info-tile"><div class="info-tile-title">${t}</div></div>`).join('')}
          </div>
        `;
        el.querySelectorAll('.diagram-tab').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  'ad-network': {
    title: 'Quy trình 5 bước của Advertising Network',
    render(el) {
      const steps = [
        'Bước 1: Người tiêu dùng (Consumer) yêu cầu một trang web từ website thành viên (Merchant / Publisher site) thuộc mạng quảng cáo.',
        'Bước 2: Máy chủ website thành viên kết nối tới máy chủ quảng cáo (Ad server) của mạng quảng cáo bên thứ ba.',
        'Bước 3: Ad server đọc tệp theo dõi (cookie) trên thiết bị và kiểm tra cơ sở dữ liệu hồ sơ người dùng (User Profile Database).',
        'Bước 4: Ad server lựa chọn và phân phối quảng cáo hiển thị phù hợp nhất theo lịch sử mua hàng, sở thích, nhân khẩu học.',
        'Bước 5: Mạng quảng cáo tiếp tục theo dõi người dùng xuyên suốt các website khác qua tracking files để phân phối retargeting/behavioral targeting.',
      ];
      let idx = 0;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="diagram-tabs">
            ${steps.map((_, i) => `<button class="diagram-tab ${i === idx ? 'active' : ''}" data-i="${i}">Bước ${i + 1}</button>`).join('')}
          </div>
          <div class="diagram-detail-card">
            <p class="prose">${steps[idx]}</p>
          </div>
        `;
        el.querySelectorAll('.diagram-tab').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  'crm-stack': {
    title: 'Kiến trúc luồng dữ liệu CRM (4 tầng từ dưới lên)',
    render(el) {
      const tiers = [
        { num: '4', name: 'Phân tích & khai thác', body: 'Business intelligence, Data mining, Analysis and reporting, Modeling phục vụ Marketing campaign management, Advertising campaign management và Behavioral targeting.' },
        { num: '3', name: 'Lưu trữ và tổng hợp', body: 'Data aggregation, Data cleaning, Customer database, Data warehouse.' },
        { num: '2', name: 'Xử lý giao dịch', body: 'Transaction processing và Operational data collection.' },
        { num: '1', name: 'Customer Touch Points', body: 'Telephone, Sales force, Website, In-store, Social networks, Mail (Email/Thư tín).' },
      ];
      let idx = 0;
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="concentric-wrap">
            <div class="stack-layers">
              ${tiers.map((t, i) => `
                <button class="stack-layer-btn ${i === idx ? 'active' : ''}" data-i="${i}">
                  <strong>Tầng ${t.num}: ${t.name}</strong>
                  ${icons.chevRight('icon icon-sm')}
                </button>
              `).join('')}
            </div>
            <div class="diagram-detail-card">
              <h4>Tầng ${tiers[idx].num}: ${tiers[idx].name}</h4>
              <p class="prose">${tiers[idx].body}</p>
            </div>
          </div>
        `;
        el.querySelectorAll('.stack-layer-btn').forEach((b) => {
          b.addEventListener('click', () => {
            idx = Number(b.dataset.i);
            draw();
          });
        });
      };
      draw();
    },
  },

  'security-layers': {
    title: '3 lớp bảo vệ an ninh TMĐT (Lõi: DATA)',
    render(el) {
      const data = {
        tech: {
          title: 'Lớp 1 (Trong cùng) — Giải pháp công nghệ',
          body: 'Mã hóa, chữ ký số, hạ tầng PKI, tường lửa, hệ thống IDS/IPS, giải pháp diệt virus và bảo mật kênh truyền (SSL/TLS, HTTPS).',
        },
        org: {
          title: 'Lớp 2 (Trung gian) — Chính sách và quy trình tổ chức',
          body: 'Phân định trách nhiệm, phân quyền tối thiểu (Least Privilege), sao lưu khôi phục thảm họa, quy trình ứng cứu sự cố và kiểm toán định kỳ.',
        },
        law: {
          title: 'Lớp 3 (Ngoài cùng) — Luật pháp và tiêu chuẩn ngành',
          body: 'Luật Giao dịch điện tử, Luật An ninh mạng, tiêu chuẩn kỹ thuật bắt buộc của ngành tài chính (PCI-DSS).',
        },
      };
      let active = 'tech';
      const draw = () => {
        el.innerHTML = `
          <div class="diagram-head"><h3>${this.title}</h3></div>
          <div class="concentric-wrap">
            <svg class="concentric-ring-svg" viewBox="0 0 280 280" role="img" aria-label="Security Layers">
              <circle class="ring-node" data-ring="law" cx="140" cy="140" r="128" fill="${active === 'law' ? '#cf527d' : '#fde4ed'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="${active === 'law' ? '#fff' : '#63394d'}" pointer-events="none">Luật pháp & Tiêu chuẩn</text>
              <circle class="ring-node" data-ring="org" cx="140" cy="140" r="90" fill="${active === 'org' ? '#cf527d' : '#f9cadb'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="${active === 'org' ? '#fff' : '#4a2638'}" pointer-events="none">Chính sách tổ chức</text>
              <circle class="ring-node" data-ring="tech" cx="140" cy="140" r="54" fill="${active === 'tech' ? '#ae3962' : '#f2a3be'}" stroke="#bc8e5b" stroke-width="1.5"/>
              <text x="140" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="${active === 'tech' ? '#fff' : '#331926'}" pointer-events="none">Công nghệ</text>
              <text x="140" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="${active === 'tech' ? '#fff' : '#331926'}" pointer-events="none">DATA</text>
            </svg>
            <div class="diagram-detail-card">
              <h4>${data[active].title}</h4>
              <p class="prose">${data[active].body}</p>
            </div>
          </div>
        `;
        el.querySelectorAll('.ring-node').forEach((n) => {
          n.addEventListener('click', () => {
            active = n.dataset.ring;
            draw();
          });
        });
      };
      draw();
    },
  },

  'digital-signature': {
    title: 'Quy trình Ký số & Xác minh Chữ ký số',
    render(el) {
      let original = 'Hop dong mua ban so #2026-TMĐT: 50.000.000 VND';
      let received = original;
      const update = () => {
        const fp1 = demoDigest(original);
        const fp2 = demoDigest(received);
        const match = fp1 === fp2;
        el.querySelector('#ds-fp1').textContent = fp1;
        el.querySelector('#ds-fp2').textContent = fp2;
        const statusEl = el.querySelector('#ds-status');
        statusEl.className = `sim-status ${match ? 'valid' : 'invalid'}`;
        statusEl.innerHTML = match
          ? `${icons.checkCircle('icon icon-sm')} Hợp lệ`
          : `${icons.alert('icon icon-sm')} Không hợp lệ`;
      };
      el.innerHTML = `
        <div class="diagram-head"><h3>${this.title}</h3></div>
        <div class="sim-grid">
          <div class="sim-panel">
            <label for="ds-orig">Văn bản gốc (Ký bằng Private Key)</label>
            <textarea id="ds-orig" class="sim-textarea">${original}</textarea>
            <div style="margin-top:10px;font-size:0.78rem;color:var(--ink-600);margin-bottom:4px;">Fingerprint 1</div>
            <div id="ds-fp1" class="hash-pill"></div>
          </div>
          <div class="sim-panel">
            <label for="ds-recv">Văn bản nhận (Xác minh bằng Public Key)</label>
            <textarea id="ds-recv" class="sim-textarea">${received}</textarea>
            <div style="margin-top:10px;font-size:0.78rem;color:var(--ink-600);margin-bottom:4px;">Fingerprint 2</div>
            <div id="ds-fp2" class="hash-pill"></div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div id="ds-status"></div>
          <button id="ds-sync" class="btn-soft">${icons.rotate('icon icon-sm')} Đồng bộ</button>
        </div>
      `;
      el.querySelector('#ds-orig').addEventListener('input', (e) => {
        original = e.target.value;
        update();
      });
      el.querySelector('#ds-recv').addEventListener('input', (e) => {
        received = e.target.value;
        update();
      });
      el.querySelector('#ds-sync').addEventListener('click', () => {
        received = original;
        el.querySelector('#ds-recv').value = original;
        update();
      });
      update();
    },
  },
};

export function getAllDiagramIds() {
  return Object.keys(diagramBuilders);
}

export function mountDiagram(el, diagramId) {
  const def = diagramBuilders[diagramId];
  if (!def) return;
  def.render(el);
}
