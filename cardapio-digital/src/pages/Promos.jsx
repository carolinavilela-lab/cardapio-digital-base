import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronDown, ChevronUp, Tag, Info, DollarSign } from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { useOrder } from '../context/OrderContext'

// ─── dados ──────────────────────────────────────────────────────────────────

const cupons = [
  {
    id: 'pix',
    icon: '/icons/pix.svg',
    iconBg: '#E0F5F3',
    title: 'Desconto de R$ 5,00',
    subtitle: 'Pagando com Pix você ganha desconto',
    code: 'PRIMEIRACOMPRA',
    details: [
      'R$ 5,00 de desconto no pedido',
      'Uso limitado em 1x',
      'Pedido mínimo de R$ 45,00',
      'Com pagamento online Pix',
    ],
  },
  {
    id: 'nupay',
    icon: '/icons/nubank.svg',
    iconBg: '#E8D5F5',
    title: 'Desconto de R$ 5,00',
    subtitle: 'Pagando com NuPay você ganha desconto',
    code: 'NUPAY5',
    details: [
      'R$ 5,00 de desconto no pedido',
      'Uso limitado em 1x',
      'Pedido mínimo de R$ 45,00',
      'Com pagamento online NuPay',
    ],
  },
  {
    id: 'entrega',
    icon: null,
    iconBg: '#F5D5DA',
    title: 'Desconto de R$ 5,00 na entrega',
    subtitle: 'Compre R$ 45,00 e ganhe desconto',
    code: 'FRETE5',
    details: [
      'R$ 5,00 de desconto na entrega',
      'Pedido mínimo de R$ 45,00',
      'Válido para qualquer forma de pagamento',
    ],
  },
]

const regrasUso = [
  'Todas as compras acumulam créditos',
  'O desconto será aplicado na próxima compra',
  'Pedido mínimo de R$ 45,00',
  'Com pagamento online',
]

const faq = [
  {
    q: 'Como resgatar meus créditos acumulados?',
    a: 'Ao finalizar o pedido, selecione a opção "Quero usar meu cashback" e o seu saldo será descontado do valor total do pedido. Atualmente, só é possível resgatar o valor total de saldo disponível.\n\nNão é possível combinar o resgate do Cashback com cupons em um mesmo pedido.',
  },
  {
    q: 'Como é calculado o valor de cashback?',
    a: 'O cashback é concedido por pedidos concluídos e é calculado em cima do valor do pedido após aplicação de cupom e excluindo frete.',
  },
  {
    q: 'Meus créditos podem expirar?',
    a: 'Seus créditos expiram ao passar a data de expiração exibida nesta página.',
  },
]

const compreProdutos = [
  { name: 'Coca-Cola 350ml', price: 'R$ 9,00', img: '/img/coca.png' },
  { name: 'Batata single',   price: 'R$ 32,00', img: '/img/batata.png', highlight: true },
  { name: 'Sprite 350ml',   price: 'R$ 6,30', img: '/img/sprite.png' },
  { name: 'Fanta 350ml',    price: 'R$ 7,00', img: '/img/fanta.png' },
]

const paymentIcons = [
  { src: '/icons/pix.svg', alt: 'Pix' },
  { src: '/icons/nubank.svg', alt: 'NuPay' },
  { src: '/icons/gpay.svg', alt: 'GPay' },
  { src: '/icons/applepay.svg', alt: 'Apple Pay' },
  { src: '/icons/pagarcomifood.svg', alt: 'iFood' },
]

// ─── sub-componentes ─────────────────────────────────────────────────────────

