import React from 'react'
import { motion } from 'framer-motion'
import BranchesGrid from '../components/BranchesGrid'
import { asset } from '../utils/assets'
import './About.css'

const STORY_BG = asset('olmgallery/fe16c775-d945-4f35-99a4-0992c990fb32.jpg')

const About = () => {
  const stats = [
    { number: '30+', label: 'Years of Recruitment Experience' },
    { number: '1992', label: 'Established' },
    { number: '7', label: 'International Markets Featured' },
    { number: 'DMW', label: 'Licensed Recruitment Agency' },
  ]

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <motion.div
            className="about-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>About Us</h1>
            <p className="hero-subtitle">
              Over three decades of international recruitment experience
            </p>
          </motion.div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="story-section"
        style={{ '--story-bg-image': `url(${STORY_BG})` }}
      >
        <div className="story-section__bg" aria-hidden="true" />
        <div className="container">
          <div className="story-content">
            <motion.div
              className="story-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>About OLM International</h2>
              <p>
                OLM International Job Placement Corporation is a Philippine overseas recruitment agency established in 1992 and engaged in the recruitment, processing, and deployment of qualified Filipino workers for overseas employment.
              </p>
              <p>
                Duly registered with the Securities and Exchange Commission and licensed by the Department of Migrant Workers, OLM brings more than three decades of recruitment experience to Filipino applicants and international employers.
              </p>
              <div className="license-callout">
                <strong>DMW License No. DMW-803-LB-07202026-R</strong>
                <span>Valid until August 26, 2032</span>
              </div>
              <p>
                OLM supports recruitment across multiple overseas markets and occupational categories. Services include candidate sourcing, initial screening, employer interview coordination, job-specific assessment where required, documentation guidance, processing, pre-departure preparation, and deployment coordination.
              </p>
              <p>
                Our approach emphasizes responsible recruitment, professionalism, regulatory compliance, worker welfare, and long-term relationships with international partners.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="about-verification-section">
        <div className="container">
          <div className="about-verification-card">
            <div>
              <span className="about-verification-label">LICENSED &amp; REGULATED</span>
              <h2>Verify Our Credentials</h2>
              <p>OLM International Job Placement Corp. is listed by the Department of Migrant Workers under License No. <strong>DMW-803-LB-07202026-R</strong>, valid until <strong>August 26, 2032</strong>.</p>
              <p>For Japan, OLM is also included in the Organization for Technical Intern Training (OTIT) official list of Approved Sending Organizations of the Philippines under <strong>OTIT No. PHL000099</strong>.</p>
            </div>
            <div className="corporate-actions">
              <a className="btn btn-primary" href="https://utility.dmw.gov.ph/public/sendingorg/certifiedsendingorganizationposting.aspx" target="_blank" rel="noopener noreferrer">Verify on Official DMW Listing</a>
              <a className="btn btn-secondary" href="https://www.otit.go.jp/upload/docs/260115r_PHL.pdf" target="_blank" rel="noopener noreferrer">Verify on Official OTIT List</a>
            </div>
          </div>
        </div>
      </section>

      <section className="branches-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Branches
          </motion.h2>
          <p className="branches-subtitle">
            Our branch offices in the Philippines
          </p>
          <section className="stats-section"><div className="container"><h2>Recruitment Experience Across Sectors</h2><p>OLM's historical recruitment and placement experience includes engineers, welders, pipe fitters, quality control personnel, nurses, domestic helpers, caregivers, hotel internship placements, factory workers, and shipbuilding/skilled-trade positions. Historical experience does not necessarily represent current vacancies.</p></div></section>
      <BranchesGrid />
        </div>
      </section>
    </div>
  )
}

export default About

