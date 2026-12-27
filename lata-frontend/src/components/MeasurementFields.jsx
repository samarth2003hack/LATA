import { FIELDS } from '../measurements.js'

const INPUT = 'mt-1 w-full rounded-lg border border-blush bg-white px-3 py-2'

function MeasurementFields() {
  return (
    <details className="my-4 rounded-2xl border border-blush bg-white p-4">
      <summary className="cursor-pointer font-medium">
        Add measurements in inches (optional)
      </summary>

      <label className="mt-3 block text-sm">
        Who are these for?
        <input className={INPUT} name="profileName" maxLength={50} placeholder="My measurements" />
      </label>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {FIELDS.map((field) => (
          <label className="text-sm" key={field.name}>
            {field.label}
            <input className={INPUT} name={field.name} type="number" min="0.25" max="999" step="0.25" />
          </label>
        ))}
      </div>
    </details>
  )
}

export default MeasurementFields