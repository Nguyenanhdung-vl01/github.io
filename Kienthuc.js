// ==================== DỮ LIỆU KIẾN THỨC TỪ SGK VẬT LÝ 10, 11, 12 ====================
const knowledgeData = [
  // VẬT LÝ 10 - CHƯƠNG I: MỞ ĐẦU
  {
    grade: "10",
    chapter: "Mở đầu",
    title: "Đối tượng và mục tiêu của Vật lí",
    desc: "Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng.",
    detail: `<p><strong>Vật lí</strong> là môn khoa học tự nhiên nghiên cứu các dạng vận động của vật chất (chất, trường) và năng lượng. Mục tiêu của môn Vật lí là hình thành năng lực vật lí, giúp học sinh khám phá, giải quyết vấn đề và định hướng nghề nghiệp.</p>`,
  },
  {
    grade: "10",
    chapter: "Mở đầu",
    title: "Phương pháp thực nghiệm và mô hình trong Vật lí",
    desc: "Phương pháp thực nghiệm và mô hình là công cụ quan trọng để nghiên cứu Vật lí.",
    detail: `<p><strong>Phương pháp thực nghiệm</strong>: quan sát, thí nghiệm, đo đạc, xử lý số liệu. <strong>Phương pháp mô hình</strong>: dùng mô hình vật chất, lý thuyết, toán học để giải thích tính chất của vật thật.</p>`,
  },

  // VẬT LÝ 10 - CHƯƠNG II: ĐỘNG HỌC
  {
    grade: "10",
    chapter: "Động học",
    title: "Độ dịch chuyển và quãng đường",
    desc: "Độ dịch chuyển là vectơ, quãng đường là độ dài thực tế đi được.",
    detail: `<p><strong>Độ dịch chuyển</strong>: đại lượng vectơ, cho biết độ dài và hướng thay đổi vị trí. <strong>Quãng đường</strong>: độ dài thực tế vật đi được. Khi vật chuyển động thẳng không đổi chiều, độ lớn độ dịch chuyển bằng quãng đường.</p>`,
  },
  {
    grade: "10",
    chapter: "Động học",
    title: "Tốc độ và vận tốc",
    desc: "Tốc độ là đại lượng vô hướng, vận tốc là đại lượng vectơ.",
    detail: `<p><strong>Tốc độ trung bình</strong>: v = s/t. <strong>Vận tốc trung bình</strong>: v = d/t (vectơ). <strong>Công thức cộng vận tốc</strong>: v13 = v12 + v23.</p><div class="formula">v13 = v12 + v23</div>`,
  },
  {
    grade: "10",
    chapter: "Động học",
    title: "Chuyển động thẳng biến đổi đều",
    desc: "Gia tốc không đổi, vận tốc thay đổi đều theo thời gian.",
    detail: `<p><strong>Gia tốc</strong>: a = Δv/Δt (m/s²). <strong>Công thức</strong>: v = v₀ + a.t ; d = v₀.t + ½.a.t² ; v² - v₀² = 2.a.d.</p><div class="formula">v = v₀ + at<br>s = v₀t + ½at²<br>v² - v₀² = 2as</div>`,
  },
  {
    grade: "10",
    chapter: "Động học",
    title: "Sự rơi tự do",
    desc: "Vật rơi chỉ dưới tác dụng của trọng lực, có gia tốc g ≈ 9,8 m/s².",
    detail: `<p><strong>Rơi tự do</strong>: chuyển động thẳng nhanh dần đều với gia tốc g. <strong>Công thức</strong>: h = ½.g.t² ; v = g.t ; v² = 2.g.h.</p><div class="formula">h = ½gt²<br>v = gt<br>v² = 2gh</div>`,
  },
  {
    grade: "10",
    chapter: "Động học",
    title: "Chuyển động ném ngang",
    desc: "Chuyển động ném ngang gồm hai thành phần: đều theo phương ngang, rơi tự do theo phương thẳng đứng.",
    detail: `<p><strong>Thời gian rơi</strong>: t = √(2h/g). <strong>Tầm xa</strong>: L = v₀.√(2h/g). <strong>Phương trình quỹ đạo</strong>: y = (g/(2v₀²)).x².</p>`,
  },

  // VẬT LÝ 10 - CHƯƠNG III: ĐỘNG LỰC HỌC
  {
    grade: "10",
    chapter: "Động lực học",
    title: "Ba định luật Newton",
    desc: "Định luật I: quán tính; II: F = m.a; III: tác dụng - phản tác dụng.",
    detail: `<p><strong>Định luật I</strong>: Vật không chịu tác dụng lực hoặc hợp lực bằng 0 thì giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.<br><strong>Định luật II</strong>: a = F/m hay F = m.a.<br><strong>Định luật III</strong>: F<sub>AB</sub> = -F<sub>BA</sub>.</p>`,
  },
  {
    grade: "10",
    chapter: "Động lực học",
    title: "Các lực cơ học",
    desc: "Trọng lực, lực căng, lực ma sát, lực đàn hồi, lực hướng tâm.",
    detail: `<p><strong>Trọng lực</strong>: P = m.g. <strong>Lực ma sát trượt</strong>: F<sub>ms</sub> = μ.N. <strong>Lực đàn hồi</strong>: F<sub>đh</sub> = k.Δl. <strong>Lực hướng tâm</strong>: F<sub>ht</sub> = m.v²/r = m.ω².r.</p>`,
  },

  // VẬT LÝ 10 - CHƯƠNG IV: NĂNG LƯỢNG
  {
    grade: "10",
    chapter: "Năng lượng",
    title: "Công và công suất",
    desc: "Công là số đo năng lượng truyền, công suất là tốc độ sinh công.",
    detail: `<p><strong>Công</strong>: A = F.s.cosα (J). <strong>Công suất</strong>: P = A/t = F.v (W). 1 kWh = 3,6.10⁶ J.</p>`,
  },
  {
    grade: "10",
    chapter: "Năng lượng",
    title: "Động năng, thế năng, cơ năng",
    desc: "Động năng liên quan chuyển động, thế năng liên quan vị trí, cơ năng bảo toàn khi chỉ có lực thế.",
    detail: `<p><strong>Động năng</strong>: Wđ = ½.m.v². <strong>Thế năng trọng trường</strong>: Wt = m.g.h. <strong>Thế năng đàn hồi</strong>: Wt = ½.k.x². <strong>Cơ năng</strong>: W = Wđ + Wt. Định luật bảo toàn cơ năng: W = hằng số.</p>`,
  },

  // VẬT LÝ 11 - CHƯƠNG I: DAO ĐỘNG
  {
    grade: "11",
    chapter: "Dao động",
    title: "Dao động điều hòa",
    desc: "Dao động điều hòa có li độ biến thiên theo hàm cosin.",
    detail: `<p><strong>Phương trình</strong>: x = A.cos(ωt + φ). <strong>Chu kỳ</strong>: T = 2π/ω. <strong>Tần số</strong>: f = 1/T. Vận tốc: v = -ωA.sin(ωt + φ). Gia tốc: a = -ω².x.</p>`,
  },
  {
    grade: "11",
    chapter: "Dao động",
    title: "Con lắc lò xo và con lắc đơn",
    desc: "Công thức tính chu kỳ và năng lượng của con lắc.",
    detail: `<p><strong>Con lắc lò xo</strong>: T = 2π√(m/k). <strong>Con lắc đơn</strong>: T = 2π√(l/g). <strong>Năng lượng</strong>: W = ½.k.A² = ½.m.ω².A².</p>`,
  },
  {
    grade: "11",
    chapter: "Dao động",
    title: "Dao động tắt dần, dao động cưỡng bức, cộng hưởng",
    desc: "Dao động tắt dần do ma sát, dao động cưỡng bức có tần số bằng tần số ngoại lực, cộng hưởng khi tần số ngoại lực bằng tần số riêng.",
    detail: `<p><strong>Dao động tắt dần</strong>: biên độ giảm dần theo thời gian. <strong>Dao động cưỡng bức</strong>: chịu tác dụng ngoại lực tuần hoàn, tần số bằng tần số ngoại lực. <strong>Cộng hưởng</strong>: biên độ đạt cực đại khi f<sub>cb</sub> = f<sub>0</sub>.</p>`,
  },

  // VẬT LÝ 11 - CHƯƠNG II: SÓNG
  {
    grade: "11",
    chapter: "Sóng",
    title: "Sóng cơ và các đại lượng đặc trưng",
    desc: "Sóng cơ lan truyền dao động trong môi trường vật chất.",
    detail: `<p><strong>Bước sóng</strong>: λ = v.T = v/f. <strong>Biên độ sóng</strong>: A. <strong>Năng lượng sóng</strong>: tỉ lệ với bình phương biên độ.</p>`,
  },
  {
    grade: "11",
    chapter: "Sóng",
    title: "Giao thoa sóng",
    desc: "Hiện tượng hai sóng kết hợp gặp nhau tạo nên các điểm dao động mạnh và yếu cố định.",
    detail: `<p><strong>Điều kiện giao thoa</strong>: hai nguồn cùng tần số, độ lệch pha không đổi. <strong>Vân giao thoa</strong>: cực đại khi d₂ - d₁ = kλ, cực tiểu khi d₂ - d₁ = (k+½)λ.</p>`,
  },
  {
    grade: "11",
    chapter: "Sóng",
    title: "Sóng dừng",
    desc: "Sóng dừng là sóng tổng hợp từ sóng tới và sóng phản xạ, có nút và bụng cố định.",
    detail: `<p><strong>Điều kiện sóng dừng trên dây hai đầu cố định</strong>: l = k.λ/2. <strong>Hai đầu tự do</strong>: l = (2k+1).λ/4.</p>`,
  },
  {
    grade: "11",
    chapter: "Sóng",
    title: "Sóng điện từ. Thang sóng điện từ",
    desc: "Sóng điện từ là điện từ trường lan truyền trong không gian. Thang sóng gồm: sóng vô tuyến, vi ba, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma.",
    detail: `<p><strong>Tốc độ sóng điện từ trong chân không</strong>: c = 3.10⁸ m/s. <strong>Bước sóng</strong>: λ = c/f. <strong>Thang sóng điện từ</strong>: sắp xếp theo bước sóng giảm dần hoặc tần số tăng dần.</p>`,
  },

  // VẬT LÝ 11 - CHƯƠNG III: ĐIỆN TRƯỜNG
  {
    grade: "11",
    chapter: "Điện trường",
    title: "Định luật Coulomb",
    desc: "Lực tương tác giữa hai điện tích điểm tỉ lệ thuận với tích độ lớn, tỉ lệ nghịch với bình phương khoảng cách.",
    detail: `<p><strong>Công thức</strong>: F = k.|q₁.q₂|/r², với k = 9.10⁹ Nm²/C². <strong>Điện môi</strong>: giảm lực tương tác ε lần: F = k.|q₁.q₂|/(ε.r²).</p>`,
  },
  {
    grade: "11",
    chapter: "Điện trường",
    title: "Cường độ điện trường",
    desc: "Cường độ điện trường đặc trưng cho điện trường về mặt tác dụng lực.",
    detail: `<p><strong>Định nghĩa</strong>: E = F/q (V/m). <strong>Điện tích điểm</strong>: E = k.|Q|/(ε.r²). <strong>Nguyên lý chồng chất</strong>: E = E₁ + E₂ + ...</p>`,
  },
  {
    grade: "11",
    chapter: "Điện trường",
    title: "Điện thế và hiệu điện thế",
    desc: "Điện thế đặc trưng cho điện trường về mặt thế năng, hiệu điện thế là sự chênh lệch điện thế.",
    detail: `<p><strong>Điện thế</strong>: V = A/q (V). <strong>Hiệu điện thế</strong>: U<sub>MN</sub> = V<sub>M</sub> - V<sub>N</sub> = A<sub>MN</sub>/q. <strong>Liên hệ E và U</strong>: E = U/d.</p>`,
  },
  {
    grade: "11",
    chapter: "Điện trường",
    title: "Tụ điện",
    desc: "Tụ điện tích trữ năng lượng điện trường. Điện dung đặc trưng cho khả năng tích điện.",
    detail: `<p><strong>Điện dung</strong>: C = Q/U (F). <strong>Tụ phẳng</strong>: C = ε.S/(4πk.d). <strong>Năng lượng tụ</strong>: W = Q.U/2 = C.U²/2 = Q²/(2C).</p>`,
  },

  // VẬT LÝ 11 - CHƯƠNG IV: DÒNG ĐIỆN
  {
    grade: "11",
    chapter: "Dòng điện",
    title: "Dòng điện không đổi. Định luật Ôm",
    desc: "Dòng điện không đổi có chiều và cường độ không đổi. Định luật Ôm: I = U/R.",
    detail: `<p><strong>Cường độ dòng điện</strong>: I = Δq/Δt (A). <strong>Suất điện động</strong>: E = A/q (V). <strong>Định luật Ôm cho đoạn mạch</strong>: I = U/R. <strong>Cho toàn mạch</strong>: I = E/(R + r).</p>`,
  },
  {
    grade: "11",
    chapter: "Dòng điện",
    title: "Năng lượng và công suất điện",
    desc: "Điện năng tiêu thụ chuyển hóa thành các dạng năng lượng khác.",
    detail: `<p><strong>Công dòng điện</strong>: A = U.I.t (J). <strong>Công suất</strong>: P = U.I (W). <strong>Nhiệt lượng tỏa ra</strong>: Q = I².R.t (định luật Joule-Lenz).</p>`,
  },

  // VẬT LÝ 12 - CHƯƠNG I: VẬT LÍ NHIỆT
  {
    grade: "12",
    chapter: "Vật lí nhiệt",
    title: "Cấu trúc chất và sự chuyển thể",
    desc: "Chất được cấu tạo từ phân tử, chuyển động nhiệt không ngừng, có lực liên kết.",
    detail: `<p><strong>Mô hình động học phân tử</strong>: chất khí: khoảng cách lớn, chuyển động hỗn loạn; chất lỏng: khoảng cách trung bình; chất rắn: khoảng cách nhỏ, dao động quanh nút mạng.</p>`,
  },
  {
    grade: "12",
    chapter: "Vật lí nhiệt",
    title: "Nội năng và định luật I nhiệt động lực học",
    desc: "Nội năng là tổng động năng và thế năng phân tử. ΔU = A + Q.",
    detail: `<p><strong>Nội năng</strong>: U = W<sub>đ</sub> + W<sub>t</sub> (phân tử). <strong>Định luật I</strong>: ΔU = A + Q. Quy ước: A > 0: nhận công, Q > 0: nhận nhiệt.</p>`,
  },
  {
    grade: "12",
    chapter: "Vật lí nhiệt",
    title: "Nhiệt dung riêng, nhiệt nóng chảy, nhiệt hóa hơi",
    desc: "Công thức tính nhiệt lượng trong quá trình thay đổi nhiệt độ và chuyển thể.",
    detail: `<p><strong>Nhiệt dung riêng</strong>: c = Q/(m.ΔT) (J/kg.K) → Q = m.c.ΔT.<br><strong>Nhiệt nóng chảy riêng</strong>: λ = Q/m (J/kg) → Q = λ.m.<br><strong>Nhiệt hóa hơi riêng</strong>: L = Q/m (J/kg) → Q = L.m.</p>`,
  },

  // VẬT LÝ 12 - CHƯƠNG II: KHÍ LÍ TƯỞNG
  {
    grade: "12",
    chapter: "Khí lí tưởng",
    title: "Định luật Boyle (đẳng nhiệt)",
    desc: "Ở nhiệt độ không đổi, áp suất và thể tích tỉ lệ nghịch.",
    detail: `<p><strong>Định luật Boyle</strong>: p.V = hằng số → p₁.V₁ = p₂.V₂.</p><div class="formula">pV = const</div>`,
  },
  {
    grade: "12",
    chapter: "Khí lí tưởng",
    title: "Định luật Charles (đẳng áp)",
    desc: "Ở áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.",
    detail: `<p><strong>Định luật Charles</strong>: V/T = hằng số → V₁/T₁ = V₂/T₂.</p><div class="formula">V/T = const</div>`,
  },
  {
    grade: "12",
    chapter: "Khí lí tưởng",
    title: "Phương trình trạng thái khí lí tưởng",
    desc: "Phương trình liên hệ giữa p, V, T của một lượng khí xác định.",
    detail: `<p><strong>Phương trình</strong>: p₁.V₁/T₁ = p₂.V₂/T₂. <strong>Phương trình Clapeyron</strong>: p.V = n.R.T, với R = 8,31 J/mol.K.</p><div class="formula">pV = nRT</div>`,
  },

  // VẬT LÝ 12 - CHƯƠNG III: TỪ TRƯỜNG
  {
    grade: "12",
    chapter: "Từ trường",
    title: "Lực từ. Cảm ứng từ",
    desc: "Lực từ tác dụng lên dây dẫn mang dòng điện: F = B.I.l.sinα.",
    detail: `<p><strong>Quy tắc bàn tay trái</strong>: đặt bàn tay trái sao cho B xuyên vào lòng bàn tay, chiều từ cổ tay đến ngón tay là chiều dòng điện, ngón cái choãi ra 90° chỉ chiều lực từ.</p><div class="formula">F = BIl sinα</div>`,
  },
  {
    grade: "12",
    chapter: "Từ trường",
    title: "Hiện tượng cảm ứng điện từ",
    desc: "Khi từ thông qua mạch kín biến thiên, xuất hiện dòng điện cảm ứng.",
    detail: `<p><strong>Từ thông</strong>: Φ = B.S.cosα (Wb). <strong>Định luật Faraday</strong>: e<sub>c</sub> = -ΔΦ/Δt. <strong>Định luật Lenz</strong>: dòng điện cảm ứng có chiều chống lại nguyên nhân sinh ra nó.</p>`,
  },
  {
    grade: "12",
    chapter: "Từ trường",
    title: "Máy phát điện xoay chiều",
    desc: "Máy phát điện xoay chiều tạo ra dòng điện có tần số f = np, với n tốc độ quay, p số cặp cực.",
    detail: `<p><strong>Suất điện động cực đại</strong>: E<sub>0</sub> = N.B.S.ω. <strong>Giá trị hiệu dụng</strong>: E = E<sub>0</sub>/√2, I = I<sub>0</sub>/√2, U = U<sub>0</sub>/√2.</p>`,
  },

  // VẬT LÝ 12 - CHƯƠNG IV: VẬT LÍ HẠT NHÂN
  {
    grade: "12",
    chapter: "Vật lí hạt nhân",
    title: "Cấu tạo hạt nhân",
    desc: "Hạt nhân gồm proton và neutron, ký hiệu: ⁴₂X.",
    detail: `<p><strong>Đồng vị</strong>: cùng số proton, khác số neutron. <strong>Đơn vị khối lượng nguyên tử</strong>: 1u = 1,66055.10⁻²⁷ kg. <strong>Độ hụt khối</strong>: Δm = Z.m<sub>p</sub> + (A-Z).m<sub>n</sub> - m<sub>hn</sub>.</p>`,
  },
  {
    grade: "12",
    chapter: "Vật lí hạt nhân",
    title: "Năng lượng liên kết. Phản ứng hạt nhân",
    desc: "Năng lượng liên kết: E<sub>lk</sub> = Δm.c². Phản ứng hạt nhân tuân theo định luật bảo toàn số khối và điện tích.",
    detail: `<p><strong>Năng lượng liên kết riêng</strong>: ε = E<sub>lk</sub>/A (MeV/nucleon). <strong>Phản ứng phân hạch</strong>: hạt nhân nặng vỡ thành hai mảnh nhẹ hơn. <strong>Phản ứng nhiệt hạch</strong>: hai hạt nhân nhẹ tổng hợp thành hạt nhân nặng hơn.</p>`,
  },
  {
    grade: "12",
    chapter: "Vật lí hạt nhân",
    title: "Hiện tượng phóng xạ",
    desc: "Hạt nhân không bền tự phát phân rã, phát ra tia α, β, γ.",
    detail: `<p><strong>Chu kỳ bán rã</strong>: T = ln2/λ. <strong>Định luật phóng xạ</strong>: N = N<sub>0</sub>.e<sup>-λt</sup> = N<sub>0</sub>.2<sup>-t/T</sup>. <strong>Độ phóng xạ</strong>: H = λ.N = H<sub>0</sub>.e<sup>-λt</sup>.</p><div class="formula">N = N₀.2⁻ᵗ/ᵀ</div>`,
  },
];

