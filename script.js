const devisForm = document.querySelector('form#devis-form');
const submitButton = devisForm.querySelector('.submit');
const statusMessage = devisForm.querySelector('.status');
const crmEndpoint = 'https://lyrical-ghostwhite-cormorant-80.hostingersite.com/api/leads/website';

devisForm.addEventListener('submit', async function(event) {
  event.preventDefault()
  if (submitButton.disabled) return

  const formData = new FormData(devisForm)
  const crmPayload = {
    fullName: formData.get('nom').trim(),
    phone: formData.get('telephone').trim(),
    activity: formData.get('usage'),
    capacity: formData.get('capacite'),
    site_web: formData.get('site_web')
  }

  const email = formData.get('email').trim()
  if (email) crmPayload.email = email

  submitButton.disabled = true
  statusMessage.textContent = 'Envoi de votre demande en cours…'

  try {
    const response = await fetch(crmEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(crmPayload)
    })
    const result = await response.json()

    if (!response.ok || result.success !== true) {
      throw new Error(result.message || `Le serveur a répondu avec le statut ${response.status}.`)
    }

    statusMessage.textContent = result.message || 'Votre demande a bien été envoyée.'
  } catch (error) {
    console.error('Échec de l’envoi de la demande CRM', error)
    statusMessage.textContent = error instanceof Error
      ? `Échec de l’envoi : ${error.message}`
      : 'Une erreur inattendue a empêché l’envoi de votre demande.'
  } finally {
    submitButton.disabled = false
  }
});