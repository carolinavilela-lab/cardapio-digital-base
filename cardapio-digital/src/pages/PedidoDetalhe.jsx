import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { BottomNav } from '../components/home/BottomNav'
import { useOrder } from '../context/OrderContext'
import { trackEvent, EVENTS } from '../lib/amplitude'
import {
  StatusBadge, StatusSection, DetailsSection,
  PixPendingBlock, NuPayPendingBlock, RatingSection,
} from '../components/order/OrderPieces'

export function PedidoDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { delivery, orders } = useOrder()
  const order = orders.find(o => o.id === id)

  useEffect(() => {
    if (order) trackEvent(EVENTS.ORDER_TRACK, { order_id: id, payment_method: order.paymentMethod })
  }, [])

  if (!order) {
    return (
      <div className="max-w-[440px] mx-auto flex flex-col items-center justify-center min-h-screen bg-neutral-100">
        <p className="font-brand text-neutral-700">Pedido não encontrado.</p>
        <button onClick={() => navigate('/pedidos')} className="mt-4 text-primary font-brand font-bold">Voltar</button>
      </div>
    )
  }

  const isPixPending   = order.paymentPending && order.paymentMethod === 'pix'
  const isNuPayPending = order.paymentPending && order.paymentMethod === 'nupay'
  const isPaid         = !order.paymentPending
  const headerTitle    = isNuPayPending ? 'Pagamento' : `Pedido ${order.number}`

  return (
    <div className="max-w-[440px] mx-auto bg-neutral-100 min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white border-b border-neutral-100 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={() => navigate('/pedidos')} className="text-neutral-900 active:scale-90 transition-transform shrink-0">
            <ChevronLeft size={22} />
          </button>
          <span className="font-brand font-medium text-[14px] text-neutral-900 truncate">{headerTitle}</span>
        </div>
        <StatusBadge label={order.statusLabel} variant={order.statusVariant} />
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-[80px] flex flex-col gap-4">
        {isPixPending   && <PixPendingBlock order={order} />}
        {isNuPayPending && <NuPayPendingBlock />}

        <StatusSection order={order} showWhatsApp={isPaid} />

        <DetailsSection
          order={order}
          collapsible={!isPixPending}
          label={isNuPayPending ? 'Detalhes do pedido' : 'Detalhes do produto'}
          deliveryAddress={delivery?.address}
        />

        {isPaid && <RatingSection />}
      </div>

      <BottomNav />
    </div>
  )
}