// ==================== KHỞI TẠO & LOADER ====================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
      document
        .querySelectorAll(".fade-in-up")
        .forEach((el) => (el.style.opacity = "1"));
    }, 800);
  }
  initParticles();
  initTiltEffect();
  renderKnowledgeCards();
  updateUserDisplay();
});

let currentFilter = "all";
let searchTerm = "";
let readStatus = JSON.parse(localStorage.getItem("readKnowledge")) || {};
let user = getUser();

// ==================== HIỆU ỨNG 3D TILT ====================
function initTiltEffect() {
  document.querySelectorAll(".knowledge-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// ==================== RENDER CARD ====================
function renderKnowledgeCards() {
  const grid = document.getElementById("knowledgeGrid");
  const noResultsDiv = document.getElementById("noResults");
  if (!grid) return;

  const filtered = knowledgeData.filter((item) => {
    const gradeMatch = currentFilter === "all" || item.grade == currentFilter;
    const searchMatch =
      searchTerm === "" ||
      item.title.toLowerCase().includes(searchTerm) ||
      item.desc.toLowerCase().includes(searchTerm);
    return gradeMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.style.display = "none";
    if (noResultsDiv) {
      noResultsDiv.style.display = "block";
      noResultsDiv.classList.add("fade-in-up");
    }
    return;
  }
  grid.style.display = "grid";
  if (noResultsDiv) noResultsDiv.style.display = "none";

  grid.innerHTML = filtered
    .map((item, idx) => {
      const originalIndex = knowledgeData.indexOf(item);
      const key = `${item.grade}-${item.title}`;
      const isRead = readStatus[key];
      return `
      <div class="knowledge-card neon-hover tilt-card fade-in-up" data-index="${originalIndex}" style="animation-delay: ${idx * 0.05}s">
        <div class="card-badge"><i class="fa-solid fa-book-open"></i> ${escapeHtml(item.chapter || `Lớp ${item.grade}`)}</div>
        <h3>${highlightText(item.title, searchTerm)}</h3>
        <p>${highlightText(item.desc, searchTerm)}</p>
        <div class="read-status ${isRead ? "read" : ""}">${isRead ? '<i class="fa-solid fa-check-circle"></i> Đã đọc' : '<i class="fa-regular fa-circle"></i> Chưa đọc'}</div>
      </div>
    `;
    })
    .join("");
  attachCardEvents();
}

function highlightText(text, keyword) {
  if (!keyword) return escapeHtml(text);
  const regex = new RegExp(`(${keyword})`, "gi");
  return escapeHtml(text).replace(
    regex,
    '<span style="color: var(--accent); font-weight: bold;">$1</span>',
  );
}

function attachCardEvents() {
  document.querySelectorAll(".knowledge-card").forEach((card) => {
    card.addEventListener("click", () =>
      openModal(parseInt(card.dataset.index)),
    );
  });
  initTiltEffect();
}

// ==================== MODAL ====================
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.querySelector(".close-modal");
const markReadBtn = document.getElementById("markReadBtn");
let currentCardIndex = null;
let scrollPosition = 0;

function openModal(index) {
  const item = knowledgeData[index];
  if (!item) return;
  scrollPosition = window.scrollY;
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = "100%";
  modalBody.innerHTML = `
    <div class="fade-in-up">
      <div class="card-badge">${escapeHtml(item.chapter || `Lớp ${item.grade}`)}</div>
      <h2>${escapeHtml(item.title)}</h2>
      ${item.detail}
    </div>
  `;
  modal.classList.add("active");
  currentCardIndex = index;
  updateMarkReadButtonState();
}

function closeModalFunc() {
  modal.classList.remove("active");
  document.body.style.position = "";
  document.body.style.top = "";
  window.scrollTo(0, scrollPosition);
}
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModalFunc);
if (modal)
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModalFunc();
  });

