'use client'

import type { Tariff } from '@/types/tariff';
import { calculateDiscountPercent } from '@/utils/price';

type HitTariffCardProps = {
  tariff: Tariff,
  isSelected: boolean,
  onClick: () => void
}

export default function HitTariffCard({ tariff, isSelected, onClick }: HitTariffCardProps) {
  const {
    period,
    price,
    full_price,
    text
  } = tariff

  const discount = calculateDiscountPercent(price, full_price)

  return (
    <div
      onClick={onClick} 
      className={`
        relative bg-neutral-700 rounded-4xl p-6 
        pl-[75px] mb-[15px] flex flex-col 
        shadow-lg cursor-pointer border-3 border-solid
        ${isSelected ? 'border-orange-300' : 'border-neutral-600'}
      `}>
      <div className="absolute top-0 left-10 bg-red-400 text-white text-base font-bold px-3 py-2 rounded-b-md">
        -{discount}%
      </div>
      <div className="absolute top-4 right-4 text-orange-300 font-mosterrat text-xl">
        хит!
      </div>
      <div className="grid grid-cols-3 gap-4 mt-2">
        <div className="flex flex-col gap-2 col-span-1 justify-center items-center">
          <div className="text-white font-semibold text-2xl">{period}</div>
          <div className="text-orange-300 font-bold text-5xl">{price} ₽</div>
          <div className="text-neutral-400 text-2xl line-through self-end">{full_price} ₽</div>

        </div>
        <div className="col-span-2 text-neutral-300 text-base flex items-center justify-end">
          <div className="max-w-[90%] w-max">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
}
