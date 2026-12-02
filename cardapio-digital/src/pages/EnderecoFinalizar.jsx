import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Check, AlertCircle } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { LoadingScreen } from '../components/checkout/LoadingScreen'
import { trackEvent, EVENTS } from '../lib/amplitude'

const LABELS = ['Casa', 'Trabalho', 'Amigos']

// Versão em teste: o checkbox "Adicionar complemento e ponto de referência" esconde os
// dois campos, o header mostra a tag "Ambiente seguro" e o chip "Casa" vem pré-selecionado.
// Para reativar essa versão, troque para true. Com false, vale o layout do mock.
const VERSAO_TESTE_COMPLEMENTO = false

function CheckBox({ checked, onChange, label }) {
  return (
    <button onClick={onChange} className="flex items-center gap-2 text-left">
      <span className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${checked ? 'bg-primary border-primary' : 'border-neutral-900'}`}>
        {checked && <Check size={14} strokeWidth={3} className="text-white" />}
      </span>
      <span className={`font-brand text-[14px] text-neutral-900 ${VERSAO_TESTE_COMPLEMENTO ? '' : 'font-bold'}`}>{label}</span>
    </button>
  )
}

function Input({ label, value, onChange, placeholder, disabled, inputRef, className = '' }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-brand font-bold text-[13px] leading-[18px] text-neutral-900">{label}</label>
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`h-[51px] w-full px-4 rounded-lg border border-neutral-300 bg-white font-brand text-[14px] text-neutral-900 placeholder:text-neutral-700 outline-none focus:border-primary transition-colors disabled:bg-neutral-100 disabled:text-neutral-700 ${className}`}
      />
    </div>
  )
}

export function EnderecoFinalizar() {
  const navigate = useNavigate()
  const { addressDraft, setNewAddress } = useOrder()

  const [rua, setRua] = useState('')
  const [numero, setNumero] = useState('')
  const [semNumero, setSemNumero] = useState(false)
  const [compOpen, setCompOpen] = useState(!VERSAO_TESTE_COMPLEMENTO)
  const [complemento, setComplemento] = useState('')
  const [referencia, setReferencia] = useState('')
  const [label, setLabel] = useState(VERSAO_TESTE_COMPLEMENTO ? 'Casa' : null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const ruaRef = useRef(null)
  const numeroRef = useRef(null)

  const draft = addressDraft || { bairro: 'Centro', city: 'Porto Alegre - RS' }
  const canSubmit = rua.trim() && (semNumero || numero.trim())

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  const handleSubmit = () => {
    if (!canSubmit) {
      if (!rua.trim()) {
        ruaRef.current?.focus()
        setToast('Preencha o nome da rua')
      } else {
        numeroRef.current?.focus()
        setToast('Preencha o número ou marque "Sem número"')
      }
      return
    }
    setSaving(true)
    trackEvent(EVENTS.CLICK_SAVE_NEW_ADDRESS, { bairro: draft.bairro, city: draft.city })
    setTimeout(() => {
      const numTxt = semNumero ? 's/n' : numero.trim()
      setNewAddress({
        label: label || 'Endereço',
        bairro: draft.bairro,
        city: draft.city,
        full: `${rua.trim()}, ${numTxt} - ${draft.bairro}`,
        complemento: compOpen ? complemento.trim() : '',
        referencia: compOpen ? referencia.trim() : '',
      })
      trackEvent(EVENTS.SAVE_NEW_ORDER_ADDRESS, { bairro: draft.bairro, city: draft.city, label: label || 'Endereço' })
      navigate('/checkout')
    }, 1600)
  }

  if (saving) return <LoadingScreen text="Salvando seu endereço..." />

  return (
    <div className="max-w-[440px] mx-auto bg-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 bg-white border-b border-neutral-100">
        <div className="flex items-center gap-2 py-1">
          <button onClick={() => navigate(-1)} aria-label="Voltar" className="text-neutral-900 active:scale-90 transition-transform">
            <ChevronLeft size={20} />
          </button>
          <span className="font-brand font-medium text-[14px] leading-none text-neutral-900">Novo endereço</span>
        </div>
        {VERSAO_TESTE_COMPLEMENTO && (
          <span className="bg-success text-white font-brand font-medium text-[12px] leading-none px-1.5 py-1 rounded">
            Ambiente seguro
          </span>
        )}
      </header>

      {/* Título (sobre branco) */}
      <h2 className="px-4 pt-4 pb-4 font-brand font-bold text-[18px] text-neutral-900">Finalize o cadastro do endereço</h2>

      {/* Bairro escolhido (faixa cinza) */}
      <div className="bg-neutral-100 px-4 py-4 flex items-center justify-between">
        <div>
          <p className="font-brand font-bold text-[14px] leading-tight text-neutral-900">{draft.bairro}</p>
          <p className="font-brand text-[12px] leading-tight text-neutral-700 mt-0.5">{draft.city}</p>
        </div>
        <button onClick={() => navigate('/endereco/bairro')} className="border border-primary bg-white text-primary rounded-lg px-4 py-3 font-brand font-bold text-[13px] active:scale-95 transition-transform">
          Trocar
        </button>
      </div>

      {/* Formulário (branco, arredondado no topo, até o fim) */}
      <div className="flex-1 bg-neutral-100">
      <div className="min-h-full bg-white rounded-t-[24px] px-4 pt-6 pb-32 flex flex-col gap-4">
        <Input label="Rua*" value={rua} onChange={setRua} placeholder="Nome da rua" inputRef={ruaRef} />

        <div className="grid grid-cols-2 items-end gap-3">
          <Input label="Número*" value={semNumero ? '' : numero} onChange={(v) => setNumero(v.replace(/\D/g, ''))} placeholder="Ex.: 123" disabled={semNumero} inputRef={numeroRef} />
          <div className="h-[51px] flex items-center pl-4">
            <CheckBox checked={semNumero} onChange={() => setSemNumero((v) => !v)} label="Sem número" />
          </div>
        </div>

        {VERSAO_TESTE_COMPLEMENTO && (
          <CheckBox checked={compOpen} onChange={() => setCompOpen((v) => !v)} label="Adicionar complemento e ponto de referência" />
        )}

        {compOpen && (
          <>
            <Input label="Complemento" value={complemento} onChange={setComplemento} placeholder="Casa, Apto, Sala X..." />
            <Input label="Ponto de referência" value={referencia} onChange={setReferencia} placeholder="Em frente ao..." />
          </>
        )}

        {/* Nome do endereço */}
        <div className="flex flex-col gap-2">
          <label className="font-brand font-bold text-[13px] text-neutral-700">Nome do endereço</label>
          <div className="flex gap-3">
            {LABELS.map((l) => {
              const active = l === label
              return (
                <button
                  key={l}
                  onClick={() => setLabel(VERSAO_TESTE_COMPLEMENTO ? l : (active ? null : l))}
                  className={`px-4 py-3 rounded-lg border font-brand font-bold text-[13px] transition-colors ${active ? 'bg-primary border-primary text-white' : 'border-primary text-primary'}`}
                >
                  {l}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-30 bg-white border-t border-neutral-100 p-4">
        <button
          onClick={handleSubmit}
          className={`w-full flex items-center justify-center px-4 py-[15px] rounded-lg font-brand font-extrabold text-[14px] transition-colors active:scale-[0.99] ${canSubmit ? 'bg-primary text-white' : 'bg-neutral-300 text-neutral-700'}`}
        >
          Avançar
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-[96px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[408px] animate-toast-in">
          <div className="flex items-center gap-2 bg-neutral-900 text-white rounded-xl px-4 py-3 shadow-lg">
            <AlertCircle size={18} className="shrink-0" />
            <span className="font-brand font-medium text-[13px] leading-snug">{toast}</span>
          </div>
        </div>
      )}
    </div>
  )
}
