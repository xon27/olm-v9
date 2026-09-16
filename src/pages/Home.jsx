import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import LocationIcon from '../components/LocationIcon'
import { asset } from '../utils/assets'
import './Home.css'

const HERO_SLIDES = [
  { src: asset('hero/hero1.png'), alt: 'OLM international placements' },
  { src: asset('hero/hero2.png'), alt: 'Skilled operators' },
  { src: asset('hero/hero3.png'), alt: 'Welding and trades' },
  { src: asset('hero/hero4.png'), alt: 'Factory and industry' },
  { src: asset('hero/hero5.png'), alt: 'Domestic and household workers' },
]

const HERO_FADE = {
  opacity: { duration: 0.9, ease: [0.45, 0, 0.55, 1] },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

const team = [
  { name: '30+ Years of Recruitment Excellence', description: 'Trusted since 1992, connecting Filipino workers with overseas employers through decades of industry experience.' },
  { name: 'DMW-Licensed and Trusted Agency', description: 'Fully licensed and compliant with Philippine government regulations for safe and legitimate overseas employment.' },
  { name: 'End-to-End Recruitment Support', description: 'From candidate sourcing and screening to employer interviews, documentation, processing, and deployment coordination.' },
  { name: 'International Recruitment Experience', description: 'Supporting Filipino workers and overseas employers across established recruitment markets and occupational categories.' },
]

const destinations = [
  { name: 'Hong Kong', region: 'Asia', focus: 'Domestic Helper', image: asset('Hongkong.jpg') },
  { name: 'Cyprus', region: 'Europe', focus: 'Domestic Workers / Selected Skilled (Pasay)', image: asset('Cyprus.jpg') },
  { name: 'Malaysia', region: 'Asia', focus: 'Domestic Helper', image: asset('Malaysia.jpg') },
  { name: 'Japan', region: 'Asia', focus: 'Shipbuilding & Skilled Trades', image: asset('Japan.jpg') },
  { name: 'Taiwan', region: 'Asia', focus: 'Caretaker & Factory', image: asset('Taiwan.jpg') },
  { name: 'Greece', region: 'Europe', focus: 'Domestic Helper', image: asset('Greece.png') },
  { name: 'Brazil', region: 'South America', focus: 'Domestic & Skilled', image: asset('Brazil.png') },
]

const purposeItems = [
  {
    id: '01',
    title: 'Our Mission',
    description:
      'To connect qualified Filipino workers with legitimate overseas employment opportunities while providing dependable recruitment services to international employers.',
  },
  {
    id: '02',
    title: 'Our Vision',
    description:
      'To be a trusted Philippine recruitment partner recognized for responsible recruitment, professional service, and quality workforce placement.',
  },
  {
    id: '03',
    title: 'Our Values',
    description:
      'Professionalism, integrity, responsibility, service, respect, and worker welfare guide every placement and partnership.',
  },
]


const Home = React.memo(() => {
  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-carousel" aria-hidden="true">
            <AnimatePresence initial={false}>
              <motion.img
                key={HERO_SLIDES[heroIndex].src}
                className="hero-carousel__img"
                src={HERO_SLIDES[heroIndex].src}
                alt={HERO_SLIDES[heroIndex].alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={HERO_FADE}
              />
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 className="hero-title" variants={itemVariants}>
            Connecting Filipino Talent
            <span className="gradient-text"> with Global Employers</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={itemVariants}>
            OLM International Job Placement Corporation is a DMW-licensed Philippine recruitment agency with over 30 years of experience in overseas recruitment and deployment.
          </motion.p>
          <motion.div className="hero-buttons" variants={itemVariants}>
            <Link to="/employers" className="btn btn-primary">
              For Employers
            </Link>
            <Link to="/services" className="btn btn-secondary">
              For Job Seekers
            </Link>
          </motion.div>
        </motion.div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="arrow">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </section>

      {/* DMW Trust & Verification */}
      <section className="verification-section" aria-labelledby="verification-title">
        <div className="container">
          <div className="verification-card">
            <div className="verification-heading">
              <span className="verification-kicker">LICENSED &amp; VERIFIABLE</span>
              <h2 id="verification-title">Verify OLM through the Department of Migrant Workers</h2>
              <p>Before applying or entering a recruitment partnership, confirm our agency credentials using official Philippine government resources.</p>
            </div>
            <div className="verification-license">
              <strong>OLM International Job Placement Corp.</strong>
              <span>DMW License No. DMW-803-LB-07202026-R</span>
              <span>Valid until August 26, 2032</span>
              <span className="verification-status">DMW listing status: Cleared</span>
            </div>
            <div className="verification-license">
              <strong>Japan Approved Sending Organization</strong>
              <span>Organization for Technical Intern Training (OTIT)</span>
              <span>OTIT Sending Organization No. PHL000099</span>
              <a href="https://www.otit.go.jp/upload/docs/260115r_PHL.pdf" target="_blank" rel="noopener noreferrer">Verify OLM on the Official OTIT List →</a>
            </div>
            <div className="verification-audiences">
              <article>
                <h3>For Job Seekers</h3>
                <p>Protect yourself from illegal recruitment. Verify OLM's agency status and check approved job orders through official DMW resources.</p>
              </article>
              <article>
                <h3>For International Employers</h3>
                <p>Confirm OLM's Philippine recruitment credentials before beginning a manpower or recruitment partnership.</p>
              </article>
            </div>
            <div className="verification-actions">
              <a className="btn btn-primary" href="https://utility.dmw.gov.ph/public/sendingorg/certifiedsendingorganizationposting.aspx" target="_blank" rel="noopener noreferrer">Verify OLM with DMW</a>
              <a className="btn btn-secondary verification-secondary" href="https://dmw.gov.ph/inquiry/approved-job-orders" target="_blank" rel="noopener noreferrer">Check Approved Job Orders</a>
            </div>
            <div className="verification-safety">
              <strong>Apply Safely.</strong> Verify job opportunities and communicate only through OLM's official contact channels. Job-order availability can change, so applicants should confirm current openings directly with OLM.
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="team-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            Why Choose OLM International?
          </motion.h2>
          <div className="team-grid">
            {team.map((item, index) => (
              <motion.div
                key={index}
                className="team-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {item.name.startsWith('DMW-Licensed') ? (
                  <h3><a className="dmw-feature-link" href="https://utility.dmw.gov.ph/public/sendingorg/certifiedsendingorganizationposting.aspx" target="_blank" rel="noopener noreferrer">{item.name} — Verify Us ↗</a></h3>
                ) : (
                  <h3>{item.name}</h3>
                )}
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="employer-home-section">
        <div className="container employer-home-grid">
          <div>
            <span className="eyebrow">FOR INTERNATIONAL EMPLOYERS</span>
            <h2>Looking for qualified Filipino manpower?</h2>
            <p>OLM supports overseas employers and recruitment partners with candidate sourcing, screening, interview coordination, documentation, processing, and deployment preparation.</p>
          </div>
          <div className="employer-home-actions">
            <Link to="/employers" className="btn btn-primary">Partner With OLM</Link>
            <Link to="/contact" className="text-link">Submit Manpower Requirements →</Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="destinations-section">
        <div className="destinations-atmosphere" aria-hidden="true" />
        <div className="container">
          <motion.div
            className="destinations-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="destinations-title">Our Global Recruitment Experience</h2>
            <p className="destinations-subtitle">
              Connecting qualified Filipino workers with employers across established international markets.
            </p>
          </motion.div>

          <div className="destinations-grid">
            {destinations.map((destination, index) => (
              <motion.div
                key={destination.name}
                className={`destination-panel ${index === 0 ? 'destination-panel--featured' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
              >
                <Link to="/services" className="destination-panel__link" aria-label={`View jobs in ${destination.name}`}>
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="destination-panel__image"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="destination-panel__veil" />
                  <div className="destination-panel__content">
                    <span className="destination-panel__region">{destination.region}</span>
                    <h3 className="destination-panel__name">{destination.name}</h3>
                    <span className="destination-panel__focus">{destination.focus}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="destinations-cta"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Link to="/services" className="destinations-cta__link">
              View Current Job Opportunities
              <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="purpose-section">
        <div className="container">
          <motion.div
            className="purpose-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="purpose-title">Mission, Vision & Values</h2>
            <p className="purpose-subtitle">
              The principles that guide every placement and partnership.
            </p>
          </motion.div>

          <div className="purpose-grid">
            {purposeItems.map((item, index) => (
              <motion.article
                key={item.id}
                className="purpose-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.24) }}
              >
                <span className="purpose-item__index" aria-hidden="true">{item.id}</span>
                <h3 className="purpose-item__title">{item.title}</h3>
                <p className="purpose-item__text">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <motion.div
            className="map-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2>Find Us</h2>
            <p>Visit our office or get directions</p>
          </motion.div>
          <motion.div
            className="map-wrapper"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.4521467894833!2d120.98558887585374!3d14.573292885909792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c980ad782d89%3A0x8ba71635705e26a7!2sOLM%20INTERNATIONAL%20JOB%20PLACEMENT%20CORP!5e0!3m2!1sen!2sph!4v1764532716865!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="OLM International Job Placement Corp Location"
              ></iframe>
            </div>
            <div className="map-info">
              <div className="map-info-card">
                <h3>
                  <LocationIcon className="location-icon" />
                  Office Address
                </h3>
                <p>
                  G/F Vermont Tower J. Nakpil St., cor. Vasquez St.<br />
                  Brgy. 696 Malate, Manila
                </p>
              </div>
              <div className="map-info-card">
                <h3>🕒 Business Hours</h3>
                <p>
                  Monday to Friday: 9:00am - 5:00pm<br />
                  Saturday and Sunday: Closed
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Start Your Journey?</h2>
            <p>Submit your details and let us help you find the perfect opportunity</p>
            <Link to="/contact" className="btn btn-primary btn-large">
              Apply Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
})

Home.displayName = 'Home'

export default Home
