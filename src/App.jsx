import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Backdrop from './components/Backdrop'
import Footer from './components/Footer'
import Nav from './components/Nav'
import About from './pages/About'
import BikeDetail from './pages/BikeDetail'
import Bikes from './pages/Bikes'
import Compare from './pages/Compare'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function ScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollOnNavigate />
      <Backdrop />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/bikes/:id" element={<BikeDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
