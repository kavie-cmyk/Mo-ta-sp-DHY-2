/**
 * MEP-WEB-P2A — Website Copy (v1.0) → content data.
 *
 * This file is the single source of copy for the website. It mirrors the
 * approved P2A copy. Keep wording intact; only tiny web-format tweaks allowed.
 */

export const site = {
  productName: 'SAVA Clinical Reasoning Studio',
  tagline: 'Môi trường học tương tác giúp sinh viên y luyện tư duy lâm sàng qua ca bệnh mô phỏng.',
  closing: {
    line1: 'Đề xuất này là cơ sở để cùng nhà trường trao đổi về môn học, nhóm sinh viên và tình huống đào tạo phù hợp nhất.',
    line2: 'Bước trao đổi tiếp theo nên bắt đầu từ một câu hỏi cụ thể: sinh viên cần được luyện loại tư duy nào, trong môn học và bối cảnh nào?',
  },
  nextStep: {
    eyebrow: 'Bước tiếp theo',
    headline: 'Từ mô tả sản phẩm đến một ca học cụ thể',
    sub: 'Chúng tôi sẵn sàng cùng Nhà trường chọn một môn học, xác định mục tiêu sinh viên cần luyện và đồng xây dựng một ca mẫu để dùng thử.',
    cta: 'Đề xuất bước trao đổi tiếp theo: chọn một môn học, cùng xây dựng một ca mẫu',
    note: 'Bước tiếp theo nên bắt đầu từ một câu hỏi cụ thể: sinh viên cần được luyện loại tư duy nào, trong môn học và bối cảnh nào?',
    contact: {
      label: 'Liên hệ trao đổi với SAVA',
      email: 'thuta@savameta.com',
      phone: '0764 384 010',
      phoneRaw: '0764384010',
    },
  },
  footerMicrocopy:
    'SAVA Clinical Reasoning Studio — mô tả sản phẩm để trao đổi triển khai cùng Nhà trường.',
}


export interface FlowStep {
  title: string
  detail: string
}

export const studentFlow: FlowStep[] = [
  { title: 'Ca bệnh', detail: 'Nhận tình huống và mục tiêu học, chưa thấy lời giải.' },
  { title: 'Hỏi bệnh', detail: 'Chủ động khai thác thông tin từ bệnh nhân AI.' },
  { title: 'Thu thập dữ kiện', detail: 'Chọn thăm khám, xét nghiệm hoặc hình ảnh cần xem.' },
  { title: 'Chẩn đoán phân biệt', detail: 'Tạo, xếp hạng và cập nhật các khả năng đang cân nhắc.' },
  { title: 'Giải thích', detail: 'Liên kết dữ kiện với giả thuyết và nêu lý do.' },
  { title: 'Quyết định', detail: 'Đưa ra lựa chọn phù hợp với mục tiêu của ca học.' },
  { title: 'Phản hồi', detail: 'Xem phần đã làm tốt, phần còn thiếu và lý do.' },
  { title: 'Học bổ trợ', detail: 'Tập trung vào đúng nội dung còn yếu.' },
  { title: 'Làm lại', detail: 'Thử lại điểm lập luận hoặc một tình huống tương đương.' },
]

export const lecturerFlow: FlowStep[] = [
  { title: 'Mục tiêu học tập', detail: 'Xác định điều sinh viên cần luyện.' },
  { title: 'Biên soạn ca', detail: 'Tạo bệnh nhân, dữ kiện, câu hỏi và cách phản hồi.' },
  { title: 'AI hỗ trợ bản nháp', detail: 'Gợi ý nội dung để giảng viên xem và sửa.' },
  { title: 'Kiểm duyệt chuyên môn', detail: 'Kiểm tra tính đúng đắn của nội dung y khoa.' },
  { title: 'Phê duyệt học thuật', detail: 'Xác nhận mục tiêu, cách đánh giá và quyền sử dụng.' },
  { title: 'Giao cho lớp', detail: 'Chọn nhóm sinh viên và đưa ca vào hoạt động học.' },
  { title: 'Xem lớp gặp khó ở đâu', detail: 'Quan sát dữ kiện bị bỏ qua, điểm hay xin gợi ý và phần học bổ trợ.' },
  { title: 'Điều chỉnh nội dung', detail: 'Cập nhật ca hoặc cách giảng khi có cơ sở.' },
]

