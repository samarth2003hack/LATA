export const FIELDS = [
  { name: 'bustIn', label: 'Bust' },
  { name: 'waistIn', label: 'Waist' },
  { name: 'hipIn', label: 'Hip' },
  { name: 'shoulderIn', label: 'Shoulder' },
  { name: 'sleeveLengthIn', label: 'Sleeve length' },
  { name: 'armRoundIn', label: 'Arm round' },
  { name: 'blouseLengthIn', label: 'Blouse length' },
  { name: 'frontNeckDepthIn', label: 'Front neck depth' },
  { name: 'backNeckDepthIn', label: 'Back neck depth' },
]

// Returns null when every box is empty
export function readMeasurements(form) {
  const values = {}
  for (const { name } of FIELDS) {
    if (form.get(name)) values[name] = Number(form.get(name))
  }
  if (Object.keys(values).length === 0) return null

  const profileName = form.get('profileName').trim() || 'My measurements'
  return { profileName, ...values }
}