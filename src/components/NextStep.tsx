import { SectionShell } from './primitives/SectionShell'
import { nextStepFlow, pilotDimensions, site } from '../content/copy'
import { ArrowRight, ArrowDown, GraduationCap, MonitorSmartphone, ShieldCheck, Workflow } from 'lucide-react'
import './NextStep.css'

const pilotIcons = [GraduationCap, MonitorSmartphone, ShieldCheck, Workflow]

/**
 * P5 — Next-step CTA. Visualizes the 6-step path to a first case,
 * a pilot evaluation framework (4 dimensions), and a light (non-sales)
 * call-to-action. No dead link — the CTA states the concrete next step.
 */
export function NextStep() {
  return (
    <SectionShell id="s08" tone="dark" labelledBy="s08-title">
      <div className="next">
        <p className="next__eyebrow">{site.nextStep.eyebrow}</p>
        <h2 id="s08-title" className="next__title">
          {site.nextStep.headline}
        </h2>
        <p className="next__sub">{site.nextStep.sub}</p>

        <ol className="next__flow">
          {nextStepFlow.map((step, i) => (
            <li key={i} className="next__step">
              <span className="next__num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="next__label">{step.title}</span>
              {i < nextStepFlow.length - 1 ? (
                <>
                  <ArrowRight className="next__arrow-h" aria-hidden="true" size={15} />
                  <ArrowDown className="next__arrow-v" aria-hidden="true" size={15} />
                </>
              ) : null}
            </li>
          ))}
        </ol>

        {/* Pilot evaluation dimensions (P5) */}
        <div className="next__pilot">
          <p className="next__pilot-eyebrow">Đề xuất tiêu chí cho một đợt dùng thử</p>
          <div className="next__pilot-grid">
            {pilotDimensions.map((dim, i) => {
              const Icon = pilotIcons[i]
              return (
                <div key={dim.title} className="next__pilot-card">
                  <span className="next__pilot-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className="next__pilot-title">{dim.title}</h3>
                  <p className="next__pilot-detail">{dim.detail}</p>
                </div>
              )
            })}
          </div>
          <p className="next__pilot-note">
            Đây là đề xuất để cùng Nhà trường thống nhất cách đánh giá một ca mẫu — không phải tiêu
            chí đã được Nhà trường phê duyệt.
          </p>
        </div>

        <div className="next__cta">
          <p className="next__cta-btn">{site.nextStep.cta}</p>
          <p className="next__cta-note">{site.nextStep.note}</p>
          <div className="next__contact">
            <span className="next__contact-label">{site.nextStep.contact.label}</span>
            <a
              className="next__contact-link"
              href={`mailto:${site.nextStep.contact.email}`}
            >
              {site.nextStep.contact.email}
            </a>
            <a
              className="next__contact-link"
              href={`tel:${site.nextStep.contact.phoneRaw}`}
            >
              {site.nextStep.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