export const aiRoles = [
  {
    title: 'Bệnh nhân AI',
    body: 'Tạo cuộc hỏi bệnh tự nhiên hơn, nhưng chỉ sử dụng dữ kiện đã được biên soạn cho ca. Nếu thông tin không tồn tại, hệ thống không tự sáng tạo thêm chi tiết lâm sàng.',
    boundary: 'Chỉ trả lời trong phạm vi dữ kiện ca đã biên soạn.',
  },
  {
    title: 'Trợ giảng AI có kiểm soát nguồn',
    body: 'Có thể đưa gợi ý nhẹ, câu hỏi gợi mở hoặc giải thích dựa trên nguồn được chấp thuận sau khi sinh viên đã tự thử.',
    boundary: 'Gợi ý sau khi sinh viên đã tự thử.',
  },
  {
    title: 'AI hỗ trợ giảng viên',
    body: 'Hỗ trợ tạo bản nháp nội dung và tóm tắt những xu hướng đã có trong số liệu lớp. AI không tự phê duyệt hoặc xuất bản nội dung y khoa.',
    boundary: 'Hỗ trợ bản nháp; không tự phê duyệt.',
  },
]

export const modalityDecisions = [
  {
    if: 'Cần hiểu cấu trúc hoặc cơ chế',
    then: '3D',
    note: 'Cấu trúc, cơ chế trong không gian.',
  },
  {
    if: 'Cần diễn giải dữ kiện chẩn đoán',
    then: 'X-quang / CT / MRI / ECG / hình ảnh y khoa',
    note: 'Dữ kiện cần được đọc và diễn giải trong ca.',
  },
  {
    if: 'Cần tương tác hiện diện hoặc không gian ở mức cao hơn',
    then: 'VR/XR tùy chọn',
    note: 'Lựa chọn mở rộng, không bắt buộc.',
  },
]

export const comparison = [
  {
    tool: 'Chatbot AI',
    focus: 'Hỏi đáp và giải thích kiến thức',
    add: 'AI phản ứng theo ca bệnh và lập luận sinh viên đã thể hiện; không đưa lời giải ngay ở những điểm cần tự suy nghĩ.',
  },
  {
    tool: 'Atlas 3D',
    focus: 'Khám phá cấu trúc giải phẫu',
    add: 'Đưa 3D vào một vấn đề lâm sàng cụ thể và gắn nó với dữ kiện hoặc câu hỏi cần giải thích.',
  },
  {
    tool: 'LMS',
    focus: 'Quản lý khóa học, người dùng, bài tập và tiến độ',
    add: 'Cung cấp hoạt động luyện tư duy lâm sàng; có thể được mở từ LMS hiện hữu.',
  },
  {
    tool: 'Bệnh nhân ảo',
    focus: 'Hỏi bệnh và tương tác với bệnh nhân mô phỏng',
    add: 'Nối phần hỏi bệnh với Bảng dữ kiện, chẩn đoán phân biệt, hình ảnh/3D, phản hồi và luyện lại.',
  },
  {
    tool: 'Ngân hàng câu hỏi',
    focus: 'Câu hỏi, đáp án và giải thích',
    add: 'Bắt đầu từ một tình huống để sinh viên tự tìm dữ kiện và cập nhật lập luận trước khi có kết luận.',
  },
]

export const caseAnatomyGroups = [
  {
    title: 'Mục tiêu & đối tượng',
    chips: ['Mục tiêu học', 'Đối tượng sinh viên'],
  },
  {
    title: 'Bệnh nhân & dữ kiện',
    chips: ['Bệnh nhân', 'Dữ kiện', 'Bảng dữ kiện ca bệnh'],
  },
  {
    title: 'Thăm khám / xét nghiệm / hình ảnh / 3D',
    chips: ['Thăm khám', 'Xét nghiệm', 'Hình ảnh y khoa', '3D'],
  },
  {
    title: 'Điểm lập luận & quyết định',
    chips: ['Điểm yêu cầu lập luận', 'Chẩn đoán phân biệt', 'Quyết định'],
  },
  {
    title: 'Tiêu chí phản hồi & học bổ trợ',
    chips: ['Tiêu chí phản hồi', 'Học bổ trợ', 'Làm lại'],
  },
  {
    title: 'Nguồn / phiên bản / kiểm duyệt',
    chips: ['Nguồn tham chiếu', 'Phiên bản', 'Kiểm duyệt'],
  },
]

