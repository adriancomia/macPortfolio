import { useState, useEffect } from 'react'
import { tourInfo, places, journals, certificates } from '../../data/tour.js'

function PhotosGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="3" width="13" height="10" rx="1.6" stroke="#2e7cf6" strokeWidth="1.4" />
      <circle cx="5.3" cy="6.6" r="1.2" fill="#2e7cf6" />
      <path d="M2.5 12l3.4-3.6 2.6 2.6 2-1.8 3 2.8z" fill="#2e7cf6" />
    </svg>
  )
}
function JournalGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 1.5h6.5l3 3v10h-9.5z" stroke="#2e7cf6" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M5.5 8h5M5.5 10.5h5" stroke="#2e7cf6" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
function CertGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="2.5" width="13" height="9" rx="1.4" stroke="#2e7cf6" strokeWidth="1.4" />
      <circle cx="8" cy="7" r="2" stroke="#2e7cf6" strokeWidth="1.3" />
      <path d="M6.6 11.6L6 14.5l2-1 2 1-.6-2.9" stroke="#2e7cf6" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

const SECTIONS = [
  { id: 'photos', label: 'Photos', Glyph: PhotosGlyph },
  { id: 'journals', label: 'Journals', Glyph: JournalGlyph },
  { id: 'certificates', label: 'Certificates', Glyph: CertGlyph },
]

export default function TourApp() {
  const [section, setSection] = useState('photos')
  const [lightbox, setLightbox] = useState(null) // { p, i }
  const [openJournal, setOpenJournal] = useState(null)
  const [journalText, setJournalText] = useState(null)

  useEffect(() => {
    if (openJournal === null) return
    let cancelled = false
    setJournalText(null)
    fetch(journals[openJournal].file)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => {
        if (cancelled) return
        // Vite/Vercel can return index.html for missing files, so guard against that
        setJournalText(/^\s*<(!doctype|html)/i.test(t) ? '__missing__' : t)
      })
      .catch(() => { if (!cancelled) setJournalText('__missing__') })
    return () => { cancelled = true }
  }, [openJournal])

  function changeSection(id) {
    setSection(id)
    setLightbox(null)
    setOpenJournal(null)
  }

  function stepPhoto(delta) {
    if (!lightbox) return
    const list = places[lightbox.p].photos
    setLightbox({ p: lightbox.p, i: (lightbox.i + delta + list.length) % list.length })
  }

  const totalPhotos = places.reduce((n, p) => n + p.photos.length, 0)
  const statusText =
    section === 'photos' ? `${totalPhotos} photo(s) in ${places.length} place(s)` :
    section === 'journals' ? `${journals.length} item(s)` :
    `${certificates.length} item(s)`

  const activePhoto = lightbox ? places[lightbox.p].photos[lightbox.i] : null

  return (
    <div className="explorer tour-app">
      <div className="explorer-toolbar">
        <span className="explorer-address-label">Address:</span>
        <span className="explorer-address">
          My Computer ▸ {tourInfo.title} ▸ {SECTIONS.find((s) => s.id === section).label}
        </span>
      </div>

      <div className="explorer-body">
        <div className="explorer-sidebar">
          <div className="sidebar-section-title">{tourInfo.title}</div>
          <ul>
            {SECTIONS.map(({ id, label, Glyph }) => (
              <li key={id} className={section === id ? 'is-selected' : ''} onClick={() => changeSection(id)}>
                <span><Glyph /></span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="tour-main">
          {section === 'photos' && (
            <div className="tour-scroll">
              <p className="tour-subtitle">{tourInfo.subtitle}</p>
              {places.map((place, p) => (
                <section key={place.name} className="tour-place">
                  <div className="tour-place-head">
                    <h3>{place.name}</h3>
                    <span>{place.date}</span>
                  </div>
                  {place.description && <p className="tour-place-desc">{place.description}</p>}
                  {place.photos.length ? (
                    <div className="tour-photo-grid">
                      {place.photos.map((ph, i) => (
                        <button key={ph.src} className="tour-photo" onClick={() => setLightbox({ p, i })}>
                          <img src={ph.src} alt={ph.caption || place.name} loading="lazy" />
                          {ph.caption && <span>{ph.caption}</span>}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="tour-empty">No photos added yet.</p>
                  )}
                </section>
              ))}
            </div>
          )}

          {section === 'journals' && openJournal === null && (
            <div className="tour-scroll">
              <div className="trash-table-header">
                <span className="col-name">Name</span>
                <span className="col-comments">Kind</span>
                <span className="col-date">Date</span>
              </div>
              {journals.map((j, i) => (
                <div key={j.file} className="trash-row tour-journal-row" onClick={() => setOpenJournal(i)}>
                  <span className="col-name trash-row-name"><JournalGlyph /> {j.title}.txt</span>
                  <span className="col-comments trash-row-comment">Plain Text Document</span>
                  <span className="col-date trash-row-date">{j.date}</span>
                </div>
              ))}
            </div>
          )}

          {section === 'journals' && openJournal !== null && (
            <div className="tour-textedit">
              <div className="tour-textedit-bar">
                <button onClick={() => setOpenJournal(null)}>← Back</button>
                <span>{journals[openJournal].title}.txt</span>
              </div>
              <pre className="tour-textedit-body">
                {journalText === null
                  ? 'Loading…'
                  : journalText === '__missing__'
                    ? 'This file could not be found. Check that it exists in public/tour/journals/.'
                    : journalText}
              </pre>
            </div>
          )}

          {section === 'certificates' && (
            <div className="tour-scroll">
              <div className="tour-cert-grid">
                {certificates.map((c) => (
                  <div key={c.title} className="tour-cert">
                    {c.image ? (
                      <img src={c.image} alt={c.title} />
                    ) : (
                      <div className="tour-cert-placeholder">Certificate to be added</div>
                    )}
                    <span>{c.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="explorer-statusbar">{statusText}</div>

      {activePhoto && (
        <div className="tour-lightbox" onClick={() => setLightbox(null)}>
          <button className="tour-lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          {places[lightbox.p].photos.length > 1 && (
            <button className="tour-lightbox-nav tour-lightbox-prev" onClick={(e) => { e.stopPropagation(); stepPhoto(-1) }}>‹</button>
          )}
          <img src={activePhoto.src} alt={activePhoto.caption || ''} onClick={(e) => e.stopPropagation()} />
          {places[lightbox.p].photos.length > 1 && (
            <button className="tour-lightbox-nav tour-lightbox-next" onClick={(e) => { e.stopPropagation(); stepPhoto(1) }}>›</button>
          )}
          {activePhoto.caption && <p className="tour-lightbox-caption">{activePhoto.caption}</p>}
        </div>
      )}
    </div>
  )
}