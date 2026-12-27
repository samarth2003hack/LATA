import { Link, Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import Designs from './pages/Designs.jsx'
import Shop from './pages/Shop.jsx'
import DesignDetails from './pages/DesignDetails.jsx'

function App() {
  return (
    <>
      <header className="topbar">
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