export const learningLoopSteps = [
  { title: 'Sinh viên hành động' },
  { title: 'Hệ thống ghi nhận' },
  { title: 'Đối chiếu tiêu chí đã duyệt' },
  { title: 'Phản hồi' },
  { title: 'Học bổ trợ đúng phần yếu' },
  { title: 'Làm lại' },
]

export const remediationExamples = [
  { issue: 'Bỏ sót dữ kiện', action: 'Bài ngắn yêu cầu nhận diện dữ kiện.' },
  { issue: 'Diễn giải sai hình ảnh', action: 'Bài đọc hình kèm giải thích.' },
  { issue: 'Chẩn đoán phân biệt quá hẹp', action: 'Ca ngắn buộc cân nhắc thêm khả năng.' },
  { issue: 'Chưa hiểu cơ chế', action: 'Sơ đồ, hoạt ảnh hoặc 3D ngắn.' },
  { issue: 'Chọn xét nghiệm chưa hợp lý', action: 'Tình huống tập trung vào lựa chọn và lý do.' },
]

export const governanceSteps = [
  { title: 'Biên soạn', detail: 'Tạo ca và gắn nguồn tham chiếu.' },
  { title: 'Kiểm duyệt chuyên môn', detail: 'Kiểm tra tính đúng đắn của nội dung y khoa.' },
  { title: 'Phê duyệt học thuật', detail: 'Xác nhận mục tiêu học và quyền đưa vào sử dụng.' },
  { title: 'Đưa vào sử dụng', detail: 'Giao ca đã duyệt cho sinh viên.' },
]

export const lecturerInsights = [
  'Dữ kiện thường bị bỏ qua',
  'Điểm sinh viên hay xin gợi ý',
  'Phần chẩn đoán phân biệt thường thiếu',
  'Hình ảnh hoặc dấu hiệu thường bị diễn giải chưa đúng',
  'Nội dung học bổ trợ được sử dụng',
  'Thay đổi sau lần luyện lại',
  'Điểm trong ca thường gây khó khăn',
]

export const lmsIntegrationFlow = [
  { title: 'LMS của trường' },
  { title: 'Khóa học / Lớp / Bài tập' },
  { title: 'SAVA Clinical Reasoning Studio' },
  { title: 'Hoạt động học: ca bệnh / AI / dữ kiện / 3D / phản hồi' },
  { title: 'Hoàn thành / Kết quả tóm tắt' },
]

export const hmuKnown = [
  'Nhà trường đang vận hành LMS.',
  'Có hoạt động liên quan đến đào tạo số và học liệu số.',
  'Có bối cảnh phù hợp để trao đổi về một ứng dụng học y chuyên biệt có khả năng tích hợp.',
]

export const hmuValidate = [
  'Môn học / chủ đề ưu tiên',
  'Nhóm sinh viên và mục tiêu học tập',
  'Quy trình duyệt nội dung',
  'Hạ tầng đăng nhập / LMS',
  'Quyền sử dụng hình ảnh và ca bệnh',
  'Bảo mật và lưu trữ dữ liệu',
  'Tiêu chí đánh giá hoạt động học',
]

/* ---------- MEP-WEB-P4: Product architecture (4 blocks) ---------- */

export interface PlatformBlock {
  index: string
  title: string
  icon: string
  items: string[]
  note: string
}

