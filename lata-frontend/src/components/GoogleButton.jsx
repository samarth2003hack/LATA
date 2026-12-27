import { useEffect, useRef, useState } from 'react'

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const SCRIPT_URL = 'https://accounts.google.com/gsi/client'

// Google's script is loaded only when a page actually shows the button
function loadGoogle() {
  if (window.google?.accounts) return Promise.resolve()

  return new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${SCRIPT_URL}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = SCRIPT_URL
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', resolve)
    script.addEventListener('error', () => {
      script.remove()
      reject(new Error('Could not load Google sign-in'))
    })
  })
}

function GoogleButton({ onToken }) {
  const holder = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!CLIENT_ID) return
    let cancelled = false

    loadGoogle()
      .then(() => {
        if (cancelled) return
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: (response) => onToken(response.credential),
        })
        window.google.accounts.id.renderButton(holder.current, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'signin_with',
        })
      })
      .catch((err) => setError(err.message))

    return () => {
      cancelled = true
    }
  }, [onToken])

  if (!CLIENT_ID) return <p>Google sign-in is not set up yet.</p>

  return (
    <>
      <div className="flex justify-center" ref={holder} />
      {error && <p className="mt-2 text-berry-dark" role="alert">{error}</p>}
    </>
  )
}

export default GoogleButton
