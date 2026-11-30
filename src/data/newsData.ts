import { NewsArticle, ScheduleNotice } from '../types/news';

export const CATEGORY_OPTIONS: Array<{
  id: 'all' | 'update' | 'event' | 'cards' | 'maintenance' | 'esports';
  label: string;
}> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'update', label: 'Cập nhật' },
  { id: 'cards', label: 'Mùa thẻ' },
  { id: 'event', label: 'Sự kiện' },
  { id: 'maintenance', label: 'Bảo trì' },
  { id: 'esports', label: 'Giải đấu' },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'update-nextgen-26-4',
    title: 'Bản cập nhật Mùa Giải 2026: Nâng cấp vật lý va chạm & Chế độ Xếp hạng 2v2',
    summary:
      'Tinh chỉnh toàn diện quỹ đạo sút xa ZD, tăng độ phản hồi khi chuyển người bằng cần phải và mở rộng giới hạn lương đội hình lên 275.',
    category: 'update',
    categoryLabel: 'Cập nhật',
    publishedAt: '2026-11-29',
    dateLabel: '29/11/2026',
    readMinutes: 5,
    patchCode: 'Phiên bản 26.4',
    imageUrl: '/src/assets/images/hero_fc_stadium_update_1795997650964.jpg',
    imageAlt: 'Sân vận động ánh sáng ban đêm trong bản cập nhật Mùa Giải 2026',
    isFeatured: true,
    isPinned: true,
    author: 'Ban Vận Hành FC Pitchline',
    sections: [
      {
        heading: 'Cân bằng lối chơi & Động cơ vật lý sân cỏ',
        paragraphs: [
          'Phiên bản 26.4 tập trung giải quyết độ trễ trong các pha xử lý bước một ở khu vực trung lộ và chuẩn hóa tốc độ thu hồi bóng của trung vệ khi đối phương thực hiện chọc khe bổng (QW).',
          'Hệ thống AI thủ môn được viết lại logic khép góc ở cự ly 12–16 mét, giảm tỷ lệ bóng bật ra đúng vị trí tiền đạo băng vào đá bồi.',
        ],
        bullets: [
          'Giảm 12% độ xoáy bất thường ở các cú cứa lòng ZD từ ngoài vòng cấm bằng chân không thuận.',
          'Tăng 15% độ chính xác đường chuyền sệt một chạm khi cầu thủ có chỉ số Chuyền Ngắn từ 108 trở lên.',
          'Bổ sung chế độ Xếp hạng Đấu Cặp 2v2 với bảng xếp hạng và phần thưởng mùa riêng biệt.',
        ],
      },
      {
        heading: 'Nâng cấp giới hạn lương & Thị trường chuyển nhượng',
        paragraphs: [
          'Tổng quỹ lương cho đội hình chính thức 11 cầu thủ được nâng từ 265 lên 275, giúp các huấn luyện viên dễ dàng kết hợp nhiều thẻ mùa giải ICON hoặc thẻ cộng cao mới.',
        ],
      },
    ],
    changesTable: {
      caption: 'Bảng điều chỉnh thông số kỹ thuật phiên bản 26.4',
      columns: ['Hạng mục', 'Trước cập nhật', 'Sau cập nhật', 'Ghi chú'],
      rows: [
        {
          item: 'Giới hạn lương đội hình',
          before: '265',
          after: '275',
          note: 'Áp dụng Xếp hạng 1v1 & 2v2',
        },
        {
          item: 'Độ xoáy ZD ngoài 22m',
          before: '100%',
          after: '88%',
          note: 'Giảm khi dứt điểm chân nghịch',
        },
        {
          item: 'Phản xạ đổi trỏ Right Stick',
          before: '140 ms',
          after: '95 ms',
          note: 'Ưu tiên cầu thủ gần bóng nhất',
        },
        {
          item: 'Thuế TTCN sự kiện cuối tuần',
          before: '40%',
          after: '30%',
          note: 'Áp dụng cho gói VIP & SVIP',
        },
      ],
    },
  },
  {
    id: 'cards-icon-the-moment-w4',
    title: 'Ra mắt loạt thẻ ICON The Moment & Legend Class Đợt 4: Huyền thoại trở lại',
    summary:
      'Bổ sung 12 danh thủ mới với chỉ số gốc OVR 114–117, sở hữu hai chỉ số ẩn vàng và bộ kỹ năng độc quyền trên sân cỏ.',
    category: 'cards',
    categoryLabel: 'Mùa thẻ',
    publishedAt: '2026-11-28',
    dateLabel: '28/11/2026',
    readMinutes: 4,
    patchCode: 'Mùa thẻ ICON TM',
    imageUrl: '/src/assets/images/news_icon_cards_1795997651310.jpg',
    imageAlt: 'Huy hiệu vàng đen đại diện cho mùa thẻ ICON The Moment Đợt 4',
    isPinned: true,
    author: 'Đội ngũ Dữ Liệu Cầu Thủ',
    sections: [
      {
        heading: 'Danh sách cầu thủ nổi bật đợt 4',
        paragraphs: [
          'Đợt cập nhật thẻ ICON The Moment tháng 11 vinh danh những khoảnh khắc định đoạt danh hiệu châu lục của các tiền vệ kiến thiết và trung phong cắm kinh điển.',
          'Tất cả thẻ cầu thủ trong đợt phát hành này đều được kích hoạt hiệu ứng Team Color câu lạc bộ cũ và đội tuyển quốc gia ngay từ cấp thẻ +1.',
        ],
        bullets: [
          'Z. Zidane (CAM · OVR 117 · Lương 31) — Ma thuật đường chuyền & Sút xoáy.',
          'T. Henry (ST/LW · OVR 116 · Lương 30) — Tốc độ bứt phá & Cứa lòng tinh tế.',
          'P. Maldini (CB/LB · OVR 116 · Lương 29) — Xoạc bóng chuẩn xác & Kèm người.',
        ],
      },
    ],
    changesTable: {
      caption: 'Thông số cơ bản nhóm thẻ ICON TM Đợt 4',
      columns: ['Cầu thủ', 'Vị trí', 'OVR gốc', 'Mức lương'],
      rows: [
        { item: 'Z. Zidane', before: 'ICON 113', after: 'TM 117', note: '2 chân 5-5' },
        { item: 'T. Henry', before: 'ICON 112', after: 'TM 116', note: 'Chân thuận Phải 5-4' },
        { item: 'P. Maldini', before: 'ICON 112', after: 'TM 116', note: 'Chân thuận Phải 5-4' },
        { item: 'S. Gerrard', before: 'ICON 111', after: 'TM 115', note: 'Sút xa 122' },
      ],
    },
  },
  {
    id: 'event-winter-kickoff-2026',
    title: 'Sự kiện Khởi Động Mùa Đông: Đăng nhập đủ 7 ngày nhận Gói ICON 112+ chỉ định',
    summary:
      'Hoàn thành trận đấu Xếp hạng mỗi ngày để tích lũy Huy Hiệu Băng Giá, đổi BP trắng và thẻ nâng cấp bảo vệ cấp cộng.',
    category: 'event',
    categoryLabel: 'Sự kiện',
    publishedAt: '2026-11-27',
    dateLabel: '27/11/2026',
    readMinutes: 3,
    patchCode: '27/11 – 14/12',
    imageUrl: '/src/assets/images/news_gameplay_tactics_1795997651266.jpg',
    imageAlt: 'Cầu thủ thực hiện cú sút trên sân cỏ dưới ánh đèn sân vận động',
    author: 'Ban Tổ Chức Sự Kiện',
    sections: [
      {
        heading: 'Thể lệ tham gia và mốc quà tích lũy',
        paragraphs: [
          'Từ 00:00 ngày 27/11 đến hết 23:59 ngày 14/12/2026, huấn luyện viên chỉ cần đăng nhập và hoàn thành tối thiểu 01 trận đấu (Xếp hạng 1v1, 2v2 hoặc Giả lập) mỗi ngày để nhận lượt mở quà.',
        ],
        bullets: [
          'Mốc 3 ngày: 5.000.000.000 BP + 02 Thẻ bảo vệ nâng cấp (+5 đến +7).',
          'Mốc 5 ngày: Gói cầu thủ 26TS / 25UCL chỉ định 108+.',
          'Mốc 7 ngày: Gói ICON / ICON TM 112+ (mở khóa giao dịch trên TTCN).',
        ],
      },
    ],
  },
  {
    id: 'esports-pro-league-winter',
    title: 'Vòng Chung Kết Pro League Mùa Đông 2026: Lộ diện 4 đội tuyển góp mặt tại Hà Nội',
    summary:
      'Tổng giá trị giải thưởng 1,2 tỷ đồng cùng suất đại diện khu vực tham dự giải đấu quốc tế đầu năm 2027 sẽ được định đoạt cuối tuần này.',
    category: 'esports',
    categoryLabel: 'Giải đấu',
    publishedAt: '2026-11-26',
    dateLabel: '26/11/2026',
    readMinutes: 4,
    patchCode: 'Esports Pro League',
    imageUrl: '/src/assets/images/news_esports_arena_1795997652461.jpg',
    imageAlt: 'Sân khấu thi đấu giải thể thao điện tử chuyên nghiệp ánh sáng xanh ngọc',
    author: 'Phòng Truyền Thông Esports',
    sections: [
      {
        heading: 'Lịch thi đấu và thể thức BO5 nhánh thắng thua',
        paragraphs: [
          'Sau 6 tuần tranh tài căng thẳng ở vòng bảng, 4 cái tên xuất sắc nhất gồm Saigon United, Hanoi Knights, Da Nang Strikers và Can Tho FC đã chính thức giành vé bước vào Vòng Chung Kết LAN.',
          'Người xem trực tiếp tại nhà thi đấu và trên luồng phát sóng chính thức đều nhận được mã quà tặng đặc biệt sau mỗi trận đấu kết thúc.',
        ],
      },
    ],
  },
  {
    id: 'esports-champions-cup-pickem',
    title: 'Dự đoán kết quả Champions Cup: Nhận ngay Cúp Bạc & Gói Thẻ +8 miễn phí',
    summary:
      'Tham gia bình chọn đội vô địch trước giờ bóng lăn để tích điểm đổi phiếu giảm thuế TTCN 35% và bộ áo đấu kỷ niệm.',
    category: 'esports',
    categoryLabel: 'Giải đấu',
    publishedAt: '2026-11-24',
    dateLabel: '24/11/2026',
    readMinutes: 3,
    patchCode: 'Pick’Em 2026',
    imageUrl: '/src/assets/images/news_tournament_cup_1795997651254.jpg',
    imageAlt: 'Chiếc cúp vô địch bạc và ngọc lục bảo đặt trên bệ đá tối màu',
    author: 'Phòng Truyền Thông Esports',
    sections: [
      {
        heading: 'Cách tính điểm dự đoán hợp lệ',
        paragraphs: [
          'Mỗi tài khoản có cấp độ Huấn Luyện Viên từ 15 trở lên được phép khóa dự đoán cho từng cặp đấu tứ kết, bán kết và chung kết trước khi trận đấu bắt đầu 30 phút.',
        ],
      },
    ],
  },
  {
    id: 'maintenance-dec-03-scheduled',
    title: 'Thông báo bảo trì máy chủ định kỳ 03/12: Tối ưu đường truyền & Sửa lỗi TTCN',
    summary:
      'Hệ thống máy chủ sẽ tạm ngưng phục vụ từ 04:30 đến 08:30 sáng thứ Năm (03/12/2026) để nâng cấp cụm máy chủ miền Bắc và đồng bộ dữ liệu thẻ.',
    category: 'maintenance',
    categoryLabel: 'Bảo trì',
    publishedAt: '2026-11-29',
    dateLabel: '29/11/2026',
    readMinutes: 2,
    patchCode: '03/12 · 04:30 - 08:30',
    imageAlt: 'Thông báo lịch bảo trì máy chủ định kỳ ngày 03/12/2026',
    isPinned: true,
    author: 'Đội ngũ Hạ Tầng Kỹ Thuật',
    sections: [
      {
        heading: 'Phạm vi ảnh hưởng & Lưu ý trước giờ bảo trì',
        paragraphs: [
          'Trong khung giờ bảo trì, người chơi sẽ không thể đăng nhập vào client game, webshop và ứng dụng quản lý chuyển nhượng trên di động.',
          'Vui lòng hoàn tất các giao dịch đấu giá và thoát trận trước 04:20 sáng để tránh thất thoát vật phẩm hoặc tính điểm bỏ trận.',
        ],
        bullets: [
          'Thời gian dự kiến: 04:30 – 08:30 ngày 03/12/2026 (GMT+7).',
          'Quà đền bù sau bảo trì: 02 Gói cầu thủ 105+ và 100.000.000 BP gửi trực tiếp vào hòm thư.',
          'Khắc phục lỗi hiển thị sai giá trần ở một số thẻ cộng +8 thuộc mùa 24EP.',
        ],
      },
    ],
  },
  {
    id: 'cards-26ts-team-color',
    title: 'Mở rộng hệ thống Team Color 2026: Cộng thêm chỉ số ẩn cho đội hình thuần CLB',
    summary:
      'Kích hoạt mốc 11 cầu thủ cùng câu lạc bộ hoặc quốc gia giờ đây cộng tối đa +5 OVR và mở khóa buff Tăng tốc độ phản ứng.',
    category: 'cards',
    categoryLabel: 'Mùa thẻ',
    publishedAt: '2026-11-22',
    dateLabel: '22/11/2026',
    readMinutes: 4,
    patchCode: 'Team Color v2',
    imageAlt: 'Cập nhật hệ thống Team Color câu lạc bộ và đội tuyển quốc gia',
    author: 'Đội ngũ Dữ Liệu Cầu Thủ',
    sections: [
      {
        heading: 'Các mốc cộng hưởng Team Color mới',
        paragraphs: [
          'Ngoài mốc 8 và 11 cầu thủ quen thuộc, bản nâng cấp mới bổ sung mốc phụ theo bộ ba tấn công hoặc bộ tứ phòng ngự cùng thế hệ giải đấu.',
        ],
      },
    ],
  },
  {
    id: 'event-weekend-golden-hour',
    title: 'Giờ Vàng Cuối Tuần: Nhân đôi kinh nghiệm HLV & Miễn phí đặt lại chỉ số kỹ năng',
    summary:
      'Trong hai ngày thứ Bảy và Chủ Nhật, mọi trận thắng Xếp hạng đều được nhân 200% điểm kinh nghiệm và nhận thêm Hộp May Mắn.',
    category: 'event',
    categoryLabel: 'Sự kiện',
    publishedAt: '2026-11-21',
    dateLabel: '21/11/2026',
    readMinutes: 2,
    patchCode: 'Thứ 7 – Chủ Nhật',
    imageAlt: 'Sự kiện Giờ Vàng Cuối Tuần nhân đôi điểm kinh nghiệm huấn luyện viên',
    author: 'Ban Tổ Chức Sự Kiện',
    sections: [
      {
        heading: 'Khung giờ áp dụng ưu đãi',
        paragraphs: [
          'Ưu đãi kích hoạt tự động từ 19:00 đến 22:00 tối thứ Bảy và Chủ Nhật hàng tuần cho toàn bộ máy chủ.',
        ],
      },
    ],
  },
];