function updateMarkReadButtonState() {
  if (!currentCardIndex) return;
  const item = knowledgeData[currentCardIndex];
  const key = `${item.grade}-${item.title}`;
  const isRead = readStatus[key];
  if (markReadBtn) {
    if (isRead) {
      markReadBtn.innerHTML =
        '<i class="fa-solid fa-check-double"></i> Đã hoàn thành';
      markReadBtn.style.background = "var(--success)";
      markReadBtn.disabled = true;
    } else {
      markReadBtn.innerHTML =
        '<i class="fa-solid fa-check-circle"></i> Đánh dấu đã đọc (+50 XP)';
      markReadBtn.style.background =
        "linear-gradient(135deg, var(--primary), var(--primary-light))";
      markReadBtn.disabled = false;
    }
  }
}
if (markReadBtn) {
  markReadBtn.addEventListener("click", () => {
    if (currentCardIndex !== null) {
      const item = knowledgeData[currentCardIndex];
      const key = `${item.grade}-${item.title}`;
      if (!readStatus[key]) {
        readStatus[key] = true;
        localStorage.setItem("readKnowledge", JSON.stringify(readStatus));
        user.xp += 50;
        user.readKnowledgeCount = (user.readKnowledgeCount || 0) + 1;
        saveUser(user);
        shootConfetti();
        showToast("🎉 +50 XP! Bạn đã hoàn thành bài học.", "success");
        if (typeof checkAndAwardBadges === "function")
          checkAndAwardBadges(user);
        updateMarkReadButtonState();
        renderKnowledgeCards();
        updateUserDisplay();
      }
    }
  });
}

