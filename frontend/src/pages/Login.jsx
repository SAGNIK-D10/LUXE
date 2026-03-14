import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../context/AuthContext'

export default function Login() {
    const { signIn } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        const { error: err } = await signIn(email, password)
        setLoading(false)
        if (err) {
            setError(err.message)
        } else {
            navigate('/account')
        }
    }

    return (
        <>
            <Helmet>
                <title>Sign In — LUXE</title>
            </Helmet>

            <section className="pt-28 pb-24 min-h-screen flex items-center">
                <div className="max-w-md mx-auto w-full px-6">
                    <div className="text-center mb-10">
                        <h1 className="font-display text-3xl md:text-4xl">Welcome Back</h1>
                        <p className="mt-3 text-text-muted font-body">Sign in to your LUXE account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="bg-red-900/20 border border-red-800/30 text-red-300 text-sm font-body px-4 py-3">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-text-muted font-body text-sm">
                        Don&apos;t have an account?{' '}
                        <Link to="/register" className="text-gold hover:text-gold-light transition-colors">
                            Create Account
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}
