import { NavLink } from 'react-router'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/designs', label: 'Custom' },
  { to: '/shop', label: 'Shop' },
  { to: '/bag', label: 'Bag' },
  { to: '/account', label: 'Account' },
]

function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-blush bg-white md:hidden">
      {LINKS.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) =>
            `py-4 text-center text-sm font-medium ${isActive ? 'text-berry' : 'text-muted'}`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav