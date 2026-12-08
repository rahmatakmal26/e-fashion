import { Voucher } from '../types'

export const VOUCHERS: Voucher[] = [
  {
    code: 'LOKAMART15',
    title: 'Diskon 15% Semua Kategori',
    description: 'Potongan 15% hingga Rp150.000 dengan min. belanja Rp200.000',
    type: 'percent',
    value: 15,
    maxDiscount: 150000,
    minPurchase: 200000,
  },
  {
    code: 'ONGKIRFREE',
    title: 'Gratis Ongkir Ekstra',
    description: 'Potongan ongkos kirim hingga Rp25.000, min. belanja Rp100.000',
    type: 'shipping',
    value: 25000,
    minPurchase: 100000,
  },
  {
    code: 'NEWUSER50',
    title: 'Potongan Langsung Rp50.000',
    description: 'Hemat Rp50.000 langsung untuk total belanja min. Rp300.000',
    type: 'fixed',
    value: 50000,
    minPurchase: 300000,
  },
]