function Accordion({ title, children, className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`bg-white rounded-xl overflow-hidden ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-4"
      >
        <span className="font-brand font-semibold text-[14px] text-neutral-900">{title}</span>
        {open ? <ChevronUp size={20} className="text-neutral-700 shrink-0" /> : <ChevronDown size={20} className="text-neutral-700 shrink-0" />}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}

function BulletList({ items }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 font-brand text-[13px] text-neutral-700">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}

// ─── abas ────────────────────────────────────────────────────────────────────

function CuponsTab() {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="flex flex-col gap-3 px-4 pt-4 pb-28">
      <div>
        <p className="font-brand font-bold text-[16px] text-neutral-900">Cupons de descontos</p>
        <p className="font-brand text-[13px] text-neutral-700 mt-0.5">Aproveite os cupons disponíveis e compre mais</p>
      </div>

      <div className="flex flex-col gap-3">
        {cupons.map((c) => {
          const isOpen = openId === c.id
          return (
            <div key={c.id} className="bg-white rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : c.id)}
                className="w-full flex items-center gap-3 px-4 py-4"
              >
                {/* ícone */}
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: c.iconBg }}
                >
                  {c.icon ? (
                    <img src={c.icon} alt="" className="w-6 h-6" />
                  ) : (
                    <Tag size={18} className="text-primary" />
                  )}
                </span>

                <div className="flex-1 text-left">
                  <p className="font-brand font-semibold text-[14px] text-neutral-900">{c.title}</p>
                  <p className="font-brand text-[13px] text-neutral-700 mt-0.5">{c.subtitle}</p>
                </div>

                {isOpen
                  ? <ChevronUp size={20} className="text-neutral-700 shrink-0" />
                  : <ChevronDown size={20} className="text-neutral-700 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 border-t border-neutral-100">
                  <p className="font-brand font-semibold text-[13px] text-neutral-900 mt-3 mb-2">
                    Cupom {c.code}:
                  </p>
                  <BulletList items={c.details} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function CashbackTab({ isIdentified }) {
  const [usarCashback, setUsarCashback] = useState(true)

  return (
    <div className="flex flex-col pb-28">
      {/* banner roxo */}
      <div className="bg-cashback px-4 pt-8 pb-10 flex items-center justify-between">
        <div>
          {isIdentified ? (
            <>
              <p className="font-brand font-bold text-[24px] text-white leading-none">R$ 46,80</p>
              <p className="font-brand text-[13px] text-white/80 mt-1">Saldo cashback disponível</p>
            </>
          ) : (
            <p className="font-brand font-bold text-[24px] text-white leading-none">Cashback</p>
          )}
        </div>
        <span className="flex items-center gap-1.5 rounded-full px-2 py-1.5" style={{ backgroundColor: 'rgba(42,42,42,0.5)' }}>
          <span className="w-5 h-5 rounded-full bg-cashback flex items-center justify-center shrink-0">
            <DollarSign size={11} strokeWidth={2.5} className="text-white" />
          </span>
          <span className="font-brand font-bold text-[12px] text-white pr-1">3% de cashback</span>
        </span>
      </div>

      {/* conteúdo sobre o banner */}
      <div className="flex flex-col gap-3 -mt-6">

        {/* card pagamento online */}
        <div className="bg-white rounded-[24px] w-full px-4 py-5 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {paymentIcons.map((p) => (
              <img key={p.alt} src={p.src} alt={p.alt} className="h-6 w-auto" />
            ))}
          </div>
          <div className="text-center">
            <p className="font-brand font-bold text-[15px] text-neutral-900">Pague online e ganhe cashback</p>
            <p className="font-brand text-[13px] text-neutral-700 mt-0.5">A facilidade com seu dinheiro de volta</p>
          </div>
        </div>

        {/* toggle usar cashback — só se identificado */}
        {isIdentified && (
          <div className="bg-white rounded-xl mx-4 px-4 py-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-brand font-semibold text-[14px] text-neutral-900">Usar cashback</span>
                <Info size={14} className="text-neutral-700" />
              </div>
              <p className="font-brand text-[13px] text-neutral-700 mt-0.5">Aplicar desconto nas compras</p>
            </div>
            <button
              onClick={() => setUsarCashback((v) => !v)}
              className={`relative inline-flex items-center w-[44px] h-[24px] rounded-full transition-colors shrink-0 ${usarCashback ? 'bg-cashback' : 'bg-neutral-300'}`}
            >
              <span
                className={`inline-block w-5 h-5 bg-white rounded-full shadow transition-transform ${usarCashback ? 'translate-x-[22px]' : 'translate-x-[2px]'}`}
              />
            </button>
          </div>
        )}

        {/* Regras de uso */}
        <Accordion title="Regras de uso" className="mx-4">
          <BulletList items={regrasUso} />
        </Accordion>

        {/* Perguntas frequentes */}
        <Accordion title="Perguntas frequentes" className="mx-4">
          <div className="flex flex-col gap-5">
            {faq.map((item, i) => (
              <div key={i}>
                <p className="font-brand font-bold text-[13px] text-neutral-900 mb-1">{item.q}</p>
                {item.a.split('\n\n').map((par, j) => (
                  <p key={j} className="font-brand text-[13px] text-neutral-700 leading-relaxed mb-1">{par}</p>
                ))}
              </div>
            ))}
          </div>
        </Accordion>

      </div>
    </div>
  )
}

function CompreGanheMaisTab({ isIdentified }) {
  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100vh - 88px)' }}>
      {/* banner vermelho */}
      <div className="bg-primary px-4 pt-8 pb-10 shrink-0">
        <p className="font-brand font-extrabold text-[22px] text-white leading-tight">Compre+Ganhe+</p>
        <p className="font-brand text-[13px] text-white/90 mt-1">Quanto mais você compra mais você ganha</p>
      </div>

      <div className="flex-1 flex flex-col -mt-6">
        <div className={`flex-1 bg-white rounded-t-[24px] w-full px-4 py-5 flex flex-col gap-4 ${isIdentified ? 'pb-16' : 'pb-28'}`}>
          {/* regra */}
          <p className="font-brand font-bold text-[14px] text-neutral-900">Compre e ganhe 10% de desconto</p>

          <div className="h-px bg-neutral-100 -mx-4 w-[calc(100%+32px)]" />

          {/* condição */}
          <div>
            <p className="font-brand text-[13px] text-neutral-700 mb-2">Ao comprar R$ 25,00 nas categorias:</p>
            <BulletList items={['Mais pedidos', 'Sobremesas']} />
          </div>

          <div className="h-px bg-neutral-100 -mx-4 w-[calc(100%+32px)]" />

          {/* produtos */}
          <div>
            <p className="font-brand text-[13px] text-neutral-700 mb-3">Você ganha desconto nos produtos:</p>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
              {compreProdutos.map((p) => (
                <div key={p.name} className="flex flex-col gap-2 w-[92px] shrink-0">
                  <div className={`relative w-[92px] h-[92px] rounded-lg overflow-hidden bg-neutral-100 ${p.highlight ? 'ring-2 ring-primary' : 'border border-neutral-100'}`}>
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1 w-[92px]">
                    <p className="font-brand font-semibold text-[12px] leading-[13px] text-neutral-900 line-clamp-2">{p.name}</p>
                    <span className="font-brand font-semibold text-[14px] leading-none text-neutral-900">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── página principal ────────────────────────────────────────────────────────

const TABS = [
  { id: 'cupons', label: 'Cupons' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'compre', label: 'Compre+GanheMais' },
]

export function Promos() {
  const navigate = useNavigate()
  const { isIdentified } = useOrder()
  const [tab, setTab] = useState('cupons')

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      {/* header */}
      <header className="flex items-center gap-2 px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <button onClick={() => navigate('/')} className="text-neutral-900 active:scale-90 transition-transform">
          <ChevronLeft size={22} />
        </button>
        <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Promoções</span>
      </header>

      {/* tabs */}
      <div className="flex items-center gap-6 h-12 px-4 py-2 bg-white border-b border-neutral-100 shrink-0 overflow-x-auto hide-scrollbar">
        {TABS.map((t) => {
          const active = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="shrink-0 flex flex-col items-center gap-[2px] h-6 justify-center"
            >
              <span
                className={`font-brand font-bold text-[12px] leading-none whitespace-nowrap ${
                  active ? 'text-primary' : 'text-neutral-700'
                }`}
              >
                {t.label}
              </span>
              <span
                className={`h-[2px] w-6 rounded-full ${active ? 'bg-primary' : 'bg-transparent'}`}
              />
            </button>
          )
        })}
      </div>

      {/* conteúdo scrollável */}
      <div className="flex-1 overflow-y-auto flex flex-col min-h-0">
        {tab === 'cupons'    && <CuponsTab />}
        {tab === 'cashback'  && <CashbackTab isIdentified={isIdentified} />}
        {tab === 'compre'    && <CompreGanheMaisTab isIdentified={isIdentified} />}
      </div>

      {/* botão identificar — só aparece se não identificado */}
      {!isIdentified && (
        <div className="fixed bottom-[56px] left-1/2 -translate-x-1/2 w-full max-w-[440px] z-20 bg-white border-t border-neutral-100 p-4">
          <button
            onClick={() => navigate('/identificacao?returnTo=/promos')}
            className="w-full flex items-center justify-center py-4 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
          >
            Identifique-se
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  )
}
