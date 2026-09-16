import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import {
  buildApplyFormData,
  getApplyEndpoint,
  getApplyErrorMessage,
  parseApplyResponse,
} from '../utils/applySubmit'
import './Apply.css'

const ALLOWED_RESUME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]
const MAX_RESUME_SIZE = 5 * 1024 * 1024

const Apply = () => {
  const location = useLocation()
  const jobTitle = location.state?.jobTitle || 'Position'
  const company = location.state?.company || ''
  const locationName = location.state?.location || ''
  const handlingBranch = location.state?.branch || 'Main Office — Malate'
  const applicationRecipient = handlingBranch.toLowerCase().includes('pasay') ? 'olm.biodata@gmail.com' : 'olmintl.records@gmail.com'

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    resume: null,
    message: '',
    consent: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
  }

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] })
  }

  const validateResume = () => {
    if (!formData.resume) {
      throw new Error('Please attach your resume before submitting.')
    }

    if (formData.resume.size > MAX_RESUME_SIZE) {
      throw new Error('File size must be less than 5MB. Please compress your resume.')
    }

    const extension = formData.resume.name.split('.').pop()?.toLowerCase()
    const allowedExtensions = ['pdf', 'doc', 'docx']
    const typeAllowed = ALLOWED_RESUME_TYPES.includes(formData.resume.type) || allowedExtensions.includes(extension)

    if (!typeAllowed) {
      throw new Error('Please upload a PDF, DOC, or DOCX file.')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      validateResume()

      const payload = buildApplyFormData(formData, {
        jobTitle,
        company,
        locationName,
        handlingBranch,
        applicationRecipient,
      })

      const response = await fetch(getApplyEndpoint(), {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      })

      const data = await parseApplyResponse(response)

      if (!response.ok || !data.success) {
        throw new Error(getApplyErrorMessage(response.status, data))
      }

      setIsSubmitting(false)
      setSubmitStatus('success')
      setSuccessMessage(data.message || 'Thank you! Your application and resume were submitted successfully.')
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        resume: null,
        message: '',
        consent: false,
      })

      const resumeInput = document.getElementById('resume')
      if (resumeInput) resumeInput.value = ''

      setTimeout(() => {
        setSubmitStatus(null)
        setSuccessMessage('')
      }, 8000)
    } catch (error) {
      console.error('Error submitting application:', error)
      setIsSubmitting(false)
      setSubmitStatus('error')

      const userMessage = error.message
        ? error.message.startsWith('Error:') ? error.message : `Error: ${error.message}`
        : `Sorry, there was an error submitting your application. Please email your resume directly to ${applicationRecipient}.`

      setErrorMessage(userMessage)

      setTimeout(() => {
        setSubmitStatus(null)
        setErrorMessage('')
      }, 10000)
    }
  }

  return (
    <div className="apply-page">
      <section className="apply-hero">
        <div className="container">
          <motion.div
            className="apply-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1>Job Application</h1>
            <p>Apply for {jobTitle}{company ? ` at ${company}` : ''}{locationName ? ` in ${locationName}` : ''}</p>
          </motion.div>
        </div>
      </section>

      <section className="apply-content">
        <div className="container">
          <div className="apply-wrapper">
            <motion.div
              className="apply-form-wrapper"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form className="apply-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="09XX XXX XXXX"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="resume">Resume/CV *</label>
                  <div className="file-input-wrapper">
                    <input
                      type="file"
                      id="resume"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      required
                      className="file-input"
                    />
                    <label htmlFor="resume" className="file-label">
                      {formData.resume ? formData.resume.name : 'Choose file (PDF, DOC, DOCX)'}
                    </label>
                  </div>
                  <small>Maximum file size: 5MB</small>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell us about yourself or any questions you have..."
                  ></textarea>
                </div>

                <div className="consent-group">
                  <label className="consent-label" htmlFor="consent">
                    <input type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} required />
                    <span>I consent to the collection and processing of the personal information I provide for recruitment, application processing, and/or responding to my inquiry, in accordance with OLM International Job Placement Corporation's <a href="#/privacy" target="_blank" rel="noopener noreferrer">Privacy Notice</a>. *</span>
                  </label>
                </div>

                <div className="apply-honeypot" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                {submitStatus === 'success' && (
                  <motion.div
                    className="success-message"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✓ {successMessage || 'Thank you! Your application has been submitted successfully.'}
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    className="error-message"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✗ {errorMessage || 'Sorry, there was an error submitting your application. Please try again.'}
                  </motion.div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Apply
