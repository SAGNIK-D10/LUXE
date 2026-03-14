import { Helmet } from 'react-helmet-async'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Account() {
    const { user, signOut, loading } = useAuth()
    const navigate = useNavigate()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    if (!user) {
        return (
            <section className="pt-28 pb-24">
                <div className="max-w-md mx-auto px-6 text-center py-20">
                    <h1 className="font-display text-3xl">Sign In Required</h1>
                    <p className="mt-4 text-text-muted font-body">Please sign in to view your account.</p>
                    <Link
                        to="/login"
                        className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                    >
                        Sign In
                    </Link>
                </div>
            </section>
        )
    }

    const handleSignOut = async () => {
        await signOut()
        navigate('/')
    }

    return (
        <>
            <Helmet>
                <title>My Account — LUXE</title>
            </Helmet>

            <section className="pt-28 pb-24">
                <div className="max-w-3xl mx-auto px-6 lg:px-8">
                    <h1 className="font-display text-3xl md:text-4xl">My Account</h1>

                    <div className="mt-10 bg-card border border-border p-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-gold/10 border border-gold rounded-full flex items-center justify-center">
                                <span className="font-display text-gold text-xl">
                                    {user.email?.[0]?.toUpperCase() || 'U'}
                                </span>
                            </div>
                            <div>
                                <p className="font-display text-lg">{user.user_metadata?.name || 'Valued Member'}</p>
                                <p className="text-text-muted font-body text-sm">{user.email}</p>
                            </div>
                        </div>

                        <div className="border-t border-border pt-6 grid sm:grid-cols-2 gap-4">
                            <Link
                                to="/orders"
                                className="p-4 border border-border hover:border-gold/30 transition-colors group"
                            >
                                <p className="font-display text-sm tracking-caps group-hover:text-gold transition-colors">Order History</p>
                                <p className="text-text-muted font-body text-sm mt-1">View your past orders</p>
                            </Link>
                            <Link
                                to="/wishlist"
                                className="p-4 border border-border hover:border-gold/30 transition-colors group"
                            >
                                <p className="font-display text-sm tracking-caps group-hover:text-gold transition-colors">Wishlist</p>
                                <p className="text-text-muted font-body text-sm mt-1">Your saved items</p>
                            </Link>
                        </div>
                    </div>

                    <button
                        onClick={handleSignOut}
                        className="mt-6 text-text-muted font-body text-sm hover:text-gold transition-colors tracking-caps uppercase"
                    >
                        Sign Out
                    </button>
                </div>
            </section>
        </>
    )
}