export const platformBlocks: PlatformBlock[] = [
  {
    index: '01',
    title: 'Không gian học của sinh viên',
    icon: 'student',
    items: [
      'Ca bệnh tương tác',
      'Bệnh nhân mô phỏng',
      'Thu thập dữ kiện',
      'Hình ảnh y khoa / 3D',
      'Chẩn đoán phân biệt',
      'Giải thích lập luận',
      'Phản hồi',
      'Học bổ trợ',
      'Làm lại',
    ],
    note: 'Nơi sinh viên hỏi bệnh, lập luận và luyện lại qua từng ca.',
  },
  {
    index: '02',
    title: 'Không gian của giảng viên',
    icon: 'faculty',
    items: [
      'Xác định mục tiêu học',
      'Biên soạn ca',
      'AI hỗ trợ bản nháp',
      'Kiểm duyệt chuyên môn',
      'Phê duyệt học thuật',
      'Giao ca cho lớp',
      'Theo dõi điểm sinh viên gặp khó',
      'Điều chỉnh nội dung',
    ],
    note: 'Nơi giảng viên xây dựng, kiểm soát và cải thiện ca học.',
  },
  {
    index: '03',
    title: 'Kho nội dung học tập',
    icon: 'content',
    items: [
      'Ca bệnh',
      'Hình ảnh y khoa',
      'Mô hình 3D',
      'Tài liệu tham chiếu',
      'Tiêu chí phản hồi',
      'Nội dung học bổ trợ',
      'Phiên bản nội dung',
    ],
    note: 'Nội dung y khoa được biên soạn, duyệt và quản lý phiên bản tập trung.',
  },
  {
    index: '04',
    title: 'Quản trị & tích hợp',
    icon: 'admin',
    items: [
      'Người dùng',
      'Lớp học',
      'Phân quyền',
      'Tích hợp LMS',
      'Trạng thái hoàn thành',
      'Kết quả tóm tắt',
      'Quản trị nội dung',
    ],
    note: 'Nền tảng vận hành cho lớp học và kết nối với hệ thống của trường.',
  },
]

/* ---------- MEP-WEB-P4: HMU deployment scenarios ---------- */

export const lmsScenarioA = [
  { title: 'LMS hiện hữu' },
  { title: 'Khóa học / Lớp / Bài tập' },
  { title: 'SAVA Clinical Reasoning Studio' },
  { title: 'Ca bệnh tương tác' },
  { title: 'Kết quả / Trạng thái hoàn thành' },
]

export const standaloneFeatures = [
  'Tài khoản',
  'Lớp học',
  'Giao ca',
  'Theo dõi hoạt động',
  'Nội dung',
  'Kết quả tóm tắt',
]

/* ---------- MEP-WEB-P4: Next step CTA ---------- */

export const nextStepFlow = [
  { title: 'Chọn môn / chủ đề' },
  { title: 'Xác định mục tiêu sinh viên cần luyện' },
  { title: 'Đồng xây dựng một ca mẫu' },
  { title: 'Giảng viên / chuyên gia kiểm duyệt' },
  { title: 'Sinh viên dùng thử' },
  { title: 'Đánh giá và điều chỉnh' },
]

export const accordions = [
  {
    title: 'Xem chi tiết cách một ca được cấu tạo',
    body: [
      'Một ca có thể quy định dữ kiện nào được mở ở từng thời điểm, điều gì xảy ra khi sinh viên chọn một thăm khám hoặc xét nghiệm, và khi nào cần dừng lại để yêu cầu người học đưa ra lập luận. Ca cũng gắn với bộ tiêu chí phản hồi, tài liệu tham chiếu và các nội dung học bổ trợ đã được chuẩn bị trước.',
      'Khi nội dung y khoa hoặc tiêu chí phản hồi thay đổi đáng kể, phiên bản mới cần được kiểm duyệt lại để biết rõ sinh viên đã làm bài với nội dung nào.',
    ],
  },
  {
    title: 'Xem ví dụ các dạng học bổ trợ',
    body: [
      'Nội dung củng cố được chọn theo phần còn yếu quan sát được trong ca. Mục tiêu không phải đưa thêm một “bài đọc chung”, mà tạo một hoạt động đủ ngắn và đủ cụ thể để sinh viên có thể sửa lỗi rồi thử lại ngay.',
    ],
  },
  {
    title: 'Giảng viên có thể theo dõi những gì?',
    body: [
      'Bảng theo dõi nên ưu tiên câu hỏi sư phạm: sinh viên hay bỏ qua dữ kiện nào, cần hỗ trợ ở đâu, điểm nào của ca gây nhầm lẫn và sau học bổ trợ có thay đổi gì trong chính hoạt động học. Không dùng các nhãn hoặc điểm số ngụ ý “đủ năng lực hành nghề” nếu không có cơ sở đánh giá phù hợp.',
    ],
  },
  {
    title: 'Có thể mở rộng sang những lĩnh vực nào?',
    body: [
      'Cùng một cách tổ chức ca bệnh có thể được cấu hình cho các lĩnh vực như tim mạch, thần kinh, chẩn đoán hình ảnh, giao tiếp lâm sàng hoặc luyện trình tự nhận thức trước khi vào phòng kỹ năng. Đây là khả năng mở rộng của sản phẩm, không phải danh sách môn học đã được HMU lựa chọn.',
    ],
  },
  {
    title: 'Những gì cần xác nhận thêm với Đại học Y Hà Nội?',
    body: [
      'Trước khi biến mô tả sản phẩm thành đề xuất cụ thể cho một môn học hoặc đơn vị, cần xác nhận trực tiếp nhu cầu học tập, nhóm sinh viên, quy trình nội dung, hạ tầng LMS, yêu cầu dữ liệu và tiêu chí đánh giá. Ca khó thở/hô hấp chỉ là ví dụ minh họa trong mô tả sản phẩm.',
    ],
  },
]

