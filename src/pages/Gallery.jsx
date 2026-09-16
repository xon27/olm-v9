import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { galleryCategories, galleryPhotos } from '../data/olmGallery'
import './Gallery.css'

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const visiblePhotos = useMemo(() => (
    activeCategory === 'all'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.categoryId === activeCategory)
  ), [activeCategory])

  const selectedImage = selectedIndex !== null ? visiblePhotos[selectedIndex] : null
  const closeImageModal = useCallback(() => setSelectedIndex(null), [])
  const previous = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((current) => current === null ? null : (current === 0 ? visiblePhotos.length - 1 : current - 1))
  }, [visiblePhotos.length])
  const next = useCallback((e) => {
    e?.stopPropagation()
    setSelectedIndex((current) => current === null ? null : (current === visiblePhotos.length - 1 ? 0 : current + 1))
  }, [visiblePhotos.length])

  useEffect(() => {
    if (selectedIndex === null) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') closeImageModal()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [selectedIndex, closeImageModal, previous, next])

  const chooseCategory = (id) => { setActiveCategory(id); setSelectedIndex(null) }

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="container">
          <motion.div className="gallery-hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="gallery-kicker">OLM IN ACTION</span>
            <h1>Gallery</h1>
            <p>Recruitment activities, employer engagements, worker preparation and company events—organized by activity.</p>
          </motion.div>
        </div>
      </section>

      <section className="gallery-content">
        <div className="container">
          <div className="gallery-category-cards">
            {galleryCategories.map((category) => (
              <button key={category.id} type="button" className={`gallery-category-card ${activeCategory === category.id ? 'active' : ''}`} onClick={() => chooseCategory(category.id)}>
                <span>{category.title}</span>
                <small>{category.photos.length ? `${category.photos.length} photo${category.photos.length === 1 ? '' : 's'}` : 'Photos will be added as available'}</small>
              </button>
            ))}
          </div>

          <div className="gallery-filter-row">
            <button type="button" className={activeCategory === 'all' ? 'active' : ''} onClick={() => chooseCategory('all')}>All</button>
            {galleryCategories.map((category) => (
              <button key={category.id} type="button" className={activeCategory === category.id ? 'active' : ''} onClick={() => chooseCategory(category.id)}>{category.title}</button>
            ))}
          </div>

          {visiblePhotos.length > 0 ? (
            <div className="event-photos-grid gallery-all-photos">
              {visiblePhotos.map((photo, index) => (
                <motion.figure key={photo.id} className="photo-item gallery-photo-card" initial={{ opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} onClick={() => setSelectedIndex(index)}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <figcaption><strong>{photo.caption}</strong>{(photo.country || photo.date) && <span>{[photo.country, photo.date].filter(Boolean).join(' • ')}</span>}</figcaption>
                </motion.figure>
              ))}
            </div>
          ) : (
            <div className="gallery-empty-state">
              <div className="gallery-empty-icon" aria-hidden="true">▧</div>
              <h2>{activeCategory === 'all' ? 'Gallery photos are being updated' : 'Photos coming soon'}</h2>
              <p>OLM will publish selected photos here as new recruitment activities and events become available.</p>
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <motion.div className="image-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={closeImageModal}>
          <button type="button" className="lightbox-close" onClick={closeImageModal} aria-label="Close image">×</button>
          {visiblePhotos.length > 1 && <button type="button" className="lightbox-nav lightbox-nav-prev" onClick={previous} aria-label="Previous image">‹</button>}
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="lightbox-caption"><strong>{selectedImage.caption}</strong><span>{selectedImage.categoryTitle}{selectedImage.country ? ` • ${selectedImage.country}` : ''}{selectedImage.date ? ` • ${selectedImage.date}` : ''}</span></div>
          </div>
          {visiblePhotos.length > 1 && <button type="button" className="lightbox-nav lightbox-nav-next" onClick={next} aria-label="Next image">›</button>}
        </motion.div>
      )}
    </div>
  )
}

export default Gallery
