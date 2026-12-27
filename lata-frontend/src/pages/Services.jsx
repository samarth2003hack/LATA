import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getJson, rupees } from '../api.js'
import { useBag } from '../bag/useBag.js'
import Icon from '../components/Icon.jsx'

function ServiceCard({ service }) {
  const { addItem } = useBag()
  const [added, setAdded] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const notes = new FormData(form).get('notes').trim()
    if (!notes) return

    addItem({
      // A new key each time, so two different sarees stay separate lines
      key: `service-${service.id}-${Date.now()}`,
      type: 'custom',
      serviceId: service.id,
      title: service.name,
      priceInr: service.basePriceInr,
      notes,
    })
    form.reset()
    setAdded(true)
  }

  return (
    <li className="rounded-2xl border border-blush bg-white p-4">
      <div className="flex justify-between gap-3">
        <h2 className="text-xl font-bold">{service.name}</h2>
        <p className="price whitespace-nowrap">From {rupees(service.basePriceInr)}</p>
      </div>
      {service.description && <p className="muted">{service.description}</p>}
      {service.estimatedDays && <p className="muted">Usually {service.estimatedDays} days</p>}

      <form className="mt-3" onSubmit={handleSubmit}>
        <label className="block text-sm">
          Describe your item and the work you want
          <textarea
            className="mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2"
            name="notes"
            maxLength={500}
            rows={2}
            placeholder="Green silk saree with gold border"
            onChange={() => setAdded(false)}
            required
          />
        </label>
        <button className="button mt-2 inline-flex items-center gap-2" type="submit">
          <Icon name="bag" />
          Add to bag
        </button>
        {added && (
          <p className="mt-2 text-berry-dark" role="status">
            Added. <Link className="underline" to="/bag">View bag</Link>
          </p>
        )}
      </form>
    </li>
  )
}

function Services() {
  const [services, setServices] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getJson('/api/services', controller.signal)
      .then(setServices)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(true)
      })

    return () => controller.abort()
  }, [])

  return (
    <>
      <h1 className="page-title">Services for your own saree</h1>
      <p className="mb-4">
        Bring your saree or fabric to LATA, or ask us to collect it. Prices are starting
        prices; we agree the final amount when we see your item. For blouses, we take
        measurements with you.
      </p>

      {error && <p>We couldn't load the services. Please try again.</p>}
      {!error && !services && <p>Loading services...</p>}
      {services?.length === 0 && <p>No services listed yet.</p>}

      <ul className="space-y-3">
        {services?.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </ul>
    </>
  )
}

export default Services
