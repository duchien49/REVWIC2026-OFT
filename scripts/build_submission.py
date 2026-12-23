"""Build the working WIC-02 draft from the official template."""
from copy import deepcopy
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1]
doc = Document(ROOT / "docs/WIC-02-reference.docx")
original = list(doc.paragraphs)
body = doc._element.body
for element in list(body):
    if not element.tag.endswith("}sectPr"):
        body.remove(element)

normal = doc.styles["Normal"]
normal.font.name = "Times New Roman"
normal.font.size = Pt(12)
normal.paragraph_format.space_after = Pt(6)
normal.paragraph_format.line_spacing = 1.1


def template_paragraph(index):
    body.insert(len(body) - 1, deepcopy(original[index]._p))


def heading(index):
    template_paragraph(index)


def paragraph(text):
    doc.add_paragraph(text)


def page():
    doc.add_page_break()


def source_link(label, url):
    p = doc.add_paragraph()
    rid = p.part.relate_to(url, RT.HYPERLINK, is_external=True)
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), rid)
    run = OxmlElement("w:r")
    text = OxmlElement("w:t")
    text.text = label
    run.append(text)
    link.append(run)
    p._p.append(link)


for index in range(7):
    template_paragraph(index)
heading(7)
for label, value in [
    ("Tên đội thi", "OFT Team"),
    ("Trường/Viện/Đơn vị đào tạo", "Trường Đại học Giao thông vận tải Thành phố Hồ Chí Minh (UTH)"),
    ("Tên đề tài/ý tưởng", "CellGuard5G. Bảo mật thông tin giữa các thiết bị trong quy trình sản xuất ở khu công nghiệp"),
    ("Thành viên (họ tên, vai trò)", "Lê Hiền Đức – lập kế hoạch, theo dõi tiến độ, tài liệu và tổ chức dự án; Nguyễn Đình Minh Trọng – lập trình mô phỏng, giao diện và backend"),
    ("Nhóm chủ đề", "[Xác nhận nhóm chủ đề theo portal]"),
    ("05 từ khóa", "An ninh mạng công nghiệp; kỹ thuật dữ liệu; 5G riêng; IIoT; MQTT"),
    ("Giá trị đề xuất trong một câu", "CellGuard giúp người vận hành lab xem lý do của quyết định MQTT và truy xuất các bản tin liên quan trong một kịch bản AGV mô phỏng."),
]:
    p = doc.add_paragraph()
    p.add_run(label + "  ").bold = True
    p.add_run(value)

page()
heading(24)
paragraph("Tại Việt Nam, Make in Viet Nam tường thuật thử nghiệm mạng riêng 5G tại Pegatron [1]. Viettel High Tech công bố triển khai tại nhà máy Toshiba ở Đồng Nai, có kết nối AGV [2]. Các trường hợp này cung cấp bối cảnh, chưa cho biết mức độ phổ biến của nhu cầu.")
paragraph("Người dùng dự kiến là kỹ sư IT/OT, kỹ sư mạng công nghiệp và đơn vị tích hợp hệ thống. Nhóm đặt giả thuyết họ cần truy xuất lý do một thiết bị gửi telemetry bị từ chối. Chưa có phỏng vấn được ghi nhận trong hồ sơ; cần xác minh quy trình hiện tại và mức độ ưu tiên của nhu cầu.")
heading(31)
paragraph("Các nền tảng OT thương mại đã công bố tính năng theo dõi thiết bị và cảnh báo [3a–3d]. CellGuard tập trung vào một quy trình nhỏ trong lab, kết nối quyết định MQTT với bản tin làm bằng chứng và cho phép xem lại theo lượt. Nhóm chưa có cơ sở khẳng định tính mới tuyệt đối.")
heading(37)
paragraph("Xe AGV mô phỏng gửi telemetry qua MQTT tới broker trên máy cục bộ. Ứng dụng đánh giá quyền theo thiết bị và topic, lưu quyết định và cảnh báo theo luật vào SQLite. Dashboard hiển thị thông tin và bằng chứng. Client quan sát ghi nhận việc giao bản tin trong lab.")
paragraph("Luồng dự kiến khi có kết nối công nghiệp gồm thiết bị – mạng truy cập – máy chủ biên – ứng dụng giám sát. Prototype hiện dùng Next.js, MQTT.js và Aedes trên một máy, chưa tích hợp mạng 5G hoặc hệ thống sản xuất. Kịch bản chỉ xử lý telemetry mô phỏng.")

