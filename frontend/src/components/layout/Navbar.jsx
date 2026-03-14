import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const { count } = useCart()
    const { items: wishlistItems } = useWishlist()
    const { user, signOut } = useAuth()
    const { isDark, toggleTheme } = useTheme()
    const location = useLocation()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        setMenuOpen(false)
    }, [location])

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-bg/95 backdrop-blur-md border-b border-border/50 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <span className="font-display text-2xl tracking-[0.3em] text-gold group-hover:text-gold-light transition-colors">
                            LUXE
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-10">
                        <NavLink to="/watches">Watches</NavLink>
                        <NavLink to="/perfumes">Perfumes</NavLink>
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/wishlist" className="relative text-text-muted hover:text-gold transition-colors group">
                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            {wishlistItems.length > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-gold text-bg text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-body animate-[scale-in_0.3s_ease]">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="relative text-text-muted hover:text-gold transition-colors group">
                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {count > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-gold text-bg text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-body animate-[scale-in_0.3s_ease]">
                                    {count}
                                </span>
                            )}
                        </Link>
                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="text-text-muted hover:text-gold transition-all duration-300 p-1"
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {isDark ? (
                                <svg className="w-[17px] h-[17px] theme-toggle-animate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg className="w-[17px] h-[17px] theme-toggle-animate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                        <div className="w-px h-5 bg-border" />
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link to="/account" className="text-text-muted hover:text-gold transition-colors text-xs tracking-[0.2em] uppercase font-body">
                                    Account
                                </Link>
                                <button
                                    onClick={signOut}
                                    className="text-text-muted hover:text-gold transition-colors text-xs tracking-[0.2em] uppercase font-body"
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="text-xs tracking-[0.2em] uppercase font-body text-bg bg-gold hover:bg-gold-light px-5 py-2 transition-all hover:shadow-gold"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center gap-3">
                        <Link to="/wishlist" className="relative text-text-muted">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            {wishlistItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gold text-bg text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="relative text-text-muted">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {count > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gold text-bg text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                    {count}
                                </span>
                            )}
                        </Link>
                        {/* Theme Toggle (Mobile) */}
                        <button
                            onClick={toggleTheme}
                            className="text-text-muted hover:text-gold transition-colors p-0.5"
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {isDark ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                        <button
                            className="text-text-muted hover:text-gold transition-colors"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden bg-surface/98 backdrop-blur-md border-t border-border animate-fade-in">
                    <div className="px-6 py-6 flex flex-col gap-1">
                        {[
                            { to: '/watches', label: 'Watches' },
                            { to: '/perfumes', label: 'Perfumes' },
                            { to: '/wishlist', label: `Wishlist${wishlistItems.length > 0 ? ` (${wishlistItems.length})` : ''}` },
                            { to: '/cart', label: `Shopping Bag${count > 0 ? ` (${count})` : ''}` },
                        ].map(({ to, label }) => (
                            <Link
                                key={to}
                                to={to}
                                className="text-text-muted hover:text-gold transition-colors tracking-[0.15em] uppercase text-xs font-body py-3 border-b border-border/30"
                            >
                                {label}
                            </Link>
                        ))}
                        {user ? (
                            <>
                                <Link to="/account" className="text-text-muted hover:text-gold transition-colors tracking-[0.15em] uppercase text-xs font-body py-3 border-b border-border/30">
                                    Account
                                </Link>
                                <button onClick={signOut} className="text-left text-text-muted hover:text-gold transition-colors tracking-[0.15em] uppercase text-xs font-body py-3">
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="mt-3 text-center bg-gold text-bg tracking-[0.15em] uppercase text-xs font-body py-3.5 hover:bg-gold-light transition-colors">
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}

function NavLink({ to, children }) {
    const location = useLocation()
    const active = location.pathname === to
    return (
        <Link
            to={to}
            className={`text-xs tracking-[0.2em] uppercase font-body transition-colors relative group ${active ? 'text-gold' : 'text-text-muted hover:text-gold'
                }`}
        >
            {children}
            <span
                className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
            />
        </Link>
    )
}
