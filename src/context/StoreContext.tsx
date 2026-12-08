import React, { createContext, useContext, useEffect, useState } from 'react'
import { INITIAL_PRODUCTS } from '../data/products'
import { PAYMENT_METHODS, SHIPPING_OPTIONS } from '../data/checkoutOptions'
import {
  Address,
  CartItem,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductReview,
  ShippingOption,
  UserProfile,
} from '../types'
import { buildCartItemKey } from '../utils/format'
import { useLanguage } from './LanguageContext'

interface ToastState {
  id: number
  message: string
  type: 'success' | 'info' | 'error'
}

interface PersistedStoreState {
  products: Product[]
  cart: CartItem[]
  wishlist: string[]
  addresses: Address[]
  orders: Order[]
  user: UserProfile
  appliedVoucherCode: string
}

const STORAGE_KEY = 'lokamart_fashion_v3'

const VALID_FASHION_CATEGORIES = new Set([
  'atasan',
  'outerwear',
  'bawahan',
  'sepatu',
  'tas',
  'aksesoris',
])

const INITIAL_USER: UserProfile = {
  name: 'Budi Santoso',
  email: 'budi.santoso@email.com',
  phone: '0812-3456-7890',
  avatarInitials: 'BS',
  isLoggedIn: true,
}

const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Rumah',
    recipientName: 'Budi Santoso',
    phone: '0812-3456-7890',
    street: 'Jl. Kemang Raya No. 48, Bangka',
    district: 'Mampang Prapatan',
    city: 'Jakarta Selatan',
    postalCode: '12730',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Kantor',
    recipientName: 'Budi Santoso (Divisi IT)',
    phone: '0812-3456-7890',
    street: 'Jl. Jend. Sudirman Kav. 52-53, Senayan',
    district: 'Kebayoran Baru',
    city: 'Jakarta Pusat',
    postalCode: '12190',
    isDefault: false,
  },
]

const INITIAL_CART: CartItem[] = [
  {
    key: buildCartItemKey('prod-1', { Warna: 'Olive Charcoal', Ukuran: 'L' }),
    productId: 'prod-1',
    quantity: 1,
    selectedVariants: { Warna: 'Olive Charcoal', Ukuran: 'L' },
    selected: true,
  },
  {
    key: buildCartItemKey('prod-3', { Warna: 'Off White', Ukuran: 'M' }),
    productId: 'prod-3',
    quantity: 1,
    selectedVariants: { Warna: 'Off White', Ukuran: 'M' },
    selected: true,
  },
]

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-demo-1',
    invoiceNumber: 'INV/20261205/LM/00391',
    createdAt: '05 Des 2026, 14:22 WIB',
    status: 'Dikirim',
    items: [
      {
        productId: 'prod-7',
        slug: 'velox-aerorun-sneakers-mesh-minimalist-unisex',
        name: 'Velox AeroRun Sneakers Mesh Minimalist Unisex Ultra Ringan',
        image: '/images/products/sneakers.jpg',
        price: 679000,
        quantity: 1,
        selectedVariants: { Warna: 'White Emerald', 'Ukuran EU': '42' },
        storeName: 'Velox Footwear Official',
      },
    ],
    address: INITIAL_ADDRESSES[0],
    shipping: SHIPPING_OPTIONS[1],
    paymentMethod: PAYMENT_METHODS[0],
    subtotal: 679000,
    shippingCost: 19000,
    shippingDiscount: 19000,
    insuranceCost: 3500,
    voucherCode: 'LOKAMART15',
    voucherDiscount: 101850,
    serviceFee: 2000,
    total: 582650,
    trackingSteps: [
      { title: 'Pesanan dibuat & pembayaran terverifikasi', time: '05 Des 2026, 14:25', completed: true },
      { title: 'Penjual mengemas pesanan', time: '05 Des 2026, 17:10', completed: true },
      { title: 'Paket diserahkan ke kurir JNE', time: '06 Des 2026, 09:40', completed: true },
      { title: 'Dalam perjalanan menuju alamat tujuan', time: '07 Des 2026, 08:15', completed: true },
      { title: 'Pesanan diterima pembeli', time: 'Menunggu konfirmasi', completed: false },
    ],
  },
  {
    id: 'ord-demo-2',
    invoiceNumber: 'INV/20261128/LM/00214',
    createdAt: '28 Nov 2026, 10:05 WIB',
    status: 'Selesai',
    items: [
      {
        productId: 'prod-9',
        slug: 'nomadpack-tas-ransel-commuter-minimalist-waterproof',
        name: 'NomadPack Tas Ransel Commuter Minimalist Water-Repellent 22L',
        image: '/images/products/backpack.jpg',
        price: 499000,
        quantity: 1,
        selectedVariants: { Warna: 'Charcoal Grey' },
        storeName: 'NomadPack Official Store',
      },
    ],
    address: INITIAL_ADDRESSES[1],
    shipping: SHIPPING_OPTIONS[0],
    paymentMethod: PAYMENT_METHODS[4],
    subtotal: 499000,
    shippingCost: 18000,
    shippingDiscount: 18000,
    insuranceCost: 0,
    voucherDiscount: 0,
    serviceFee: 2000,
    total: 501000,
    trackingSteps: [
      { title: 'Pesanan dibuat & pembayaran terverifikasi', time: '28 Nov 2026, 10:06', completed: true },
      { title: 'Penjual mengemas pesanan', time: '28 Nov 2026, 13:20', completed: true },
      { title: 'Paket dikirim oleh J&T Express', time: '28 Nov 2026, 18:45', completed: true },
      { title: 'Paket tiba di Jakarta Pusat', time: '30 Nov 2026, 11:12', completed: true },
      { title: 'Pesanan selesai & diterima Budi Santoso', time: '30 Nov 2026, 14:00', completed: true },
    ],
  },
]

