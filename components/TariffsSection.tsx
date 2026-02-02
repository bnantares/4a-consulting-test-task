'use client'

import Image from '@/public/test_task_image.png';
import Alert from '@/public/alert1.svg'
import HitTariffCard from './HitTariffCard';
import TariffCard from './TariffCard';
import CheckboxWithLabel from './CheckBoxWithLabel';
import { useState, useEffect } from 'react';
import type { Tariff, SelectedTariffKey } from '@/types/tariff';
import Guarantee from './Guarantee';


export default function TariffsSection() {
  const [tariffs, setTariffs] = useState<Tariff[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [isChecked, setIsChecked] = useState(false)
  const [showError, setShowError] = useState(false)
  const [selected, setSelected] = useState<SelectedTariffKey>({
    type: 'best',
    index: 0,
  })

  useEffect(() => {
    const loadTariffs = async () => {
      const res = await fetch('https://t-core.fit-hub.pro/Test/GetTariffs')
      const data = await res.json()
      setTariffs(data)
      setLoading(false)
    }

    loadTariffs()
  }, [])

  const bestTariffs = tariffs.filter(t => t.is_best)
  const regularTariffs = tariffs.filter(t => !t.is_best)

  const handleBuy = () => {
    if (!isChecked) {
      setShowError(true)
      return
    }
    console.log('Успешная покупка!')
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl text-white font-bold text-center mb-12">
        Выбери подходящий для себя{" "}
        <span className="text-orange-300">тариф</span>
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6  p-6 rounded-2xl">
        <div className="col-span-1 md:aspect-[3/4]">
          <img
            className="w-full h-auto object-cover rounded-xl"
            src={Image.src}
          />
        </div>

        <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
          <div className="">
            {loading ? (
              <div>
                <div className="h-48 bg-neutral-800 animate-pulse rounded-xl mb-[15px]">

                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-48 bg-neutral-800 animate-pulse rounded-xl"></div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {bestTariffs.map((tariff, index) => (
                  <HitTariffCard
                    key={`best-${index}`}
                    tariff={tariff}
                    isSelected={selected.type === 'best' && selected.index === index}
                    onClick={() => setSelected({ type: 'best', index })}
                  />
                ))}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {regularTariffs.map((tariff, index) => (
                    <TariffCard
                      key={`regular-${index}`}
                      tariff={tariff}
                      isSelected={selected.type === 'regular' && selected.index === index}
                      onClick={() => setSelected({ type: 'regular', index })}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-3 bg-neutral-700 rounded-xl p-4 text-xs text-neutral-400 max-w-[499px]">
            <img
              src={Alert.src}
              className="w-5 h-5 mt-0.5 shrink-0"
            />
            <p>
              Следуя плану на 3 месяца и более, люди получают
              в 2 раза лучший результат, чем за 1 месяц
            </p>

          </div>
          <label className="flex items-center gap-2 text-sm text-neutral-400">
            <CheckboxWithLabel
              id="check-offer"
              label="Я согласен с офертой рекуррентных платежей и Политикой конфиденциальности"
              checked={isChecked}
              onChange={value => {
                setIsChecked(value)
                if (value) setShowError(false)
              }}
              error={showError}
            />
          </label>

          <button
            className="
              btn-blink
              text-black font-bold py-3 rounded-xl 
              max-w-[352px] cursor-pointer
            "
            onClick={handleBuy}
          >
            Купить
          </button>

          <p className="text-xs text-neutral-400">
            Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению.
            Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.
          </p>
        </div>
      </div>
      <Guarantee />
    </section>
  );
}