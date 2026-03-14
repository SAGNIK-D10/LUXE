import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { QRCodeSVG } from 'qrcode.react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { supabase, supabaseConfigured } from '../lib/supabase'
import { formatPrice } from '../data/products'

const UPI_ID = 'sagnikd257@oksbi'
const UPI_NAME = 'Sagnik Das'

export default function Checkout() {
    const { items, total, clearCart } = useCart()
    const { user } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: '', email: '', phone: '',
        address: '', city: '', state: '', zip: '', country: 'India',
    })
    const [processing, setProcessing] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState('upi')
    const [showQR, setShowQR] = useState(false)

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const upiLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${total}&cu=INR&tn=${encodeURIComponent('LUXE Order Payment')}`

    const handleSubmit = (e) => {
        e.preventDefault()
        if (paymentMethod === 'upi') {
            setShowQR(true)
        } else {
            processOrder()
        }
    }

    const processOrder = async () => {
        setProcessing(true)
        const orderId = 'LUXE-' + Date.now().toString(36).toUpperCase()

        // Save order to Supabase
        if (supabaseConfigured && supabase) {
            try {
                await supabase.from('orders').insert({
                    user_id: user?.id || null,
                    order_number: orderId,
                    status: 'confirmed',
                    total,
                    payment_method: paymentMethod,
                    shipping_name: form.name,
                    shipping_email: form.email,
                    shipping_phone: form.phone,
                    shipping_address: form.address,
                    shipping_city: form.city,
                    shipping_state: form.state,
                    shipping_zip: form.zip,
                    shipping_country: form.country,
                    items: items.map(i => ({
                        id: i.id,
                        name: i.name,
                        slug: i.slug,
                        price: i.price,
                        qty: i.qty,
                        image: i.image,
                        brand: i.brand,
                    })),
                })
            } catch (err) {
                console.error('Failed to save order:', err)
            }
        }

        clearCart()
        navigate(`/order-confirmation/${orderId}`)
    }

    if (items.length === 0) {
        return (
            <section className="pt-24 sm:pt-28 pb-24">
                <div className="max-w-3xl mx-auto px-6 text-center py-20">
                    <h1 className="font-display text-2xl sm:text-3xl">Your bag is empty</h1>
                    <p className="mt-4 text-text-muted font-body text-sm">Add some items before checking out.</p>
                    <Link to="/" className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors">
                        Continue Shopping
                    </Link>
                </div>
            </section>
        )
    }

    // UPI QR Modal
    if (showQR) {
        return (
            <>
                <Helmet>
                    <title>Pay with UPI — LUXE</title>
                </Helmet>
                <section className="pt-24 sm:pt-28 pb-24">
                    <div className="max-w-lg mx-auto px-6">
                        {/* Progress */}
                        <div className="flex items-center justify-center gap-3 mb-8 sm:mb-12 text-xs font-body tracking-wide">
                            <Link to="/cart" className="text-text-muted hover:text-gold transition-colors">BAG</Link>
                            <span className="w-6 h-px bg-gold" />
                            <span className="text-text-muted">CHECKOUT</span>
                            <span className="w-6 h-px bg-gold" />
                            <span className="text-gold">PAYMENT</span>
                        </div>

                        <div className="bg-card border border-border p-6 sm:p-8 text-center">
                            {/* UPI Header */}
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                </svg>
                                <h2 className="font-display text-lg sm:text-xl">Pay with UPI</h2>
                            </div>
                            <p className="text-text-muted font-body text-xs sm:text-sm mb-6">
                                Scan the QR code below with any UPI app
                            </p>

                            {/* Amount */}
                            <div className="bg-bg border border-border px-4 py-3 mb-6 inline-block">
                                <p className="text-text-muted font-body text-[10px] tracking-[0.2em] uppercase">Amount to Pay</p>
                                <p className="text-gold font-display text-2xl sm:text-3xl mt-1">{formatPrice(total)}</p>
                            </div>

                            {/* QR Code */}
                            <div className="bg-white p-4 sm:p-6 inline-block rounded-lg mx-auto mb-4">
                                <QRCodeSVG
                                    value={upiLink}
                                    size={200}
                                    level="H"
                                    includeMargin={false}
                                    bgColor="#ffffff"
                                    fgColor="#000000"
                                />
                            </div>

                            {/* UPI Details */}
                            <div className="mb-6">
                                <p className="font-body text-sm text-text">
                                    <span className="text-text-muted">UPI ID: </span>
                                    <span className="text-gold font-medium">{UPI_ID}</span>
                                </p>
                                <p className="font-body text-xs text-text-muted mt-1">
                                    Payee: {UPI_NAME}
                                </p>
                            </div>

                            {/* Supported Apps */}
                            <div className="flex items-center justify-center gap-3 mb-6 flex-wrap">
                                {['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                                    <span key={app} className="text-[10px] sm:text-xs font-body text-text-muted border border-border px-2.5 py-1 rounded-full">
                                        {app}
                                    </span>
                                ))}
                            </div>

                            <div className="w-full h-px bg-border my-6" />

                            {/* Actions */}
                            <div className="space-y-3">
                                <button
                                    onClick={processOrder}
                                    disabled={processing}
                                    className="w-full py-3.5 bg-gold text-bg font-body text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                                            Processing...
                                        </span>
                                    ) : (
                                        "I've Completed the Payment"
                                    )}
                                </button>
                                <button
                                    onClick={() => setShowQR(false)}
                                    className="w-full py-3 border border-border text-text-muted font-body text-xs tracking-[0.15em] uppercase hover:border-gold/30 hover:text-text transition-all"
                                >
                                    ← Back to Checkout
                                </button>
                            </div>

                            {/* Security Note */}
                            <div className="mt-6 flex items-center justify-center gap-2 text-text-muted">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span className="text-[10px] font-body tracking-wide">Secure UPI Payment • Powered by NPCI</span>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        )
    }

    return (
        <>
            <Helmet>
                <title>Checkout — LUXE</title>
            </Helmet>

            <section className="pt-24 sm:pt-28 pb-24">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    {/* Progress */}
                    <div className="flex items-center justify-center gap-3 mb-8 sm:mb-12 text-xs font-body tracking-wide">
                        <Link to="/cart" className="text-text-muted hover:text-gold transition-colors">BAG</Link>
                        <span className="w-6 h-px bg-gold" />
                        <span className="text-gold">CHECKOUT</span>
                        <span className="w-6 h-px bg-border" />
                        <span className="text-text-muted">PAYMENT</span>
                    </div>

                    <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6 sm:gap-10">
                        {/* Form */}
                        <div className="lg:col-span-2 space-y-8 sm:space-y-10">
                            <div>
                                <h3 className="font-display text-sm sm:text-base tracking-caps flex items-center gap-3 mb-5 sm:mb-6">
                                    <span className="w-6 h-6 bg-gold text-bg text-xs flex items-center justify-center font-body">1</span>
                                    Contact Information
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <InputField label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                                    <InputField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
                                    <InputField label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91" className="sm:col-span-2" />
                                </div>
                            </div>

                            <div>
                                <h3 className="font-display text-sm sm:text-base tracking-caps flex items-center gap-3 mb-5 sm:mb-6">
                                    <span className="w-6 h-6 bg-gold text-bg text-xs flex items-center justify-center font-body">2</span>
                                    Shipping Address
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <InputField label="Address" name="address" value={form.address} onChange={handleChange} required className="sm:col-span-2" />
                                    <InputField label="City" name="city" value={form.city} onChange={handleChange} required />
                                    <InputField label="State" name="state" value={form.state} onChange={handleChange} required />
                                    <InputField label="PIN Code" name="zip" value={form.zip} onChange={handleChange} required />
                                    <InputField label="Country" name="country" value={form.country} onChange={handleChange} required />
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div>
                                <h3 className="font-display text-sm sm:text-base tracking-caps flex items-center gap-3 mb-5 sm:mb-6">
                                    <span className="w-6 h-6 bg-gold text-bg text-xs flex items-center justify-center font-body">3</span>
                                    Payment Method
                                </h3>
                                <div className="space-y-3">
                                    {/* UPI Option */}
                                    <label
                                        className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === 'upi'
                                            ? 'border-gold bg-gold/5'
                                            : 'border-border hover:border-gold/30'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="upi"
                                            checked={paymentMethod === 'upi'}
                                            onChange={() => setPaymentMethod('upi')}
                                            className="sr-only"
                                        />
                                        <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${paymentMethod === 'upi' ? 'border-gold' : 'border-border'
                                            }`}>
                                            {paymentMethod === 'upi' && <span className="w-2 h-2 rounded-full bg-gold" />}
                                        </span>
                                        <div className="flex-1">
                                            <p className="font-body text-sm text-text">UPI Payment</p>
                                            <p className="font-body text-[10px] text-text-muted mt-0.5">
                                                Pay via Google Pay, PhonePe, Paytm, or any UPI app
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5 flex-shrink-0">
                                            <span className="text-[9px] font-body text-text-muted border border-border px-1.5 py-0.5 rounded">GPay</span>
                                            <span className="text-[9px] font-body text-text-muted border border-border px-1.5 py-0.5 rounded">PhonePe</span>
                                            <span className="text-[9px] font-body text-text-muted border border-border px-1.5 py-0.5 rounded">Paytm</span>
                                        </div>
                                    </label>

                                    {/* COD Option */}
                                    <label
                                        className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === 'cod'
                                            ? 'border-gold bg-gold/5'
                                            : 'border-border hover:border-gold/30'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="cod"
                                            checked={paymentMethod === 'cod'}
                                            onChange={() => setPaymentMethod('cod')}
                                            className="sr-only"
                                        />
                                        <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${paymentMethod === 'cod' ? 'border-gold' : 'border-border'
                                            }`}>
                                            {paymentMethod === 'cod' && <span className="w-2 h-2 rounded-full bg-gold" />}
                                        </span>
                                        <div className="flex-1">
                                            <p className="font-body text-sm text-text">Cash on Delivery</p>
                                            <p className="font-body text-[10px] text-text-muted mt-0.5">
                                                Pay when your order arrives
                                            </p>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-card border border-border p-5 sm:p-6 sticky top-28">
                                <h3 className="font-display text-sm sm:text-base tracking-caps">Order Summary</h3>
                                <div className="w-8 h-px bg-gold/30 mt-3 mb-5" />
                                <div className="space-y-4 max-h-[240px] overflow-y-auto pr-2">
                                    {items.map(item => (
                                        <div key={item.id} className="flex items-center gap-3">
                                            <div className="w-12 h-12 product-img-wrap overflow-hidden flex-shrink-0 border border-border">
                                                <img src={item.image} alt="" className="w-full h-full object-contain p-1" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-body text-xs truncate">{item.name}</p>
                                                <p className="text-text-muted text-[10px] font-body">Qty: {item.qty}</p>
                                            </div>
                                            <p className="text-gold font-body text-xs flex-shrink-0">{formatPrice(item.price * item.qty)}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-border mt-5 pt-4 space-y-2 text-sm font-body">
                                    <div className="flex justify-between text-text-muted">
                                        <span>Subtotal</span>
                                        <span>{formatPrice(total)}</span>
                                    </div>
                                    <div className="flex justify-between text-text-muted">
                                        <span>Shipping</span>
                                        <span className="text-gold text-xs tracking-wide">FREE</span>
                                    </div>
                                    <div className="border-t border-border pt-3 flex justify-between items-baseline">
                                        <span className="font-display text-sm tracking-caps">Total</span>
                                        <span className="text-gold font-display text-lg sm:text-xl">{formatPrice(total)}</span>
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-6 w-full py-3.5 bg-gold text-bg font-body text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase hover:bg-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                                            Processing...
                                        </span>
                                    ) : paymentMethod === 'upi' ? (
                                        `Pay ${formatPrice(total)} via UPI`
                                    ) : (
                                        'Place Order (COD)'
                                    )}
                                </button>
                                <div className="mt-4 flex items-center justify-center gap-2 text-text-muted">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    <span className="text-[10px] font-body tracking-wide">Secure checkout</span>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </>
    )
}

function InputField({ label, className = '', ...props }) {
    return (
        <div className={className}>
            <label className="block text-text-muted text-[10px] font-body tracking-[0.2em] uppercase mb-2">{label}</label>
            <input
                {...props}
                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors placeholder:text-text-muted/40"
            />
        </div>
    )
}
