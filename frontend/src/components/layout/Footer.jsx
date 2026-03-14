import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-surface border-t border-border mt-auto">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="font-display text-2xl tracking-caps text-gold">
                            LUXE
                        </Link>
                        <p className="mt-4 text-text-muted text-sm leading-relaxed font-body">
                            Curating the finest luxury timepieces and fragrances for the discerning connoisseur.
                        </p>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="font-display text-sm tracking-caps uppercase text-gold mb-6">Collections</h4>
                        <ul className="space-y-3">
                            <FooterLink to="/watches">Watches</FooterLink>
                            <FooterLink to="/perfumes">Perfumes</FooterLink>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h4 className="font-display text-sm tracking-caps uppercase text-gold mb-6">Account</h4>
                        <ul className="space-y-3">
                            <FooterLink to="/account">My Account</FooterLink>
                            <FooterLink to="/orders">Order History</FooterLink>
                            <FooterLink to="/wishlist">Wishlist</FooterLink>
                            <FooterLink to="/cart">Shopping Bag</FooterLink>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-display text-sm tracking-caps uppercase text-gold mb-6">Contact</h4>
                        <ul className="space-y-3 text-text-muted text-sm font-body">
                            <li>concierge@luxe.com</li>
                            <li>+1 (800) LUXE-000</li>
                            <li className="pt-2">Mon – Sat: 10AM – 8PM</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-text-muted text-xs font-body tracking-wide">
                        © {new Date().getFullYear()} LUXE. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <span className="text-text-muted text-xs font-body tracking-wide hover:text-gold transition-colors cursor-pointer">Privacy</span>
                        <span className="text-text-muted text-xs font-body tracking-wide hover:text-gold transition-colors cursor-pointer">Terms</span>
                        <span className="text-text-muted text-xs font-body tracking-wide hover:text-gold transition-colors cursor-pointer">Shipping</span>
                    </div>
                </div>

                {/* Credit */}
                <p className="text-center text-text-muted text-[10px] font-body tracking-[0.2em] uppercase mt-6">
                    Made by <span className="text-gold">Sagnik</span>
                </p>
            </div>
        </footer>
    )
}

function FooterLink({ to, children }) {
    return (
        <li>
            <Link to={to} className="text-text-muted text-sm font-body hover:text-gold transition-colors">
                {children}
            </Link>
        </li>
    )
}