function getDefaultState(): PersistedStoreState {
  return {
    products: INITIAL_PRODUCTS,
    cart: INITIAL_CART,
    wishlist: ['prod-5', 'prod-7'],
    addresses: INITIAL_ADDRESSES,
    orders: INITIAL_ORDERS,
    user: INITIAL_USER,
    appliedVoucherCode: '',
  }
}

function loadState(): PersistedStoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultState()
    const parsed = JSON.parse(raw) as Partial<PersistedStoreState>
    const def = getDefaultState()
    const isFashionCatalogValid =
      Array.isArray(parsed.products) &&
      parsed.products.length > 0 &&
      parsed.products[0]?.slug === INITIAL_PRODUCTS[0].slug &&
      parsed.products.every((p) => VALID_FASHION_CATEGORIES.has(p.category))

    if (!isFashionCatalogValid) {
      return def
    }

    const latestImageById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p.image]))

    return {
      products: parsed.products!.map((p) => ({
        ...p,
        image: latestImageById.get(p.id) ?? p.image,
      })),
      cart: Array.isArray(parsed.cart) ? parsed.cart : def.cart,
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : def.wishlist,
      addresses: parsed.addresses && parsed.addresses.length > 0 ? parsed.addresses : def.addresses,
      orders: Array.isArray(parsed.orders)
        ? parsed.orders.map((order) => ({
            ...order,
            items: Array.isArray(order.items)
              ? order.items.map((item) => ({
                  ...item,
                  image: latestImageById.get(item.productId) ?? item.image,
                }))
              : [],
          }))
        : def.orders,
      user: parsed.user ? parsed.user : def.user,
      appliedVoucherCode: parsed.appliedVoucherCode ?? '',
    }
  } catch {
    return getDefaultState()
  }
}

interface CreateOrderInput {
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
}

