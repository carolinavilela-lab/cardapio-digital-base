import { Fragment, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOrder } from '../context/OrderContext'
import { getPopularProducts, parseBRL, formatBRL, cashbackSlides } from '../data/menu'
import { trackEvent, EVENTS } from '../lib/amplitude'
import { CashbackPill } from '../components/ui/CashbackPill'
import { CartItemRow } from '../components/cart/CartItemRow'
import { PopularSection } from '../components/cart/PopularSection'
import { CouponCarousel } from '../components/cart/CouponCarousel'

// Banner fixo de cashback do carrinho (sem carrossel, como no mock)
const cartBanner = cashbackSlides.find((s) => s.id === 'cashback')

export function Carrinho() {
  const navigate = useNavigate()
  const { items, updateQty, addItem, total } = useCart()
  const { isIdentified } = useOrder()
  const advancedRef = useRef(false)
  const goCheckout = () => {
    advancedRef.current = true
    navigate(isIdentified ? '/checkout' : '/identificacao')
  }
  const popular = getPopularProducts()
  const isEmpty = items.length === 0

  useEffect(() => {
    trackEvent(EVENTS.CART_OPEN, { item_count: items.length, cart_total: total })
    return () => {
      if (!advancedRef.current && items.length > 0) {
        trackEvent(EVENTS.CART_ABANDONED, { item_count: items.length, cart_total: total })
      }
    }
  }, [])

  const addPopular = (p) =>
    addItem({
      productId: p.id,
      name: p.name,
      image: p.image,
      unitPrice: parseBRL(p.price),
      oldUnitPrice: p.oldPrice ? parseBRL(p.oldPrice) : undefined,
      qty: 1,
      options: [],
      observation: '',
    })

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen relative">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-neutral-100">
        <div className="flex items-center gap-3 h-12 px-4">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="shrink-0 text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={22} />
          </button>
          <h1 className="flex-1 font-brand font-semibold text-[16px] leading-none text-neutral-900">Carrinho</h1>
        </div>
      </header>

      {isEmpty ? (
        /* ----- Carrinho vazio ----- */
        <>
          <div className="flex flex-col items-center text-center px-8 pt-12 pb-8">
            <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
              <ShoppingCart size={32} className="text-neutral-700" />
            </div>
            <p className="font-brand font-bold text-[18px] text-neutral-900">Seu carrinho está vazio</p>
            <p className="font-brand text-[13px] text-neutral-700 mt-1">
              Que tal começar por um destes queridinhos?
            </p>
          </div>

          <PopularSection products={popular} onAdd={addPopular} />

          <div className="h-28" />

          <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center justify-center p-4 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform"
            >
              Conhecer o cardápio completo
            </button>
          </div>
        </>
      ) : (
        /* ----- Carrinho com itens ----- */
        <>
          {/* Banner de cashback + início do carrinho integrados */}
          <div className="flex items-center gap-4 px-4 pt-4 pb-10" style={{ backgroundColor: cartBanner.bg }}>
            <img src={cartBanner.image} alt="" className="w-16 h-16 object-contain shrink-0 pointer-events-none" />
            <div className="flex-1 min-w-0 text-white">
              <p className="font-brand font-extrabold text-[18px] leading-none">3% cashback</p>
              <p className="font-brand font-medium text-[12px] leading-none mt-2">compre e ganhe após a entrega</p>
            </div>
          </div>

          <div className="relative -mt-6 bg-white rounded-[24px]">
            <div className="px-4 pt-5 pb-4">
                <CashbackPill value={formatBRL(total * 0.03)} />
              </div>

              {/* Linha entre cashback e itens */}
              <div className="h-px bg-neutral-100" />

              <div className="pt-4">
                {items.map((item, i) => (
                  <Fragment key={item.key}>
                    {i > 0 && <div className="h-px bg-neutral-100 my-3" />}
                    <CartItemRow
                      item={item}
                      onQty={(q) => {
                        if (q === 0) trackEvent(EVENTS.CART_ITEM_DELETE, { product_id: item.productId, product_name: item.name })
                        updateQty(item.key, q)
                      }}
                      onEdit={() => navigate(`/produto/${item.productId}`)}
                    />
                  </Fragment>
                ))}
              </div>

              <div className="h-6" />
          </div>

          {/* Peça também */}
          <PopularSection products={popular} onAdd={addPopular} />

          {/* Cupons */}
          <div className="pt-4">
            <CouponCarousel />
          </div>

          <button
            onClick={() => { trackEvent(EVENTS.ADD_MORE_PRODUCTS); navigate('/') }}
            className="w-full text-center py-6 font-brand font-bold text-[14px] text-primary active:scale-[0.99] transition-transform"
          >
            Adicionar mais produtos
          </button>

          <div className="h-28" />

          {/* Barra inferior */}
          <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
            <button
              onClick={goCheckout}
              className="w-full flex items-center justify-between p-4 rounded-lg bg-primary text-white font-brand font-extrabold text-[14px] active:scale-[0.99] transition-transform"
            >
              <span>Avançar</span>
              <span>R$ {formatBRL(total)}</span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
