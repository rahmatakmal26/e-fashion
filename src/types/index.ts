export type CategoryId =
  | 'atasan'
  | 'outerwear'
  | 'bawahan'
  | 'sepatu'
  | 'tas'
  | 'aksesoris'

export interface Category {
  id: CategoryId
  name: string
  slug: string
  description: string
  iconName: string
}

export interface ProductVariant {
  label: string
  options: string[]
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  date: string
  comment: string
  variant: string
}

export interface Product {
  id: string
  slug: string
  name: string
  category: CategoryId
  brand: string
  storeName: string
  storeCity: string
  isOfficialStore: boolean
  price: number
  originalPrice?: number
  isFlashSale?: boolean
  flashSaleSoldPercent?: number
  stock: number
  rating: number
  reviewCount: number
  soldCount: number
  freeShipping: boolean
  image: string
  galleryColors?: string[]
  description: string
  specs: Record<string, string>
  variants: ProductVariant[]
  reviews: ProductReview[]
}

export interface CartItem {
  key: string
  productId: string
  quantity: number
  selectedVariants: Record<string, string>
  note?: string
  selected: boolean
}

export interface Voucher {
  code: string
  title: string
  description: string
  type: 'percent' | 'fixed' | 'shipping'
  value: number
  maxDiscount?: number
  minPurchase: number
}

export interface Address {
  id: string
  label: string
  recipientName: string
  phone: string
  street: string
  district: string
  city: string
  postalCode: string
  isDefault: boolean
}

export interface ShippingOption {
  id: string
  name: string
  courier: string
  eta: string
  price: number
}

export interface PaymentMethod {
  id: string
  group: 'Virtual Account' | 'E-Wallet & QRIS' | 'COD'
  name: string
  code: string
  description: string
}

export type OrderStatus =
  | 'Menunggu Pembayaran'
  | 'Diproses'
  | 'Dikirim'
  | 'Selesai'

export interface OrderItemSnapshot {
  productId: string
  slug: string
  name: string
  image: string
  price: number
  quantity: number
  selectedVariants: Record<string, string>
  note?: string
  storeName: string
}

export interface OrderTrackingStep {
  title: string
  time: string
  completed: boolean
}

export interface Order {
  id: string
  invoiceNumber: string
  createdAt: string
  status: OrderStatus
  items: OrderItemSnapshot[]
  address: Address
  shipping: ShippingOption
  paymentMethod: PaymentMethod
  subtotal: number
  shippingCost: number
  shippingDiscount: number
  insuranceCost: number
  voucherCode?: string
  voucherDiscount: number
  serviceFee: number
  total: number
  trackingSteps: OrderTrackingStep[]
}

export interface UserProfile {
  name: string
  email: string
  phone: string
  avatarInitials: string
  isLoggedIn: boolean
}
