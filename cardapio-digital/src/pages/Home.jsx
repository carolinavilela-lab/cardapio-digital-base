import { useState, useRef, useEffect } from 'react'
import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import { sections, cashbackSlides } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { Header } from '../components/home/Header'
import { CashbackBanner } from '../components/home/CashbackBanner'
import { StickyHeader } from '../components/home/StickyHeader'
import { SectionTitle } from '../components/home/SectionTitle'
import { ProductRow } from '../components/home/ProductRow'
import { BottomNav } from '../components/home/BottomNav'
import { CartFloatingBar } from '../components/home/CartFloatingBar'
// Destaques em vídeo: versão ainda em teste, desativada por enquanto.
// Para reativar, descomente o import abaixo e o <DestaquesCarousel /> no JSX.
// import { DestaquesCarousel } from '../components/home/DestaquesCarousel'
import { DestaquesGrid } from '../components/home/DestaquesGrid'
import { ReorderCarousel } from '../components/home/ReorderCarousel'
import { useTheme } from '../hooks/useTheme'

export function Home() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(sections[0].id)
  const [showStoreBar, setShowStoreBar] = useState(false)
  const [headerBg, setHeaderBg] = useState(cashbackSlides[0].bg)
  const sectionRefs = useRef({})
  const headerRef = useRef(null)
  const lockScrollSpy = useRef(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    trackEvent(EVENTS.INITSCREEN_OPEN)
  }, [])

  const handleSelectTab = (id) => {
    setActiveTab(id)
    const section = sections.find((s) => s.id === id)
    trackEvent(EVENTS.CATEGORY_CLICKED, { category_id: id, category_name: section?.title })
    const el = sectionRefs.current[id]
    if (el) {
      lockScrollSpy.current = true
      const top = el.getBoundingClientRect().top + window.scrollY - 56
      window.scrollTo({ top, behavior: 'smooth' })
      setTimeout(() => { lockScrollSpy.current = false }, 700)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (lockScrollSpy.current) return
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTab(entry.target.dataset.secId)
        })
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Mostra o header compacto da loja quando o header principal sai da tela
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowStoreBar(!entry.isIntersecting),
      { rootMargin: '-48px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`${isDark ? 'dark' : ''} max-w-[440px] mx-auto bg-white dark:bg-dark-bg min-h-screen relative`}>
      <div ref={headerRef}>
        <Header bg={headerBg} isDark={isDark} onToggleTheme={toggleTheme} />
      </div>
      <CashbackBanner onSlideChange={setHeaderBg} />
      <StickyHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        showStore={showStoreBar}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
      <ReorderCarousel />
      {/* <DestaquesCarousel /> */}
      <DestaquesGrid />

      <main className="pb-20 bg-neutral-100 dark:bg-dark-bg">
        {sections.map((section) => (
          <section
            key={section.id}
            data-sec-id={section.id}
            ref={(el) => { sectionRefs.current[section.id] = el }}
          >
            <SectionTitle tag={section.tag}>{section.title}</SectionTitle>
            <div className="bg-white dark:bg-dark-surface rounded-[24px] overflow-hidden">
              <div className="h-6" />
              {section.products.map((product, i) => (
                <Fragment key={product.id}>
                  {i > 0 && (
                    <div className="px-4 py-4">
                      <div className="h-px bg-neutral-100 dark:bg-dark-line" />
                    </div>
                  )}
                  <ProductRow product={product} onClick={() => navigate(`/produto/${product.id}`)} />
                </Fragment>
              ))}
              <div className="h-6" />
            </div>
          </section>
        ))}

        <div className="py-4 text-center">
          <p className="font-brand text-[12px] text-neutral-700 dark:text-dark-muted">Gostou do nosso menu? Peça já!</p>
        </div>
      </main>

      <CartFloatingBar />
      <BottomNav />
    </div>
  )
}
