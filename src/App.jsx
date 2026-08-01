import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Hero from './components/Hero'
import Foundation from './components/Foundation'
import ChiefEnd from './components/ChiefEnd'
import About from './components/About'
import Founder from './components/Founder'
import Activities from './components/Activities'
import WhatThisIs from './components/WhatThisIs'
import Gallery from './components/Gallery'
import Events from './components/Events'
import Join from './components/Join'
import Newsletter from './components/Newsletter'

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hero />} />
          <Route
            path="/foundation"
            element={
              <>
                <Foundation />
                <ChiefEnd />
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/about/founder" element={<Founder />} />
          <Route
            path="/activities"
            element={
              <>
                <WhatThisIs />
                <Activities />
              </>
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gatherings" element={<Events />} />
          <Route
            path="/join"
            element={
              <>
                <Join />
                <Newsletter />
              </>
            }
          />
        </Route>
      </Routes>
    </HashRouter>
  )
}
