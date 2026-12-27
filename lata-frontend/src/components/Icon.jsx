// Small line icons drawn as SVG, so no icon library is needed.
// Each one takes the colour of the text around it.
const PATHS = {
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M10 21v-6h4v6'],
  scissors: [
    'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    'M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    'M20 4 8.1 15.9',
    'M14.5 14.5 20 20',
    'M8.1 8.1 12 12',
  ],
  hanger: [
    'M12 9V8c2 0 2.5-4-.5-4a2 2 0 0 0-2 2',
    'm12 9-9 6.5c-1 .8-.5 2.5.9 2.5h16.2c1.4 0 1.9-1.7.9-2.5Z',
  ],
  bag: ['M5 8h14l-1 13H6Z', 'M9 8V6a3 3 0 0 1 6 0v2'],
  user: ['M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', 'M4 21c0-4 4-6 8-6s8 2 8 6'],
  heart: ['M12 20c-7-4.5-9-8-9-11.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5c0 3.5-2 7-9 11.5Z'],
  cash: ['M3 6h18v12H3Z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'],
  chat: ['M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5a8.5 8.5 0 1 1 16-4Z'],
  trash: ['M4 7h16', 'M9 7V4h6v3', 'm6 7 1 14h10l1-14'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  arrow: ['M5 12h14', 'm13 6 6 6-6 6'],
}

function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export default Icon
