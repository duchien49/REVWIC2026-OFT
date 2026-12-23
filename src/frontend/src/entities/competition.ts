export const rules = 'https://revwic.vn/uploads/docs/202612-21067c58-de-an-wic-2026.pdf'
const directory = 'https://revwic.vn/uploads/docs/202612-'
export const forms = [
  ['WIC-01', 'Đơn đăng ký', 'c6b5253e-wic-01-don-dang-ky-ten-doi'],
  ['WIC-02', 'Đề xuất sơ loại', '5ea85681-wic-02-de-xuat-y-tuong-vong-1-ten-doi'],
  ['WIC-03', 'Báo cáo bán kết', '79e84ba4-wic-03-bao-cao-ban-ket-ten-doi'],
  ['WIC-04', 'Báo cáo chung kết', '8c048561-wic-04-bao-cao-chung-ket-ten-doi'],
].map(([code, label, file]) => ({ code, label, url: `${directory}${file}.docx` }))

export const rounds = [
  {
    name: 'Sơ loại',
    weights: [15, 15, 15, 15, 15, 10, 10, 5],
    date: '01–31/12/2026',
    focus:
      'Nộp trực tuyến. Chọn 20 đội, dự kiến công bố 11/01/2027. PoC không bắt buộc; không có PoC vẫn có thể đạt tối đa 95 điểm.',
  },
  {
    name: 'Bán kết',
    weights: [10, 10, 10, 15, 15, 5, 10, 25],
    date: '27/02/2027 · Dự kiến',
    focus:
      'Bảo vệ trực tuyến, chọn 10 đội. Cần phương pháp, đối chứng, số lần thử và giới hạn. Chấp nhận mô phỏng; không bắt buộc mạng 5G thật hoặc phần cứng hoàn chỉnh.',
  },
  {
    name: 'Chung kết',
    weights: [5, 5, 10, 10, 15, 5, 15, 35],
    date: '27/03/2027 · Dự kiến',
    focus:
      'Trực tiếp tại Hà Nội. Đề xuất 10 phút trình bày hoặc demo và 5 phút hỏi đáp. Chuẩn bị kết quả định lượng, cách tái lập và phương án trình diễn dự phòng.',
  },
]

export const criteria = [
  [
    'Vấn đề và bối cảnh Việt Nam',
    'Bản thảo có ví dụ AGV tại Việt Nam. Cần chỉ ra quy trình cấp quyền hiện nay và hậu quả cụ thể nếu cấp nhầm.',
  ],
  [
    'Người dùng và bằng chứng',
    'Người dùng dự kiến là kỹ sư IT/OT. Chưa có ghi nhận phỏng vấn trong repo. Công bố của nhà cung cấp chỉ xác lập bối cảnh.',
  ],
  [
    'Tác động, hòa nhập và bền vững',
    'So sánh thời gian điều tra, số lần chặn nhầm, chi phí vận hành và khả năng sử dụng bằng bàn phím. Chưa có số liệu tác động thực tế.',
  ],
  [
    'Giải pháp kỹ thuật và vai trò 5G',
    'Prototype mô phỏng MQTT trên localhost. Cần xác nhận kết quả từng lượt và đánh giá chuyển vùng, mất kết nối trên cùng tuyến AGV; thời gian xét quyền không phải độ trễ mạng.',
  ],
  [
    'Sáng tạo và nguyên bản',
    'Nêu đóng góp hẹp: nối quyết định tại broker với bằng chứng nhận tin và thao tác khôi phục. Đối chiếu với ACL tĩnh, tránh tuyên bố đầu tiên trên thị trường.',
  ],
  [
    'Đạo đức, an toàn và AI',
    'Chỉ dùng dữ liệu tổng hợp. Khai báo phần AI hỗ trợ thiết kế, code, hình minh họa, kiểm thử và soạn nội dung; nêu phần nhóm tự kiểm tra.',
  ],
  [
    'Kế hoạch, trình bày và phản biện',
    'Chuẩn bị lộ trình 30–90 ngày, nguồn lực, người phụ trách và câu trả lời khi Wi-Fi đã đáp ứng yêu cầu.',
  ],
  [
    'Demo/PoC và kiểm chứng',
    'Có MQTT qua TCP nội bộ, client quan sát, nhật ký và xuất JSON. Cần lưu cấu hình, lần lặp, kết quả và hướng dẫn chạy cùng phiên bản mã.',
  ],
]

