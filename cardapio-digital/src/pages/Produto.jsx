import { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { productDetails, productDetail, productVideos, sections } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { ProductHero } from '../components/product/ProductHero'
import { ProductScrollHeader } from '../components/product/ProductScrollHeader'
import { ProductSearch } from '../components/product/ProductSearch'
import { ProductOptionGroup } from '../components/product/ProductOptionGroup'
import { ObservationCard } from '../components/product/ObservationCard'
import { ProductBottomBar } from '../components/product/ProductBottomBar'
import { ConfirmAddSheet } from '../components/product/ConfirmAddSheet'
import { useCart } from '../context/CartContext'
import { parseBRL, formatBRL } from '../utils/currency'

// Produto sem ficha detalhada: monta a página a partir do item do cardápio (sem opcionais)
function detailFromMenu(id) {
  const item = sections.flatMap((s) => s.products).find((p) => p.id === id)
  if (!item) return null
  return { ...item, description: item.description || item.name, optionGroups: [] }
}

export function Produto() {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()
  const { addItem } = useCart()
  const product = productDetails[id] || detailFromMenu(id) || productDetail

  const [selected, setSelected] = useState({})
  const [observation, setObservation] = useState('')
  const [qty, setQty] = useState(1)
  const [search, setSearch] = useState('')
  const [showScrollHeader, setShowScrollHeader] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [shakeGroupId, setShakeGroupId] = useState(null)
  const heroRef = useRef(null)
  const groupRefs = useRef({})

  const enteredAtRef = useRef(Date.now())

  useEffect(() => {
    enteredAtRef.current = Date.now()
    trackEvent(EVENTS.PRODUCT_VIEW, { product_id: product.id, product_name: product.name })
    return () => {
      const seconds = Math.round((Date.now() - enteredAtRef.current) / 1000)
      trackEvent(EVENTS.PRODUCT_VIEWED_TIME, { product_id: product.id, product_name: product.name, seconds_on_page: seconds })
    }
  }, [product.id])

  const toggle = (group, optionId) => {
    setSelected((prev) => {
      const cur = prev[group.id] || []
      if (cur.includes(optionId)) {
        return { ...prev, [group.id]: cur.filter((x) => x !== optionId) }
      }
      if (cur.length >= group.max) {
        return group.max === 1 ? { ...prev, [group.id]: [optionId] } : prev
      }
      return { ...prev, [group.id]: [...cur, optionId] }
    })
  }

  // Total = preço base + adicionais selecionados
  const selectedOptions = product.optionGroups.flatMap((g) =>
    (selected[g.id] || []).map((id) => g.options.find((o) => o.id === id)).filter(Boolean)
  )
  const total = parseBRL(product.price) + selectedOptions.reduce((sum, o) => sum + parseBRL(o.price), 0)

  const requiredMet = product.optionGroups
    .filter((g) => g.required)
    .every((g) => (selected[g.id] || []).length >= g.min)

  // Auto-fecha o toast
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(id)
  }, [toast])

  const extrasTotal = selectedOptions.reduce((sum, o) => sum + parseBRL(o.price), 0)

  // Cashback sobre o valor que está sendo montado (produto + adicionais) × quantidade
  const cashbackAmount = product.cashback
    ? formatBRL((total * qty * parseBRL(product.cashback)) / 100)
    : null

  const buildCartItem = (qty, obs) => ({
    productId: product.id,
    name: product.name,
    image: product.image,
    unitPrice: parseBRL(product.price) + extrasTotal,
    oldUnitPrice: product.oldPrice ? parseBRL(product.oldPrice) + extrasTotal : undefined,
    qty,
    observation: obs,
    options: product.optionGroups
      .map((g) => ({
        groupName: g.name,
        items: (selected[g.id] || [])
          .map((id) => g.options.find((o) => o.id === id))
          .filter(Boolean)
          .map((o) => ({ qty: 1, name: o.name })),
      }))
      .filter((g) => g.items.length),
  })

  const handleAdd = (qty, obs, goToCart) => {
    const item = buildCartItem(qty, obs)
    addItem(item)
    trackEvent(EVENTS.ADD_PRODUCT_TO_CART, {
      product_id: product.id,
      product_name: product.name,
      quantity: qty,
      unit_price: item.unitPrice,
    })
    setConfirmOpen(false)
    navigate(goToCart ? '/carrinho' : '/')
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setToast({ text: 'Link do produto copiado', kind: 'success' })
    } catch (err) {
      if (err?.name !== 'AbortError') setToast({ text: 'Não foi possível compartilhar agora' })
    }
  }

  const handleSubmit = () => {
    if (requiredMet) {
      trackEvent(EVENTS.PRODUCT_SELECTION, { product_id: product.id, product_name: product.name })
      setConfirmOpen(true)
      trackEvent(EVENTS.PRODUCT_ADDED_MODAL, { product_id: product.id, product_name: product.name })
      return
    }
    // Encontra o primeiro grupo obrigatório não atendido
    const firstUnmet = product.optionGroups.find(
      (g) => g.required && (selected[g.id] || []).length < g.min
    )
    if (!firstUnmet) return

    const el = groupRefs.current[firstUnmet.id]
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })

    setShakeGroupId(firstUnmet.id)
    setTimeout(() => setShakeGroupId(null), 600)

    setToast({ text: `Escolha pelo menos ${firstUnmet.min} item em "${firstUnmet.name}" para continuar` })
  }

  // Scroll automático para opcionais obrigatórios (vindo do Stories)
  useEffect(() => {
    if (!location.state?.scrollToOptions) return
    const firstRequired = product.optionGroups.find(g => g.required)
    if (!firstRequired) return
    const t = setTimeout(() => {
      groupRefs.current[firstRequired.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 400)
    return () => clearTimeout(t)
  }, [])

  // Header de scroll aparece quando o hero sai da tela
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowScrollHeader(!entry.isIntersecting),
      { rootMargin: '-60px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Dispara search_performed com debounce de 800ms; product_not_found se nenhum resultado
  useEffect(() => {
    const term = search.trim()
    if (!term) return
    const timerId = setTimeout(() => {
      const allOptions = product.optionGroups.flatMap((g) => g.options)
      const found = allOptions.some((o) => o.name.toLowerCase().includes(term.toLowerCase()))
      trackEvent(EVENTS.SEARCH_PERFORMED, { query: term, product_id: product.id })
      if (!found) trackEvent(EVENTS.PRODUCT_NOT_FOUND, { query: term, product_id: product.id })
    }, 800)
    return () => clearTimeout(timerId)
  }, [search])

  const filterOptions = (group) => {
    if (!search.trim()) return group
    const q = search.toLowerCase()
    return { ...group, options: group.options.filter((o) => o.name.toLowerCase().includes(q)) }
  }

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen relative">
      <ProductScrollHeader product={product} show={showScrollHeader} onBack={() => navigate(-1)} onShare={handleShare} />

      <div ref={heroRef}>
        <ProductHero product={product} video={productVideos[id]} onBack={() => navigate(-1)} onShare={handleShare} cashbackAmount={cashbackAmount} />
      </div>

      {product.optionGroups.length > 0 && <ProductSearch value={search} onChange={setSearch} />}

      <main className="pb-28 flex flex-col gap-2">
        {product.optionGroups.map((group) => (
          <ProductOptionGroup
            key={group.id}
            group={filterOptions(group)}
            selectedIds={selected[group.id] || []}
            onToggle={toggle}
            innerRef={(el) => { groupRefs.current[group.id] = el }}
            shake={shakeGroupId === group.id}
          />
        ))}

        <ObservationCard value={observation} onChange={setObservation} />
      </main>

      <ProductBottomBar
        total={formatBRL(total * qty)}
        qty={qty}
        onQtyChange={setQty}
        enabled={requiredMet}
        onSubmit={handleSubmit}
      />

      <ConfirmAddSheet
        open={confirmOpen}
        productName={product.name}
        initialQty={qty}
        initialObs={observation}
        onClose={() => setConfirmOpen(false)}
        onContinue={(qty, obs) => handleAdd(qty, obs, false)}
        onGoToCart={(qty, obs) => handleAdd(qty, obs, true)}
      />

      {/* Toast de ajuda */}
      {toast && (
        <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[408px] animate-toast-in">
          <div className="flex items-center gap-2 bg-neutral-900 text-white rounded-xl px-4 py-3 shadow-lg">
            {toast.kind === 'success'
              ? <CheckCircle2 size={18} className="shrink-0 text-white" />
              : <AlertCircle size={18} className="shrink-0 text-white" />}
            <span className="font-brand text-[13px] leading-snug">{toast.text}</span>
          </div>
        </div>
      )}
    </div>
  )
}