export const UPCOMING_SCHEDULES: ScheduleNotice[] = [
  {
    id: 'sch-maint-dec03',
    title: 'Bảo trì máy chủ định kỳ',
    timeframe: '03/12 · 04:30 – 08:30',
    category: 'maintenance',
    categoryLabel: 'Bảo trì',
    statusText: 'Sắp diễn ra',
    linkedArticleId: 'maintenance-dec-03-scheduled',
  },
  {
    id: 'sch-event-winter',
    title: 'Hạn cuối nhận Gói ICON 112+',
    timeframe: '14/12 · 23:59',
    category: 'event',
    categoryLabel: 'Sự kiện',
    statusText: 'Đang mở',
    linkedArticleId: 'event-winter-kickoff-2026',
  },
  {
    id: 'sch-esports-final',
    title: 'Chung kết Pro League Mùa Đông',
    timeframe: '06/12 · 13:00',
    category: 'esports',
    categoryLabel: 'Giải đấu',
    statusText: 'Trực tiếp',
    linkedArticleId: 'esports-pro-league-winter',
  },
  {
    id: 'sch-salary-cap',
    title: 'Áp dụng mức lương đội hình 275',
    timeframe: '29/11 · Đã hiệu lực',
    category: 'update',
    categoryLabel: 'Cập nhật',
    statusText: 'Hiệu lực',
    linkedArticleId: 'update-nextgen-26-4',
  },
];
