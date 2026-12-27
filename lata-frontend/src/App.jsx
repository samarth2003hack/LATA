import { Link, Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import Designs from './pages/Designs.jsx'
import Shop from './pages/Shop.jsx'
import DesignDetails from './pages/DesignDetails.jsx'
import { useBag } from './bag/useBag.js'

function App() {
    const { count } = useBag()
  return (
    <>
      <header className="topbar">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-berry px-3 py-1 text-sm font-medium text-white">
          Bag · {count}
        </span>
        <Link className="wordmark" to="/">LATA</Link>
      </header>

      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/designs/:code" element={<DesignDetails />} />
          <Route path="/shop" element={<Shop />} />
        </Routes>
      </main>
    </>
  )
}

export default App