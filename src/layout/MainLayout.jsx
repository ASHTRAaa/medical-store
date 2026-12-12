import Navbar from '../component/navbar/Navbar'
import Footer from '../component/footer/Footer'
import './MainLayout.css'

function MainLayout({ activePage, onNavigate, children }) {
  return (
    <div className="main-layout">
      <Navbar activePage={activePage} onNavigate={onNavigate} />
      <main className="main-layout__content">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default MainLayout
