import { NavLink } from 'react-router'
import Icon from './Icon.jsx'

const LINKS = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/designs', label: 'Custom', icon: 'scissors' },
  { to: '/shop', label: 'Shop', icon: 'hanger' },
  { to: '/bag', label: 'Bag', icon: 'bag' },
  { to: '/account', label: 'Account', icon: 'user' },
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
            `flex flex-col items-center gap-1 py-2 text-xs font-medium ${isActive ? 'text-berry' : 'text-muted'}`
          }
        >
          <Icon name={link.icon} className="h-6 w-6" />
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav