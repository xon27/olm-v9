const DEFAULT_APPLY_ENDPOINT = '/api/apply.php'

export function getApplyEndpoint() {
  return import.meta.env.VITE_APPLY_ENDPOINT || DEFAULT_APPLY_ENDPOINT
}

export function buildApplyFormData(formData, jobMeta) {
  const payload = new FormData()

  payload.append('firstName', formData.firstName)
  payload.append('lastName', formData.lastName)
  payload.append('email', formData.email)
  payload.append('phone', formData.phone)
  payload.append('jobTitle', jobMeta.jobTitle)
  payload.append('company', jobMeta.company || 'N/A')
  payload.append('location', jobMeta.locationName || 'N/A')
  payload.append('handlingOffice', jobMeta.handlingBranch)
  payload.append('applicationRecipient', jobMeta.applicationRecipient)
  payload.append('message', formData.message || 'No message provided')
  payload.append('privacyConsent', formData.consent ? 'Yes' : 'No')
  payload.append('website', '')

  if (formData.resume) {
    payload.append('resume', formData.resume, formData.resume.name)
  }

  return payload
}

export async function parseApplyResponse(response) {
  const text = await response.text()

  try {
    return JSON.parse(text)
  } catch {
    return {
      success: false,
      error: text || `Request failed (${response.status})`,
    }
  }
}

export function getApplyErrorMessage(status, data) {
  if (status === 429) {
    return 'Too many submissions right now. Please wait a minute and try again.'
  }

  return data?.error || data?.message || `Submission failed (${status}). Please try again or email us directly.`
}