/* ---------- MEP-WEB-P5: Evidence strip (verified sources) ---------- */

export interface EvidenceCard {
  pmid: string
  source: string
  year: string
  claim: string
  detail: string
}

export const evidenceCards: EvidenceCard[] = [
  {
    pmid: '41488570',
    source: 'Perspectives on Medical Education',
    year: '2025',
    claim:
      'Hầu hết nghiên cứu cho thấy dạy tư duy lâm sàng có đo lường cải thiện',
    detail:
      'Tổng quan hệ thống 50 nghiên cứu về dạy tư duy lâm sàng ở bậc đại học y khoa: 46/50 (92%) báo cáo cải thiện đo lường được; hoạt động nhóm nhỏ và công nghệ, mô phỏng dạng trò chơi nghiêm túc có kết quả tích cực.',
  },
  {
    pmid: '35550085',
    source: 'BMC Medical Education',
    year: '2022',
    claim: 'Bệnh nhân ảo có thể bổ sung cho việc luyện tư duy lâm sàng',
    detail:
      'Tổng quan hệ thống 19 nghiên cứu: 11 báo cáo tác động tích cực, 4 không có khác biệt có ý nghĩa, 4 kết quả trộn lẫn. Các thành phần như thu thập dữ kiện, ý tưởng chẩn đoán và quản lý bệnh nhân cải thiện thường xuyên hơn (72% phân tích) so với các thước đo chung.',
  },
  {
    pmid: '39485118',
    source: 'Academic Medicine',
    year: '2025',
    claim:
      'Khoảng trống: nhiều bệnh nhân ảo chưa huấn luyện các bước lập luận khó',
    detail:
      'Tổng quan hệ thống 35 bài về bệnh nhân ảo và phản hồi tư duy lâm sàng: các bước dễ đánh giá (chẩn đoán chính, kế hoạch xử trí, thu thập thông tin) được chú trọng; ít công cụ được thiết kế cho biểu đạt vấn đề, tạo giả thuyết và giải thích chẩn đoán.',
  },
]

/* ---------- MEP-WEB-P5: HMU strategic alignment (verified public sources) ---------- */

export interface AlignmentPair {
  hmu: string
  hmuDetail: string
  sava: string
}

