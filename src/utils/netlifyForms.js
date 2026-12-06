function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key] ?? '')}`)
    .join('&');
}

export async function submitNetlifyForm(formName, fields) {
  const payload = {
    'form-name': formName,
    ...fields,
  };

  const isLocalPreview =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeFormData(payload),
  });

  if (!response.ok && !isLocalPreview) {
    throw new Error('Submission could not be completed. Please email cs@lumora-vibe.com directly.');
  }

  return { ok: true, isLocalPreview };
}
