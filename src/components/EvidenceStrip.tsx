import { SectionShell } from './primitives/SectionShell'
import { evidenceCards } from '../content/copy'
import { BookOpenCheck, ExternalLink } from 'lucide-react'
import './EvidenceStrip.css'

/**
 * MEP-WEB-P5 — Evidence strip (verified sources).
 * Renders right after the Problem section: 3 cards citing peer-reviewed
 * systematic reviews. Every claim is tied to a PubMed ID + journal + year.
 */
export function EvidenceStrip() {
  return (
    <SectionShell id="s02b" tone="muted" labelledBy="s02b-title">
      <div className="evidence">
        <div className="evidence__head">
          <span className="evidence__badge">
            <BookOpenCheck size={16} aria-hidden="true" />
            Bằng chứng từ nghiên cứu
          </span>
          <h2 id="s02b-title" className="evidence__title">
            Tại sao luyện tư duy lâm sàng cần một lớp thực hành riêng
          </h2>
          <p className="evidence__sub">
            Các tổng quan hệ thống trong giáo dục y khoa đều chỉ ra: dạy lập luận lâm sàng có thể đo
            lường được hiệu quả, và công cụ số có vai trò bổ trợ — nhưng các bước lập luận khó vẫn
            chưa được luyện rộng rãi.
          </p>
        </div>

        <div className="evidence__grid">
          {evidenceCards.map((card) => (
            <article key={card.pmid} className="evidence__card">
              <p className="evidence__claim">{card.claim}</p>
              <p className="evidence__detail">{card.detail}</p>
              <footer className="evidence__meta">
                <span className="evidence__src">
                  {card.source}, {card.year}
                </span>
                <a
                  className="evidence__link"
                  href={`https://pubmed.ncbi.nlm.nih.gov/${card.pmid}/`}
                  target="_blank"
                  rel="noreferrer"
                >
                  PMID {card.pmid}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </footer>
            </article>
          ))}
        </div>

        <p className="evidence__note">
          Số liệu được trích từ tóm tắt (abstract) của các nghiên cứu trên. Việc trích dẫn nhằm minh
          họa bối cảnh khoa học cho đề xuất; không phải kết quả đo lường trên sinh viên của Nhà
          trường.
        </p>
      </div>
    </SectionShell>
  )
}
