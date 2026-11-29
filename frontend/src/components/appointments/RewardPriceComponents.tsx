import { formatPrice } from '../../utils/appointmentUtils';

/* Importe antes del descuento de la recompensa. */
export function OriginalPrice({ amount }: { amount: number }) {
  return <span className="text-xs font-normal text-(--text) line-through">{formatPrice(amount)}</span>;
}

/* Precio de una fila de servicio. El servicio gratis conserva visible su precio real, tachado. */
export function ServicePrice({ price, isFree }: { price: number; isFree: boolean }) {
  if (!isFree) return <span className="font-semibold text-(--text-h)">{formatPrice(price)}</span>;

  return (
    <span className="flex items-baseline gap-2">
      <OriginalPrice amount={price} />
      <span className="font-semibold text-(--accent)">Gratis</span>
    </span>
  );
}
