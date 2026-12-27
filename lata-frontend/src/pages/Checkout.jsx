import { useState } from 'react'
import { Link } from 'react-router'
import { postJson, rupees } from '../api.js'
import { useAuth } from '../auth/useAuth.js'
import { useBag } from '../bag/useBag.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'

function Checkout() {
  const { items, clearBag } = useBag()
  const { token, signOut } = useAuth()
  const [delivery, setDelivery] = useState('pickup')
  const [handover, setHandover] = useState('drop')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)
  const total = items.reduce((sum, i) => sum + i.priceInr * i.quantity, 0)
  // Services are work on the customer's own item, so we need to know how it reaches us
  const hasService = items.some((i) => i.serviceId)
  const collect = hasService && handover === 'collect'

  async function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (name) => form.get(name)?.trim() || undefined

    setSending(true)
    setError('')
    try {
      const placed = await postJson(token ? '/api/me/orders' : '/api/orders', {
        customer: {
          fullName: text('fullName'),
          phone: `+91${text('phone')}`,
          email: text('email'),
        },
        channel: 'website',
        deliveryMethod: delivery,
        shipAddressLine: text('address'),
        shipCity: text('city'),
        shipPincode: text('pincode'),
        notes: [
          hasService && (collect
            ? 'SAREE: collect from customer address.'
            : 'SAREE: customer will drop it at the shop.'),
          text('notes'),
        ].filter(Boolean).join(' ') || undefined,
        items: items.map(({ type, designCode, serviceId, sku, quantity, notes, measurements }) => ({
          type, designCode, serviceId, sku, quantity, notes, measurements,
        })),
      }, token)
      setOrder({ ...placed, hasService })
      clearBag()
    } catch (err) {
      if (err.status === 401) {
        signOut()
        setError('Your sign-in expired. Sign in again, or place the order as a guest.')
      } else {
        // fetch throws a TypeError when the server cannot be reached
        setError(err instanceof TypeError ? 'No connection. Please try again.' : err.message)
      }
    } finally {
      setSending(false)
    }
  }

  if (order) {
    return (
      <section className="hero">
        <h1>Thank you!</h1>
        <p>
          Your order number is #{order.orderId}.{' '}
          {order.hasService
            ? `The starting total is ${rupees(order.totalInr)}, paid in cash. We confirm the final amount when we see your item.`
            : `Pay ${rupees(order.totalInr)} in cash.`}
        </p>
        <Link className="button" to={token ? '/account' : '/'}>
          {token ? 'Track in My Orders' : 'Back to home'}
        </Link>
      </section>
    )
  }

  if (items.length === 0) {
    return <p>Your bag is empty. <Link className="underline" to="/designs">Browse designs</Link></p>
  }

  return (
    <form className="mx-auto max-w-md space-y-3" onSubmit={handleSubmit}>
      <h1 className="page-title">Checkout</h1>
      <p className="muted">
        {token
          ? 'You are signed in, so you can track this order in My Orders.'
          : <><Link className="text-berry-dark underline" to="/account">Sign in</Link> to track this order, or continue as a guest.</>}
      </p>

      <label className="block text-sm">
        Full name
        <input className={INPUT} name="fullName" autoComplete="name" maxLength={100} required />
      </label>

      <label className="block text-sm">
        Mobile number (10 digits)
        <input className={INPUT} name="phone" type="tel" autoComplete="tel-national" pattern="[0-9]{10}" required />
      </label>

      <label className="block text-sm">
        Email (optional)
        <input className={INPUT} name="email" type="email" autoComplete="email" />
      </label>

      {hasService && (
        <label className="block text-sm">
          How will your saree reach us?
          <select className={INPUT} value={handover} onChange={(e) => setHandover(e.target.value)}>
            <option value="drop">I will drop it at LATA</option>
            <option value="collect">Please collect it (we confirm any charge by phone)</option>
          </select>
        </label>
      )}

      <label className="block text-sm">
        How will you get it?
        <select className={INPUT} value={delivery} onChange={(e) => setDelivery(e.target.value)}>
          <option value="pickup">Pick up from LATA</option>
          <option value="local_delivery">Local delivery</option>
        </select>
      </label>

      {(delivery !== 'pickup' || collect) && (
        <>
          <label className="block text-sm">
            Address
            <input className={INPUT} name="address" autoComplete="street-address" required />
          </label>
          <label className="block text-sm">
            City
            <input className={INPUT} name="city" autoComplete="address-level2" />
          </label>
          <label className="block text-sm">
            PIN code
            <input className={INPUT} name="pincode" autoComplete="postal-code" pattern="[0-9]{6}" />
          </label>
        </>
      )}

      <label className="block text-sm">
        Order notes (optional)
        <textarea className={INPUT} name="notes" maxLength={hasService ? 450 : 500} rows={3} />
      </label>

      <p className="flex justify-between text-lg font-semibold">
        <span>{hasService ? 'Starting total' : 'Total'} (Cash on Delivery)</span>
        <span>{rupees(total)}</span>
      </p>

      {error && <p className="text-berry-dark" role="alert">{error}</p>}

      <button className="button w-full" type="submit" disabled={sending}>
        {sending ? 'Placing order...' : 'Place order'}
      </button>
    </form>
  )
}

export default Checkout