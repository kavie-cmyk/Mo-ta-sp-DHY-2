import { SectionShell } from './primitives/SectionShell'
import { SectionHeading } from './primitives/SectionHeading'
import { lmsScenarioA, standaloneFeatures, hmuValidate, hmuAlignment } from '../content/copy'
import { AccessibleAccordion } from './primitives/AccessibleAccordion'
import { accordions } from '../content/copy'
import {
  ArrowDown,
  ArrowRight,
  Building2,
  RefreshCw,
  Server,
  Target,
  Sparkles,
  ExternalLink,
} from 'lucide-react'
import './HMU.css'

/**
 * P0-4 — HMU deployment scenarios (2 scenarios: existing LMS / standalone),
 * written as implementation options rather than "research about HMU".
 */
export function HMU() {
  return (
    <SectionShell id="s07" tone="muted" labelledBy="s07-title">
      <SectionHeading
        headingId="s07-title"
        eyebrow="Triển khai cùng Nhà trường"
        headline="Hai cách đặt sản phẩm vào hạ tầng đào tạo"
        subheadline="Studio được thiết kế để bổ sung vào hạ tầng đào tạo hiện có, thay vì yêu cầu Nhà trường thay thế hệ thống đang sử dụng."
      />

      <div className="hmu__scenarios">
        {/* Scenario A */}
        <div className="hmu__scenario">
          <div className="hmu__scenario-head">
            <Building2 size={18} aria-hidden="true" />
            <span>Kịch bản A — Nhà trường đã có LMS</span>
          </div>
          <ol className="hmu__flow">
            {lmsScenarioA.map((block, i) => (
              <li key={i} className="hmu__flow-item">
                <span className="hmu__flow-node">{block.title}</span>
                {i < lmsScenarioA.length - 1 ? (
                  <>
                    <ArrowRight className="hmu__flow-arrow-h" aria-hidden="true" size={15} />
                    <ArrowDown className="hmu__flow-arrow-v" aria-hidden="true" size={15} />
                  </>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="hmu__return">
            <RefreshCw size={14} aria-hidden="true" />
            <span>Trả kết quả / trạng thái hoàn thành về LMS khi tích hợp cho phép</span>
          </div>
        </div>

        {/* Scenario B */}
        <div className="hmu__scenario">
          <div className="hmu__scenario-head">
            <Server size={18} aria-hidden="true" />
            <span>Kịch bản B — Chưa dùng LMS cho hoạt động này</span>
          </div>
          <p className="hmu__scenario-desc">
            Studio có thể vận hành độc lập cho hoạt động luyện tư duy lâm sàng:
          </p>
          <ul className="hmu__standalone">
            {standaloneFeatures.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
          <p className="hmu__scenario-note">
            Không thay thế LMS toàn trường — chỉ cung cấp môi trường học chuyên biệt cho hoạt động
            này.
          </p>
        </div>
      </div>

      {/* Strategic alignment block (P5) */}
      <div className="hmu__strategy">
        <div className="hmu__strategy-head">
          <Target size={18} aria-hidden="true" />
          <h3 className="hmu__strategy-title">Tương thích với định hướng đào tạo của Nhà trường</h3>
        </div>
        <p className="hmu__strategy-desc">
          Dựa trên thông tin công khai, định hướng đào tạo của Đại học Y Hà Nội và vị trí bổ sung của
          Studio khớp nhau ở bốn điểm:
        </p>

        <div className="hmu__strategy-grid">
          <div className="hmu__strategy-col hmu__strategy-col--hmu">
            <div className="hmu__strategy-col-head">
              <Building2 size={16} aria-hidden="true" />
              <span>Định hướng của Nhà trường</span>
            </div>
            <ul className="hmu__strategy-list">
              {hmuAlignment.map((pair) => (
                <li key={pair.hmu} className="hmu__strategy-item">
                  <strong>{pair.hmu}</strong>
                  <span>{pair.hmuDetail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hmu__strategy-connector" aria-hidden="true">
            <Sparkles size={16} />
          </div>
          <div className="hmu__strategy-col hmu__strategy-col--sava">
            <div className="hmu__strategy-col-head">
              <Sparkles size={16} aria-hidden="true" />
              <span>Đóng góp của Studio</span>
            </div>
            <ul className="hmu__strategy-list">
              {hmuAlignment.map((pair) => (
                <li key={pair.hmu} className="hmu__strategy-item">
                  <strong>{pair.sava}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hmu__strategy-foot">
          <p>
            <strong>Nguồn tham khảo (thông tin công khai):</strong> bài đăng của Đại học Y Hà Nội về
            “Hội nghị tổng kết năm học 2025–2026 và triển khai công tác đào tạo đại học năm học
            2026–2027” (hmu.edu.vn) và khóa học trên LMS của Nhà trường, ví dụ “Module S3.12.4: Da
            liễu” (lms.hmu.edu.vn, khóa 7484).
          </p>
          <p className="hmu__strategy-boundary">
            Sự tương thích ở đây là tương thích về định hướng dựa trên nguồn công khai — không phải
            yêu cầu sản phẩm đã được Nhà trường xác nhận. Nội dung và cách triển khai vẫn cần được
            trao đổi trực tiếp.
          </p>
          <div className="hmu__strategy-links">
            <a
              href="https://hmu.edu.vn/vn/tID4_hoi-nghi-tong-ket-nam-hoc-20252026-va-trien-khai-cong-tac-dao-tao-dai-hoc-nam-hoc-20262027.html"
              target="_blank"
              rel="noreferrer"
            >
              hmu.edu.vn — Hội nghị tổng kết & triển khai đào tạo
              <ExternalLink size={12} aria-hidden="true" />
            </a>
            <a
              href="https://lms.hmu.edu.vn/course/info.php?id=7484"
              target="_blank"
              rel="noreferrer"
            >
              lms.hmu.edu.vn — Module S3.12.4: Da liễu
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Alignment block */}
      <div className="hmu__align">
        <h3 className="hmu__align-title">Những nội dung cần thống nhất cùng Nhà trường</h3>
        <p className="hmu__align-desc">
          Đây là các nội dung hai bên cần thống nhất khi thiết kế phương án triển khai:
        </p>
        <ul className="hmu__align-list">
          {hmuValidate.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hmu__accordion">
        <AccessibleAccordion
          items={[
            {
              title: accordions[3].title,
              content: accordions[3].body.map((p, i) => <p key={i}>{p}</p>),
            },
          ]}
        />
      </div>
    </SectionShell>
  )
}
