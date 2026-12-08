import { PaymentMethod, ShippingOption } from '../types'

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'reguler',
    name: 'Reguler (JNE / J&T)',
    courier: 'JNE / J&T Express',
    eta: 'Estimasi tiba 2–4 hari kerja',
    price: 18000,
  },
  {
    id: 'express',
    name: 'Express (SiCepat BEST)',
    courier: 'SiCepat BEST',
    eta: 'Estimasi tiba 1–2 hari kerja',
    price: 32000,
  },
  {
    id: 'sameday',
    name: 'Same Day (GoSend / Grab)',
    courier: 'GoSend / GrabExpress',
    eta: 'Tiba hari ini sebelum pukul 21.00',
    price: 45000,
  },
]

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'bca-va',
    group: 'Virtual Account',
    name: 'BCA Virtual Account',
    code: 'BCA',
    description: 'Verifikasi otomatis tanpa perlu unggah bukti transfer',
  },
  {
    id: 'mandiri-va',
    group: 'Virtual Account',
    name: 'Mandiri Virtual Account',
    code: 'MANDIRI',
    description: 'Bayar mudah lewat Livin’ by Mandiri atau ATM Mandiri',
  },
  {
    id: 'bni-va',
    group: 'Virtual Account',
    name: 'BNI Virtual Account',
    code: 'BNI',
    description: 'Mendukung BNI Mobile Banking dan transfer antarbank',
  },
  {
    id: 'bri-va',
    group: 'Virtual Account',
    name: 'BRI Virtual Account (BRIVA)',
    code: 'BRI',
    description: 'Pembayaran instan melalui BRImo atau ATM BRI',
  },
  {
    id: 'qris',
    group: 'E-Wallet & QRIS',
    name: 'QRIS (Semua E-Wallet & Bank)',
    code: 'QRIS',
    description: 'Scan sekali lewat BCA, GoPay, OVO, DANA, atau ShopeePay',
  },
  {
    id: 'gopay',
    group: 'E-Wallet & QRIS',
    name: 'GoPay',
    code: 'GOPAY',
    description: 'Bayar langsung dengan saldo GoPay atau GoPayLater',
  },
  {
    id: 'ovo',
    group: 'E-Wallet & QRIS',
    name: 'OVO',
    code: 'OVO',
    description: 'Konfirmasi instan lewat notifikasi aplikasi OVO',
  },
  {
    id: 'dana',
    group: 'E-Wallet & QRIS',
    name: 'DANA',
    code: 'DANA',
    description: 'Transaksi cepat dan aman dengan saldo DANA',
  },
  {
    id: 'cod',
    group: 'COD',
    name: 'Bayar di Tempat (COD)',
    code: 'COD',
    description: 'Bayar tunai ke kurir saat paket tiba (maks. Rp2.000.000)',
  },
]
