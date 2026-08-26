import { SectionShell } from './primitives/SectionShell'
import { SectionHeading } from './primitives/SectionHeading'
import { positioningLayers } from '../content/copy'
import { ArrowRight, ArrowDown, Layers } from 'lucide-react'
import './Problem.css'

const conventional = ['Bài giảng', 'Câu hỏi', 'Đáp án']
const studioFlow = ['Tình huống', 'Dữ kiện', 'Lập luận', 'Quyết định', 'Phản hồi', 'Luyện lại']

function MiniFlow({ steps, muted = false }: { steps: string[]; muted?: boolean }) {
  return (
    <ol className={`mini-flow ${muted ? 'mini-flow--muted' : ''}`}>
      {steps.map((s, i) => (
        <li key={i} className="mini-flow__item">
          <span className="mini-flow__node">{s}</span>
          {i < steps.length - 1 ? (
            <>
              <ArrowRight className="mini-flow__arrow-h" aria-hidden="true" size={16} />
              <ArrowDown className="mini-flow__arrow-v" aria-hidden="true" size={16} />
            </>
          ) : null}
        </li>
      ))}
    </ol>
  )
}

export function Problem() {
  return (
    <SectionShell id="s02" labelledBy="s02-title">
      <SectionHeading
        headingId="s02-title"
        eyebrow="Từ biết kiến thức đến biết sử dụng kiến thức"
        headline="Biết kiến thức chưa đồng nghĩa với biết lập luận trong ca bệnh"
        subheadline="Khi dữ kiện xuất hiện chưa đầy đủ, sinh viên phải quyết định nên hỏi gì, tìm gì, hiểu kết quả ra sao và khi nào cần thay đổi giả thuyết."
      >
        <div className="problem__body">
          <p>
            Bài giảng, sách điện tử, video, ngân hàng câu hỏi và LMS giúp truyền đạt kiến thức tốt.
            Nhưng một câu trả lời đúng chưa cho biết sinh viên đã đi đến kết luận bằng cách nào.
            Studio bổ sung một lớp luyện tập nơi quá trình đó trở nên nhìn thấy được.
          </p>
        </div>
      </SectionHeading>

      <div className="problem__contrast">
        <div className="problem__panel">
          <p className="problem__panel-label">Tiếp nhận kiến thức</p>
          <p className="problem__panel-title">Cách học nội dung</p>
          <MiniFlow steps={conventional} muted />
        </div>
        <div className="problem__panel problem__panel--accent">
          <p className="problem__panel-label">Sử dụng kiến thức trong tình huống</p>
          <p className="problem__panel-title">Luyện tư duy lâm sàng</p>
          <MiniFlow steps={studioFlow} />
        </div>
      </div>

      <p className="problem__caption">
        Studio bổ sung lớp luyện sử dụng kiến thức trong một tình huống lâm sàng có diễn tiến —
        song song với các hình thức học hiện có.
      </p>

      {/* Complementary positioning: 3 layers — knowledge → reasoning → practice */}
      <div className="problem__layers">
        <div className="problem__layers-head">
          <Layers size={16} aria-hidden="true" />
          <span>Vị trí bổ sung của Studio trong chuỗi đào tạo</span>
        </div>
        <ol className="problem__layers-flow">
          {positioningLayers.map((layer, i) => (
            <li
              key={layer.label}
              className={`problem__layer ${layer.muted ? 'problem__layer--muted' : 'problem__layer--core'}`}
            >
              <span className="problem__layer-label" aria-hidden="true">
                {layer.label}
              </span>
              <div className="problem__layer-body">
                <h3 className="problem__layer-title">{layer.title}</h3>
                <p className="problem__layer-desc">{layer.desc}</p>
              </div>
              {i < positioningLayers.length - 1 ? (
                <>
                  <ArrowRight className="problem__layer-arrow-h" aria-hidden="true" size={16} />
                  <ArrowDown className="problem__layer-arrow-v" aria-hidden="true" size={16} />
                </>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="problem__layers-note">
          Studio nằm giữa hai lớp quen thuộc: không thay thế lớp học kiến thức, cũng không thay thế
          thực hành lâm sàng — nó lấp khoảng luyện tập lập luận trước và trong khi sinh viên chạm
          tình huống thật.
        </p>
      </div>
    </SectionShell>
  )
}