export const sections = [
  [
    'Thông tin chung và trang bìa',
    'Cần xác nhận',
    'Bổ sung trường, tên thật và vai trò. Giữ đúng 5 từ khóa và một câu giá trị. Bản thảo và bình chọn đánh số module khác nhau; xác nhận theo nhiệm vụ, không suy đoán tác giả.',
  ],
  [
    'Vấn đề và người dùng',
    'Cần bằng chứng',
    'Tìm hiểu cách một kỹ sư phát hiện xe gửi sai topic. Ghi nguồn, ngày và giới hạn của bằng chứng. Phỏng vấn không bắt buộc; nếu có cần đồng thuận.',
  ],
  [
    'Hiện trạng và khoảng trống',
    'Có bản nháp',
    'So sánh với quyền tĩnh và công cụ giám sát OT hiện có. Chỉ ra công đoạn nào còn thủ công; chưa có bằng chứng về nhu cầu mua sản phẩm.',
  ],
  [
    'Giải pháp và kiến trúc',
    'Có PoC',
    'Cập nhật bản cũ Python/Paho: demo dùng Next.js, MQTT.js, Aedes và SQLite. Sơ đồ triển khai đề xuất cần tách phần vô tuyến khỏi phần đã chạy trong lab.',
  ],
  [
    'Vai trò của 5G và phương án kết nối',
    'Cần kiểm chứng',
    'Chưa đo chuyển vùng hay độ tin cậy trên mạng 5G. Nêu tải, mục tiêu độ trễ và tỷ lệ giao nhận, cơ chế mạng dự kiến, phương án thay thế và điều kiện phụ thuộc nhà mạng.',
  ],
  [
    'Tác động và tính khả thi',
    'Cần lượng hóa',
    'Ước tính chi phí modem, hạ tầng, tích hợp và nhân sự; đối chiếu với Wi-Fi hiện hữu. Đo thời gian xử lý sự cố và nguy cơ gián đoạn do chặn nhầm.',
  ],
  [
    'Kế hoạch kiểm chứng tiếp theo',
    'Có bản nháp',
    '30 ngày: xác nhận yêu cầu và ngưỡng. 60 ngày: chạy đối chứng lặp lại. 90 ngày: đánh giá chi phí và điều kiện thí điểm. Đề nghị hỗ trợ chuyên gia, mạng thử và thiết bị phù hợp.',
  ],
  [
    'Minh chứng và đóng góp của đội',
    'Cần xác nhận',
    'Gắn link truy cập được tới mã, log JSON, hướng dẫn và video nếu có. Tách phần mỗi người tự làm, phần kế thừa và phần AI hỗ trợ. Không coi phân công là bằng chứng hoàn thành.',
  ],
  [
    'Tuyên bố trách nhiệm và quyền',
    'Cần xác nhận',
    'Ghi rõ dữ liệu tổng hợp, mã nguồn mở, hình ảnh, AI và giấy phép. Nêu quyền riêng tư, an toàn, khả năng tiếp cận, giới hạn tần số. Đại diện đội kiểm tra cam kết và ký.',
  ],
]

export const networks = [
  [
    '5G riêng',
    'Ứng viên cho xe di chuyển qua nhiều vùng phủ.',
    'Thử chuyển giao giữa các cell và QoS flow ưu tiên telemetry nếu nhà mạng hỗ trợ. Xác minh chi phí, thiết bị và quyền thử nghiệm; không mặc định có slicing.',
  ],
  [
    'Wi-Fi',
    'Đối chứng tại xưởng và phương án dự phòng.',
    'Đo roaming giữa các điểm truy cập, nhiễu và vùng khuất. Nếu đáp ứng ngưỡng với chi phí thấp hơn, ưu tiên hạ tầng sẵn có.',
  ],
  [
    '4G',
    'Đối chứng di động khi thiếu 5G.',
    'Giữ cùng tuyến, tải và vị trí broker. Kiểm tra độ trễ khi đông thiết bị, vùng phủ trong nhà và đường truy cập máy chủ nội bộ.',
  ],
  [
    'NB-IoT',
    'Cân nhắc cho cảm biến gửi thưa.',
    'Không mặc định phù hợp xe di động gửi liên tục. Kiểm tra hỗ trợ di động, chu kỳ gửi, độ trễ và năng lượng theo thiết bị.',
  ],
]
