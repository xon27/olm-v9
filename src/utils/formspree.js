export async function parseFormspreeResponse(response) {
  const text = await response.text()
  try {
    return JSON.parse(text)
  } catch {
    return { error: text || `Request failed (${response.status})` }
  }
}

export function getFormspreeErrorMessage(status, data) {
  if (status === 429) {
    return 'Too many submissions right now. Please wait a minute and try again, or email us directly.'
  }

  const message = data?.error || data?.message || ''
  if (/file|upload|attachment|storage/i.test(message)) {
    return 'Resume upload is not enabled on the form service yet. Please email your resume directly to the office listed below.'
  }

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors.map((entry) => entry.message).join(' ')
  }

  return message || `Submission failed (${status}). Please try again or email us directly.`
}
