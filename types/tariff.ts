export type Tariff = {
    id: string,
    period: string,
    price: number,
    full_price: number,
    is_best: boolean,
    text: string
}

export type SelectedTariffKey = {
  type: 'best' | 'regular'
  index: number
}