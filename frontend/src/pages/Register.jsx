import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../context/AuthContext'

export default function Register() {
    const { signUp } = useAuth()
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [emailSent, setEmailSent] = useState(false)

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        if (form.password !== form.confirm) {
            setError('Passwords do not match')
            return
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }
        setLoading(true)
        const { data, error: err } = await signUp(form.email, form.password, { full_name: form.name })
        setLoading(false)
        if (err) {
            setError(err.message)
        } else if (data?.user?.identities?.length === 0) {
            setError('An account with this email already exists.')
        } else {
            // Email confirmation required
            setEmailSent(true)
        }
    }

    // Success state — email verification sent
    if (emailSent) {
        return (
            <>
                <Helmet>
                    <title>Verify Your Email — LUXE</title>
                </Helmet>

                <section className="pt-28 pb-24 min-h-screen flex items-center">
                    <div className="max-w-md mx-auto w-full px-6 text-center">
                        {/* Email icon */}
                        <div className="w-20 h-20 mx-auto mb-6 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center">
                            <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>

                        <h1 className="font-display text-2xl md:text-3xl">Check Your Email</h1>
                        <p className="mt-4 text-text-muted font-body text-sm leading-relaxed">
                            We&apos;ve sent a verification link to
                        </p>
                        <p className="mt-2 text-gold font-body font-medium">{form.email}</p>
                        <p className="mt-4 text-text-muted font-body text-sm leading-relaxed">
                            Click the link in the email to verify your account and start shopping on LUXE.
                        </p>

                        <div className="mt-8 bg-card border border-border p-4">
                            <p className="text-text-muted font-body text-xs">
                                Didn&apos;t receive the email? Check your spam folder or{' '}
                                <button
                                    onClick={() => setEmailSent(false)}
                                    className="text-gold hover:text-gold-light transition-colors underline"
                                >
                                    try again
                                </button>
                            </p>
                        </div>

                        <Link
                            to="/login"
                            className="mt-8 inline-block text-gold font-body text-sm hover:text-gold-light transition-colors tracking-caps uppercase"
                        >
                            ← Back to Sign In
                        </Link>
                    </div>
                </section>
            </>
        )
    }

    return (
        <>
            <Helmet>
                <title>Create Account — LUXE</title>
            </Helmet>

            <section className="pt-28 pb-24 min-h-screen flex items-center">
                <div className="max-w-md mx-auto w-full px-6">
                    <div className="text-center mb-10">
                        <h1 className="font-display text-3xl md:text-4xl">Create Account</h1>
                        <p className="mt-3 text-text-muted font-body">Join the LUXE experience</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="bg-red-900/20 border border-red-800/30 text-red-300 text-sm font-body px-4 py-3">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-text-muted text-xs font-body tracking-caps uppercase mb-2">Confirm Password</label>
                            <input
                                type="password"
                                name="confirm"
                                value={form.confirm}
                                onChange={handleChange}
                                required
                                className="w-full bg-bg border border-border px-4 py-3 text-text font-body text-sm focus:border-gold focus:outline-none transition-colors"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                        <p className="text-center text-text-muted font-body text-[10px] leading-relaxed">
                            By creating an account, you agree to our Terms of Service and Privacy Policy.
                            A verification email will be sent to confirm your address.
                        </p>
                    </form>

                    <p className="mt-8 text-center text-text-muted font-body text-sm">
                        Already have an account?{' '}
                        <Link to="/login" className="text-gold hover:text-gold-light transition-colors">
                            Sign In
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}
