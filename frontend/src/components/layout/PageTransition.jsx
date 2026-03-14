import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

export default function PageTransition({ children }) {
    const location = useLocation()

    return (
        <AnimatePresence mode="wait">
            <motion.main
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-screen"
            >
                {children}
            </motion.main>
        </AnimatePresence>
    )
}
