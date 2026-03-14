import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

export default function NotFound() {
    return (
        <>
            <Helmet>
                <title>Page Not Found — LUXE</title>
            </Helmet>

            <section className="min-h-screen flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <p className="font-display text-8xl text-gold/20">404</p>
                    <h1 className="font-display text-3xl mt-4">Page Not Found</h1>
                    <p className="mt-4 text-text-muted font-body max-w-md mx-auto">
                        The page you are looking for does not exist or has been moved.
                    </p>
                    <Link
                        to="/"
                        className="mt-8 inline-block px-8 py-3 bg-gold text-bg font-body text-sm tracking-caps uppercase hover:bg-gold-light transition-colors"
                    >
                        Return Home
                    </Link>
                </motion.div>
            </section>
        </>
    )
}
