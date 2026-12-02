import { Gift, CreditCard, Wallet, Info, Check } from 'lucide-react'

// Etiqueta com cifrão (ícone dos cupons genéricos e "Você tem um cupom?")
function TagDollarIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <path d="M13.2 9.6c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 1.9 3.7 1 3.7 3 0 .8-.8 1.4-1.9 1.4-.8 0-1.5-.3-1.9-1" />
      <path d="M11.5 7.6v1.1M11.5 14.4v1.1" />
    </svg>
  )
}

// Cifrão dentro de seta circular (card "Aplicar cashback")
function CashbackIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <path d="M3 3v5h5" />
      <path d="M14.2 9.4c-.4-.6-1.1-.9-1.9-.9-1.1 0-1.8.6-1.8 1.4 0 2 3.9 1.1 3.9 3.1 0 .9-.8 1.5-2 1.5-.9 0-1.6-.4-2-1" />
      <path d="M12.3 7.3v1.2M12.3 14.6v1.2" />
    </svg>
  )
}

const VARIANTS = {
  firstOrder: { bg: '#F6CDF3', fg: '#2A2A2A', icon: <Gift size={20} strokeWidth={1.6} /> },
  generic:    { bg: '#FCDDE1', fg: '#2A2A2A', icon: <TagDollarIcon /> },
  code:       { bg: '#FCDDE1', fg: '#2A2A2A', icon: <TagDollarIcon /> },
  pix:        { bg: '#D6F2EF', fg: '#37B4AA', icon: <img src="/icons/pix.svg" alt="" className="w-6 h-6" /> },
  card:       { bg: '#CFE7FA', fg: '#2A2A2A', icon: <CreditCard size={20} strokeWidth={1.6} /> },
  wallet:     { bg: '#FDDDB7', fg: '#2A2A2A', icon: <Wallet size={20} strokeWidth={1.6} /> },
  cashback:   { bg: '#EAE3F0', fg: '#2A2A2A', icon: <CashbackIcon /> },
}

// Ícone "i": vira botão quando há onInfo (ex.: checkout abre as regras)
function InfoIcon({ size, onInfo, className = '' }) {
  const icon = <Info size={size} strokeWidth={2} className={`shrink-0 ${className}`} />
  if (!onInfo) return icon
  return (
    <button type="button" onClick={onInfo} aria-label="Ver regras" className="inline-flex p-0.5 -m-0.5">
      {icon}
    </button>
  )
}

function Subtitle({ children, onInfo }) {
  return (
    <p className="flex items-center gap-1 font-brand text-[12px] leading-none text-neutral-700 whitespace-nowrap">
      {children}
      <InfoIcon size={10} onInfo={onInfo} />
    </p>
  )
}

export function CouponCard({ coupon, applied, onToggle, onInfo }) {
  const v = VARIANTS[coupon.variant] || VARIANTS.generic

  let body
  if (coupon.variant === 'cashback') {
    body = (
      <>
        <p className="flex items-center gap-1 font-brand font-bold text-[14px] leading-none text-neutral-900 whitespace-nowrap">
          Aplicar cashback <InfoIcon size={11} onInfo={onInfo} className="text-neutral-700" />
        </p>
        <p className="mt-1.5 font-brand text-[12px] leading-none text-neutral-700 whitespace-nowrap">
          Desconto de <b className="font-bold text-neutral-900">R$ {coupon.value}</b>
        </p>
      </>
    )
  } else if (coupon.variant === 'code') {
    body = (
      <>
        <p className="font-brand text-[12px] leading-none text-neutral-900">Você tem um</p>
        <p className="mt-1 font-brand font-bold text-[16px] leading-none text-neutral-900">Cupom ?</p>
        <div className="mt-1"><Subtitle onInfo={onInfo}>Digite o código</Subtitle></div>
      </>
    )
  } else {
    body = (
      <>
        <p className="font-brand text-[12px] leading-none text-neutral-900">Cupom de</p>
        <p className="mt-1 font-brand font-bold text-[16px] leading-none text-neutral-900">R$ {coupon.value}</p>
        <div className="mt-1"><Subtitle onInfo={onInfo}>{coupon.label}</Subtitle></div>
      </>
    )
  }

  return (
    <div className="shrink-0 snap-start flex items-center gap-3 bg-white rounded-[16px] pl-3 pr-4 py-3 min-w-[272px]">
      <span
        className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center"
        style={{ backgroundColor: v.bg, color: v.fg }}
      >
        {v.icon}
      </span>
      <div className="flex-1 min-w-0">{body}</div>
      <button
        onClick={onToggle}
        className="shrink-0 inline-flex items-center gap-1 font-brand font-bold text-[14px] leading-none text-primary active:opacity-70 transition-opacity"
      >
        {applied && <Check size={14} strokeWidth={3} />}
        {applied ? 'Aplicado' : 'Aplicar'}
      </button>
    </div>
  )
}