export const hmuAlignment: AlignmentPair[] = [
  {
    hmu: 'Chương trình đào tạo theo chuẩn năng lực',
    hmuDetail: 'Nhà trường định hướng phát triển chương trình theo năng lực đầu ra.',
    sava: 'Studio cung cấp hoạt động luyện một năng lực cụ thể: lập luận lâm sàng trong ca bệnh.',
  },
  {
    hmu: 'Chuyển đổi số và học liệu số',
    hmuDetail: 'Mục tiêu năm học: số hóa quản trị đào tạo, hoàn thiện học liệu số, LMS và Portal.',
    sava: 'Môi trường học số chuyên biệt, hoạt động được qua trình duyệt, có thể mở từ LMS.',
  },
  {
    hmu: 'Tăng cường đào tạo lâm sàng và thực hành',
    hmuDetail: 'Nhà trường mở rộng đào tạo lâm sàng, thực hành cộng đồng.',
    sava: 'Ca bệnh tương tác giúp luyện quá trình ra quyết định trước và trong khi thực hành.',
  },
  {
    hmu: 'Hoàn thiện lượng giá và ngân hàng câu hỏi',
    hmuDetail: 'Nhà trường tiếp tục hoàn thiện hệ thống lượng giá, ngân hàng câu hỏi.',
    sava: 'Phản hồi dựa trên tiêu chí đã duyệt và tín hiệu hoạt động học có thể bổ sung cho lượng giá.',
  },
]

/* ---------- MEP-WEB-P5: Complementary positioning layers ---------- */

export interface PositioningLayer {
  label: string
  title: string
  desc: string
  muted?: boolean
}

export const positioningLayers: PositioningLayer[] = [
  {
    label: 'Lớp 1',
    title: 'Học kiến thức',
    desc: 'Bài giảng, sách, video, ngân hàng câu hỏi, LMS — nơi sinh viên tiếp nhận kiến thức.',
    muted: true,
  },
  {
    label: 'Lớp 2',
    title: 'Luyện tư duy lâm sàng',
    desc: 'Studio bổ sung lớp luyện lập luận trong ca bệnh: hỏi bệnh, tìm dữ kiện, cân nhắc giả thuyết, giải thích quyết định, nhận phản hồi.',
  },
  {
    label: 'Lớp 3',
    title: 'Thực hành lâm sàng',
    desc: 'Phòng thực hành kỹ năng, thực hành lâm sàng và cộng đồng — nơi vận dụng trong môi trường thật.',
    muted: true,
  },
]

/* ---------- MEP-WEB-P5: Pilot evaluation dimensions ---------- */

export interface PilotDimension {
  title: string
  detail: string
}

export const pilotDimensions: PilotDimension[] = [
  {
    title: 'Giá trị học tập',
    detail: 'Sinh viên thực hiện vòng lập luận thế nào, gặp khó ở đâu và hành động học thay đổi ra sao sau phản hồi hoặc lần luyện lại?',
  },
  {
    title: 'Khả năng sử dụng',
    detail: 'Ca bệnh dễ dùng trên trình duyệt, thiết bị và với nhóm sinh viên thực tế không?',
  },
  {
    title: 'Vận hành học thuật',
    detail: 'Quy trình biên soạn, kiểm duyệt và phê duyệt ca bệnh có khớp với quy trình của trường không?',
  },
  {
    title: 'Triển khai',
    detail: 'Kết nối với LMS, phân quyền, dữ liệu và nguồn lực vận hành có khả thi khi mở rộng không?',
  },
]

/* ---------- MEP-WEB-P5.1: Verified reference (SAVA 3D demo) ---------- */

export interface ReferenceCard {
  label: string
  title: string
  body: string
  boundary: string
  cta: string
  href: string
  source?: string
}

/**
 * SAVA HeartLab 3D — technical demo. Verified 2026-08-26:
 * loads on stg-mobile.savameta.com, interactive 3D heart (rotate / zoom /
 * explode), 4 lesson modules, WebGL canvas rendering. Used only as a
 * technical-capability demonstration, never as a finished product or
 * evidence of teaching effectiveness.
 */
export const savaDemoCard: ReferenceCard = {
  label: 'Demo 3D của SAVA',
  title: 'Trải nghiệm thử mô hình tim 3D',
  body: 'Một demo kỹ thuật 3D y khoa do SAVA phát triển, cho phép người xem trực tiếp trải nghiệm cách nội dung giải phẫu có thể được trình bày trong không gian 3D.',
  boundary:
    'Demo minh họa năng lực kỹ thuật 3D của SAVA; không phải Clinical Reasoning Studio và không đại diện cho sản phẩm hoàn chỉnh được mô tả trên website.',
  cta: 'Mở demo 3D',
  href: 'https://stg-mobile.savameta.com/heartlab-3d-v1/index.html',
  source: 'savameta.com · HeartLab 3D',
}
