import { savaDemoCard } from '../content/copy'
import { Box, ExternalLink, ShieldCheck } from 'lucide-react'
import './ExperienceReference.css'

/**
 * MEP-WEB-P5.1 — Verified technical reference: SAVA 3D demo.
 *
 * Note: the proposed TikTok VR/XR reference was NOT included — fresh
 * verification (2026-08-26) showed the video is unrelated to VR/XR in
 * education, so per the HARD RULE it was BLOCKED rather than mislabeled.
 *
 * This card presents only the SAVA HeartLab 3D technical demo, explicitly
 * labeled as a technical capability demonstration (not Clinical Reasoning
 * Studio, not a finished product, not evidence of teaching effectiveness).
 */
export function ExperienceReference() {
  return (
    <div className="xr-ref__wrap">
      <h3 className="xr-ref__subhead">Xem trải nghiệm minh họa</h3>
      <p className="xr-ref__intro">
        SAVA có thể cho Nhà trường xem trực tiếp một demo kỹ thuật về khả năng trình bày nội dung
        giải phẫu trong không gian 3D.
      </p>

      <div className="xr-ref__grid">
        <article className="xr-ref__card xr-ref__card--demo">
          <div className="xr-ref__card-head">
            <span className="xr-ref__card-icon" aria-hidden="true">
              <Box size={20} />
            </span>
            <span className="xr-ref__card-label">{savaDemoCard.label}</span>
          </div>
          <h4 className="xr-ref__card-title">{savaDemoCard.title}</h4>
          <p className="xr-ref__card-body">{savaDemoCard.body}</p>
          <p className="xr-ref__card-boundary">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>{savaDemoCard.boundary}</span>
          </p>
          <a
            className="xr-ref__cta"
            href={savaDemoCard.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {savaDemoCard.cta}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <p className="xr-ref__card-source">{savaDemoCard.source}</p>
        </article>
      </div>
    </div>
  )
}
