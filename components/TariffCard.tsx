'use client'

import type { Tariff } from '@/types/tariff';
import { calculateDiscountPercent } from '@/utils/price';

type TariffCardProps = {
  tariff: Tariff,
  isSelected: boolean,
  onClick: () => void
}

export default function TariffCard({ tariff, isSelected, onClick }: TariffCardProps) {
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
        relative bg-neutral-700 rounded-4xl 
        pt-14 pb-6 flex flex-col 
        shadow-lg cursor-pointer border-3 border-solid
        ${isSelected ? 'border-orange-300' : 'border-neutral-600'}
      `}
    >
        <div className="absolute top-0 left-10 bg-red-400 text-white text-base font-bold px-3 py-2 rounded-b-md">
          -{discount}%
        </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex flex-col gap-2 col-span-1 justify-center items-center">
          <div className="text-white font-semibold text-2xl">{period}</div>
          <div className="text-white font-bold text-5xl">{price} ₽</div>
          <div className="text-neutral-400 text-2xl line-through translate-x-[35%]">{full_price} ₽</div>
          
        </div>
        <div className="col-span-2 text-neutral-300 text-base flex items-center ml-[10px]">
            <div className="max-w-[90%] w-max">
                {text}
            </div>
        </div>
      </div>
    </div>
  );
}