page()
heading(44)
paragraph("5G riêng là phương án cần xem xét khi AGV di chuyển giữa các vùng phủ và có yêu cầu về độ tin cậy hoặc quản trị kết nối. Nhóm sẽ so sánh với Wi-Fi và 4G trên cùng tuyến, tải và kích thước bản tin. Ethernet phù hợp với thiết bị cố định. NB-IoT cần được xem xét theo chu kỳ gửi và khả năng di động của thiết bị.")
paragraph("Chỉ tiêu dự kiến gồm p95 thời gian gửi–nhận, tỷ lệ giao bản tin và khoảng gián đoạn khi chuyển vùng. QoS mạng và vùng phủ phụ thuộc cấu hình của nhà cung cấp. Phương án dự phòng cần được đánh giá cùng người vận hành. Kết quả lab hiện tại không đo hiệu năng vô tuyến.")
heading(51)
paragraph("Lợi ích kỳ vọng là giảm thời gian tìm bằng chứng và giúp người vận hành hiểu quyết định. Nhóm dự kiến đo thời gian hoàn thành nhiệm vụ, tỷ lệ tìm đúng và phản hồi về khả năng sử dụng bằng bàn phím. Chưa có số liệu tác động thực tế.")
paragraph("Chi phí cần xác minh gồm thiết bị kết nối, hạ tầng, tích hợp và nhân sự vận hành. Mô phỏng giúp bắt đầu nghiên cứu với ít phần cứng hơn. Việc thí điểm cần đối tác, môi trường được phép và tiêu chí dừng nếu ảnh hưởng vận hành.")
heading(57)
paragraph("Ngày 1–14, xác nhận nhu cầu và tiêu chí cùng người dùng. Ngày 15–30, hoàn thiện kịch bản, giao diện và hồ sơ từng lượt. Ngày 31–60, chạy lặp theo nhãn và lưu kết quả. Ngày 61–90, nếu có đối tác và môi trường phù hợp, đánh giá kết nối và chi phí. Nhóm cần phản hồi chuyên gia và hỗ trợ môi trường thử nghiệm.")

page()
heading(62)
paragraph("Minh chứng hiện có gồm mã nguồn prototype, tài liệu chạy và kịch bản trình bày trong repository. [Bổ sung liên kết được phép chia sẻ và xác nhận quyền truy cập trước khi nộp.] Chưa đính kèm video hoặc kết quả thực nghiệm đã xác nhận.")
paragraph("Lê Hiền Đức lập kế hoạch, theo dõi tiến độ, kiểm tra định kỳ, tổ chức dự án, hướng dẫn thành viên và chỉnh sửa tài liệu, giao diện, backend. Nguyễn Đình Minh Trọng lập trình mô phỏng, giao diện, backend và tổ chức lại thư mục. [Xác nhận cách kiểm tra phần đóng góp.]")
heading(68)
paragraph("Dữ liệu demo là dữ liệu mô phỏng. Nguồn bối cảnh công khai được dẫn bên dưới. Lê Hiền Đức sử dụng Codex và Antigravity để hỗ trợ lập kế hoạch, tài liệu và mã nguồn. Nguyễn Đình Minh Trọng sử dụng Codex, Antigravity và Claude Code để hỗ trợ lập trình. Nhóm có tham khảo cách làm trên YouTube, TikTok và Facebook. [Xác nhận nguồn cụ thể, công cụ khác, quyền sử dụng và cách kiểm tra.]")
paragraph("Nhóm không đưa dữ liệu cá nhân hoặc dữ liệu vận hành thực tế vào demo. Giao diện cần được kiểm tra khả năng tiếp cận. Mọi trao đổi với người dùng cần có sự đồng ý phù hợp.")
template_paragraph(73)
template_paragraph(74)
template_paragraph(75)
template_paragraph(76)
paragraph("Nguồn tham khảo")
source_link("[1] Make in Viet Nam, “Đối tác Apple dùng mạng riêng 5G tại Việt Nam”, 2023.", "https://makeinvietnam.mic.gov.vn/baiviet/Doi-tac-Apple-dung-mang-rieng-5G-tai-Viet-Nam-BW7Tdoq9Ke")
source_link("[2] Viettel High Tech, “Viettel High Tech triển khai thành công mạng 5G Private tại nhà máy Toshiba”, 2026.", "https://viettelhightech.com.vn/viettel-high-tech-trien-khai-thanh-cong-mang-5g-private-tai-nha-may-toshiba")
source_link("[3a] Nozomi Guardian.", "https://technicaldocs.nozominetworks.com/guardian/latest/products/guardian/topics/intro/c_guardian.html")
source_link("[3b] Claroty Continuous Threat Detection.", "https://www.claroty.com/industrial-cybersecurity/ctd")
source_link("[3c] Cisco Cyber Vision.", "https://www.cisco.com/site/us/en/products/security/industrial-security/cyber-vision/index.html")
source_link("[3d] Forescout eyeInspect.", "https://docs.forescout.com/Home/Content/eyeinspect-landing.htm")

output = ROOT / "CellGuard_Deliverables/07_Ho_so_du_thi/WIC-02-OFT-Team-DRAFT.docx"
doc.save(output)
print(output)