// ==================== SEARCH & FILTER ====================
const searchInput = document.getElementById("searchInput");
if (searchInput)
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    renderKnowledgeCards();
  });

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.grade;
    const grid = document.getElementById("knowledgeGrid");
    grid.style.opacity = "0";
    setTimeout(() => {
      renderKnowledgeCards();
      grid.style.opacity = "1";
    }, 200);
  });
});

// ==================== USER DISPLAY ====================
function updateUserDisplay() {
  const userNameEl = document.getElementById("userName");
  const streakBadgeEl = document.getElementById("streakBadge");
  if (userNameEl) userNameEl.innerText = user.name;
  if (streakBadgeEl)
    streakBadgeEl.innerHTML = `<i class="fa-solid fa-fire"></i> ${user.streak} ngày`;
}

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.innerText = document.body.classList.contains("light-mode")
      ? "☀️"
      : "🌙";
    localStorage.setItem(
      "theme",
      document.body.classList.contains("light-mode") ? "light" : "dark",
    );
  });
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerText = "☀️";
  }
}

// ==================== BACK TO TOP ====================
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () =>
  backToTop?.classList.toggle("visible", window.scrollY > 300),
);
backToTop?.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// ==================== MOBILE MENU ====================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("show");
    const icon = menuToggle.querySelector("i");
    if (navLinks.classList.contains("show")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("show");
      const icon = menuToggle.querySelector("i");
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const pCanvas = document.getElementById("particleCanvas");
  if (!pCanvas) return;
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  function resizeCanvas() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });
  class Particle {
    constructor() {
      this.x = Math.random() * pCanvas.width;
      this.y = Math.random() * pCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.density = Math.random() * 30 + 1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > pCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > pCanvas.height) this.speedY *= -1;
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < mouse.radius) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const maxDistance = mouse.radius;
        const force = (maxDistance - distance) / maxDistance;
        const directionX = forceDirectionX * force * this.density;
        const directionY = forceDirectionY * force * this.density;
        this.x -= directionX;
        this.y -= directionY;
      }
    }
    draw() {
      pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      pCtx.fill();
    }
  }
  function initParticlesArray() {
    particles = [];
    let numberOfParticles = (pCanvas.height * pCanvas.width) / 9000;
    for (let i = 0; i < numberOfParticles; i++) particles.push(new Particle());
  }
  function connect() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let distance =
          (particles[a].x - particles[b].x) ** 2 +
          (particles[a].y - particles[b].y) ** 2;
        if (distance < (pCanvas.width / 7) * (pCanvas.height / 7)) {
          let opacityValue = 1 - distance / 20000;
          pCtx.strokeStyle = `rgba(99, 102, 241, ${opacityValue * 0.1})`;
          pCtx.lineWidth = 1;
          pCtx.beginPath();
          pCtx.moveTo(particles[a].x, particles[a].y);
          pCtx.lineTo(particles[b].x, particles[b].y);
          pCtx.stroke();
        }
      }
    }
  }
  function animate() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }
  initParticlesArray();
  animate();
}

window.addEventListener("storage", (e) => {
  if (e.key === "physicsUser") {
    user = getUser();
    updateUserDisplay();
  }
  if (e.key === "readKnowledge") {
    readStatus = JSON.parse(localStorage.getItem("readKnowledge")) || {};
    renderKnowledgeCards();
  }
});
