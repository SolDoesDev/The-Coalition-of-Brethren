import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import BackToTop from './BackToTop'

export default function Layout() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Nav />
      <Outlet />
      <Footer />
      <BackToTop />
    </div>
  )
}
