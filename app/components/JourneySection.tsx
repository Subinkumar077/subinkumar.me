"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

export interface CredentialItem {
  kind: string
  issuer: string
  name: string
  detail: string
  reference: string
  image: string
  link?: string
}

export interface MilestoneItem {
  kind: string
  title: string
  detail: string
  link: string
  label: string
  image?: string
}

interface LightboxState {
  src: string
  title: string
  subtitle: string
}

export default function JourneySection({
  credentials,
  milestones,
}: {
  credentials: CredentialItem[]
  milestones: MilestoneItem[]
}) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [lightbox])

  return (
    <>
      <div className="credential-grid">
        {credentials.map((credential) => (
          <article className="credential-card" key={credential.name}>
            <button
              type="button"
              className="credential-media"
              onClick={() =>
                setLightbox({
                  src: credential.image,
                  title: credential.name,
                  subtitle: `${credential.issuer} · ${credential.reference}`,
                })
              }
              aria-label={`View ${credential.name} certificate`}
            >
              <Image
                src={credential.image}
                alt={`${credential.name} certificate from ${credential.issuer}`}
                width={800}
                height={600}
                className="credential-img"
              />
              <span className="media-zoom-badge">Click to enlarge ↗</span>
            </button>

            <div className="credential-info">
              <div className="credential-meta-row">
                <p className="eyebrow">{credential.kind}</p>
                <span className="credential-issuer-tag">{credential.issuer}</span>
              </div>
              <h3>{credential.name}</h3>
              <p>{credential.detail}</p>
              <div className="credential-foot">
                <span>{credential.reference}</span>
                <div className="credential-actions">
                  <button
                    type="button"
                    className="credential-view-btn"
                    onClick={() =>
                      setLightbox({
                        src: credential.image,
                        title: credential.name,
                        subtitle: `${credential.issuer} · ${credential.reference}`,
                      })
                    }
                  >
                    View certificate
                  </button>
                  {credential.link && (
                    <a href={credential.link} target="_blank" rel="noreferrer">
                      Post <span aria-hidden="true" className="arrow">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="milestone-list">
        {milestones.map((milestone, index) => (
          <article className="milestone" key={milestone.title}>
            <span className="milestone-index">0{index + 1}</span>
            <div className="milestone-copy">
              <p className="eyebrow">{milestone.kind}</p>
              <h3>{milestone.title}</h3>
              <p>{milestone.detail}</p>
            </div>
            <div className="milestone-actions">
              {milestone.image && (
                <button
                  type="button"
                  className="milestone-thumb"
                  onClick={() =>
                    setLightbox({
                      src: milestone.image!,
                      title: milestone.title,
                      subtitle: milestone.kind,
                    })
                  }
                  aria-label={`View ${milestone.title} photo`}
                >
                  <Image
                    src={milestone.image}
                    alt={`${milestone.title} team photo`}
                    width={160}
                    height={108}
                    className="milestone-thumb-img"
                  />
                </button>
              )}
              <a href={milestone.link} target="_blank" rel="noreferrer">
                {milestone.label} <span aria-hidden="true" className="arrow">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <div>
                <p className="lightbox-title">{lightbox.title}</p>
                <p className="lightbox-subtitle">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
              >
                ✕
              </button>
            </div>
            <div className="lightbox-body">
              <Image
                src={lightbox.src}
                alt={lightbox.title}
                width={1400}
                height={1000}
                className="lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