interface StoreContextValue {
  products: Product[]
  cart: CartItem[]
  wishlist: string[]
  addresses: Address[]
  orders: Order[]
  user: UserProfile
  appliedVoucherCode: string
  setAppliedVoucherCode: (code: string) => void
  toast: ToastState | null
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void
  isCartDrawerOpen: boolean
  setCartDrawerOpen: (open: boolean) => void
  addToCart: (
    product: Product,
    selectedVariants?: Record<string, string>,
    quantity?: number,
    note?: string,
    openDrawer?: boolean
  ) => void
  buyNow: (
    product: Product,
    selectedVariants: Record<string, string>,
    quantity: number,
    note?: string
  ) => void
  updateCartQty: (key: string, quantity: number) => void
  removeFromCart: (key: string) => void
  removeSelectedCartItems: () => void
  toggleCartItemSelected: (key: string) => void
  toggleSelectAllCart: (selected: boolean) => void
  updateCartNote: (key: string, note: string) => void
  toggleWishlist: (productId: string) => void
  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void
  addAddress: (address: Omit<Address, 'id'>) => Address
  setDefaultAddress: (id: string) => void
  loginDemo: () => void
  loginWithCredentials: (name: string, email: string) => void
  logout: () => void
  updateProfile: (data: Pick<UserProfile, 'name' | 'email' | 'phone'>) => void
  createOrder: (input: CreateOrderInput) => Order
  advanceOrderStatus: (orderId: string, nextStatus: OrderStatus) => void
  reorderItems: (order: Order) => void
  resetDemoData: () => void
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'LM'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage()
  const [state, setState] = useState<PersistedStoreState>(loadState)
  const [toast, setToast] = useState<ToastState | null>(null)
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore storage quota errors
    }
  }, [state])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => {
      setToast(null)
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ id: Date.now(), message, type })
  }

  const getDefaultVariants = (product: Product): Record<string, string> => {
    const result: Record<string, string> = {}
    for (const v of product.variants) {
      if (v.options.length > 0) result[v.label] = v.options[0]
    }
    return result
  }

  const addToCart = (
    product: Product,
    selectedVariants?: Record<string, string>,
    quantity = 1,
    note?: string,
    openDrawer = true
  ) => {
    const variants = selectedVariants && Object.keys(selectedVariants).length > 0
      ? selectedVariants
      : getDefaultVariants(product)
    const key = buildCartItemKey(product.id, variants)

    setState((prev) => {
      const existing = prev.cart.find((c) => c.key === key)
      let nextCart: CartItem[]
      if (existing) {
        nextCart = prev.cart.map((c) =>
          c.key === key
            ? {
                ...c,
                quantity: Math.min(product.stock, c.quantity + quantity),
                selected: true,
                note: note ?? c.note,
              }
            : c
        )
      } else {
        nextCart = [
          {
            key,
            productId: product.id,
            quantity: Math.min(product.stock, quantity),
            selectedVariants: variants,
            note,
            selected: true,
          },
          ...prev.cart,
        ]
      }
      return { ...prev, cart: nextCart }
    })

    showToast(`"${product.name.slice(0, 34)}..." ${t.toasts.addedToCart}`)
    if (openDrawer) {
      setCartDrawerOpen(true)
    }
  }

  const buyNow = (
    product: Product,
    selectedVariants: Record<string, string>,
    quantity: number,
    note?: string
  ) => {
    const variants = Object.keys(selectedVariants).length > 0
      ? selectedVariants
      : getDefaultVariants(product)
    const key = buildCartItemKey(product.id, variants)

    setState((prev) => {
      const deselected = prev.cart.map((c) => ({ ...c, selected: false }))
      const existing = deselected.find((c) => c.key === key)
      let nextCart: CartItem[]
      if (existing) {
        nextCart = deselected.map((c) =>
          c.key === key
            ? { ...c, quantity: Math.min(product.stock, quantity), note: note ?? c.note, selected: true }
            : c
        )
      } else {
        nextCart = [
          {
            key,
            productId: product.id,
            quantity: Math.min(product.stock, quantity),
            selectedVariants: variants,
            note,
            selected: true,
          },
          ...deselected,
        ]
      }
      return { ...prev, cart: nextCart }
    })
  }

  const updateCartQty = (key: string, quantity: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.key === key ? { ...c, quantity: Math.max(1, quantity) } : c)),
    }))
  }

  const removeFromCart = (key: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.key !== key),
    }))
    showToast(t.toasts.removedFromCart, 'info')
  }

  const removeSelectedCartItems = () => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => !c.selected),
    }))
    showToast(t.toasts.removedSelectedFromCart, 'info')
  }

  const toggleCartItemSelected = (key: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => (c.key === key ? { ...c, selected: !c.selected } : c)),
    }))
  }

  const toggleSelectAllCart = (selected: boolean) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => ({ ...c, selected })),
    }))
  }

  const updateCartNote = (key: string, note: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => (c.key === key ? { ...c, note } : c)),
    }))
  }

  const toggleWishlist = (productId: string) => {
    const exists = state.wishlist.includes(productId)
    setState((prev) => ({
      ...prev,
      wishlist: exists
        ? prev.wishlist.filter((id) => id !== productId)
        : [productId, ...prev.wishlist],
    }))
    showToast(
      exists ? t.toasts.removedWishlist : t.toasts.addedWishlist,
      exists ? 'info' : 'success'
    )
  }

  const addProductReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date'>
  ) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: '08 Des 2026',
    }
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        if (p.id !== productId) return p
        const nextReviews = [newReview, ...p.reviews]
        const totalScore = p.rating * p.reviewCount + review.rating
        const nextCount = p.reviewCount + 1
        return {
          ...p,
          reviews: nextReviews,
          reviewCount: nextCount,
          rating: Number((totalScore / nextCount).toFixed(1)),
        }
      }),
    }))
    showToast(t.toasts.reviewSubmitted)
  }

  const addAddress = (address: Omit<Address, 'id'>): Address => {
    const created: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    }
    setState((prev) => {
      const base = created.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses
      return {
        ...prev,
        addresses: [created, ...base],
      }
    })
    showToast(t.toasts.addressSaved)
    return created
  }

  const setDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
    }))
    showToast(t.toasts.defaultAddressUpdated)
  }

  const loginDemo = () => {
    setState((prev) => ({
      ...prev,
      user: { ...INITIAL_USER, isLoggedIn: true },
    }))
    showToast(t.toasts.welcomeDemo)
  }

  const loginWithCredentials = (name: string, email: string) => {
    const cleanName = name.trim() || 'Pengguna LokaMart'
    setState((prev) => ({
      ...prev,
      user: {
        name: cleanName,
        email: email.trim(),
        phone: prev.user.phone || '0812-3456-7890',
        avatarInitials: getInitials(cleanName),
        isLoggedIn: true,
      },
    }))
    showToast(`${t.toasts.loggedInAs} ${cleanName}`)
  }

  const logout = () => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, isLoggedIn: false },
    }))
    showToast(t.toasts.loggedOut, 'info')
  }

  const updateProfile = (data: Pick<UserProfile, 'name' | 'email' | 'phone'>) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        ...data,
        avatarInitials: getInitials(data.name),
      },
    }))
    showToast(t.toasts.profileUpdated)
  }

  const setAppliedVoucherCode = (code: string) => {
    setState((prev) => ({ ...prev, appliedVoucherCode: code }))
  }

  const createOrder = (input: CreateOrderInput): Order => {
    const selectedCart = state.cart.filter((c) => c.selected)
    const items = selectedCart
      .map((ci) => {
        const prod = state.products.find((p) => p.id === ci.productId)
        if (!prod) return null
        return {
          productId: prod.id,
          slug: prod.slug,
          name: prod.name,
          image: prod.image,
          price: prod.price,
          quantity: ci.quantity,
          selectedVariants: ci.selectedVariants,
          note: ci.note,
          storeName: prod.storeName,
        }
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)

    const randomCode = String(Math.floor(10000 + Math.random() * 89999))
    const isCod = input.paymentMethod.id === 'cod'
    const initialStatus: OrderStatus = isCod ? 'Diproses' : 'Menunggu Pembayaran'

    const nowLabel = '08 Des 2026, ' + new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WIB'

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      invoiceNumber: `INV/20261208/LM/${randomCode}`,
      createdAt: nowLabel,
      status: initialStatus,
      items,
      address: input.address,
      shipping: input.shipping,
      paymentMethod: input.paymentMethod,
      subtotal: input.subtotal,
      shippingCost: input.shippingCost,
      shippingDiscount: input.shippingDiscount,
      insuranceCost: input.insuranceCost,
      voucherCode: input.voucherCode,
      voucherDiscount: input.voucherDiscount,
      serviceFee: input.serviceFee,
      total: input.total,
      trackingSteps: [
        {
          title: isCod
            ? 'Pesanan COD diterima & diteruskan ke penjual'
            : 'Pesanan dibuat, menunggu pembayaran',
          time: nowLabel,
          completed: true,
        },
        {
          title: 'Penjual mengemas pesanan',
          time: isCod ? 'Sedang diproses' : 'Menunggu pembayaran',
          completed: isCod,
        },
        {
          title: `Dikirim via ${input.shipping.courier}`,
          time: 'Menunggu proses',
          completed: false,
        },
        {
          title: 'Pesanan diterima pembeli',
          time: 'Menunggu pengiriman',
          completed: false,
        },
      ],
    }

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: prev.cart.filter((c) => !c.selected),
      appliedVoucherCode: '',
    }))

    return newOrder
  }

  const advanceOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    const timeStr =
      '08 Des 2026, ' +
      new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })

    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => {
        if (ord.id !== orderId) return ord
        const steps = [...ord.trackingSteps]
        if (nextStatus === 'Diproses') {
          steps[0] = { title: 'Pembayaran berhasil diverifikasi', time: timeStr, completed: true }
          steps[1] = { title: 'Penjual sedang mengemas pesanan', time: timeStr, completed: true }
        } else if (nextStatus === 'Dikirim') {
          steps[0] = { ...steps[0], completed: true }
          steps[1] = { ...steps[1], completed: true }
          steps[2] = {
            title: `Paket diserahkan ke kurir ${ord.shipping.courier}`,
            time: timeStr,
            completed: true,
          }
        } else if (nextStatus === 'Selesai') {
          steps.forEach((s, idx) => {
            steps[idx] = {
              ...s,
              completed: true,
              time: s.completed ? s.time : timeStr,
            }
          })
          steps[steps.length - 1] = {
            title: `Pesanan selesai & diterima oleh ${ord.address.recipientName}`,
            time: timeStr,
            completed: true,
          }
        }
        return { ...ord, status: nextStatus, trackingSteps: steps }
      }),
    }))

    const msgMap: Record<OrderStatus, string> = {
      'Menunggu Pembayaran': 'Menunggu pembayaran',
      Diproses: t.toasts.statusDiproses,
      Dikirim: t.toasts.statusDikirim,
      Selesai: t.toasts.statusSelesai,
    }
    showToast(msgMap[nextStatus])
  }

  const reorderItems = (order: Order) => {
    setState((prev) => {
      let nextCart = [...prev.cart]
      for (const item of order.items) {
        const prod = prev.products.find((p) => p.id === item.productId)
        if (!prod) continue
        const key = buildCartItemKey(prod.id, item.selectedVariants)
        const existingIdx = nextCart.findIndex((c) => c.key === key)
        if (existingIdx >= 0) {
          nextCart[existingIdx] = {
            ...nextCart[existingIdx],
            quantity: Math.min(prod.stock, nextCart[existingIdx].quantity + item.quantity),
            selected: true,
          }
        } else {
          nextCart.unshift({
            key,
            productId: prod.id,
            quantity: item.quantity,
            selectedVariants: item.selectedVariants,
            selected: true,
          })
        }
      }
      return { ...prev, cart: nextCart }
    })
    showToast(t.toasts.reordered)
    setCartDrawerOpen(true)
  }

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState(getDefaultState())
    showToast(t.toasts.demoReset, 'info')
  }

  return (
    <StoreContext.Provider
      value={{
        products: state.products,
        cart: state.cart,
        wishlist: state.wishlist,
        addresses: state.addresses,
        orders: state.orders,
        user: state.user,
        appliedVoucherCode: state.appliedVoucherCode,
        setAppliedVoucherCode,
        toast,
        showToast,
        isCartDrawerOpen,
        setCartDrawerOpen,
        addToCart,
        buyNow,
        updateCartQty,
        removeFromCart,
        removeSelectedCartItems,
        toggleCartItemSelected,
        toggleSelectAllCart,
        updateCartNote,
        toggleWishlist,
        addProductReview,
        addAddress,
        setDefaultAddress,
        loginDemo,
        loginWithCredentials,
        logout,
        updateProfile,
        createOrder,
        advanceOrderStatus,
        reorderItems,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider')
  }
  return ctx
}
