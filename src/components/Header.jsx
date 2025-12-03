import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const headerVariants = {
    initial: { backgroundColor: 'rgba(0, 0, 0, 0)' },
    scrolled: { backgroundColor: 'rgba(0, 0, 0, 0.95)' }
  }

  const menuItems = [
    { name: 'Início', id: 'inicio' },
    { name: 'Método', id: 'metodo' },
    { name: 'Estratégia', id: 'estrategia' },
    { name: 'Contato', id: 'contato' }
  ]

  return (
    <motion.header
      variants={headerVariants}
      animate={isScrolled ? 'scrolled' : 'initial'}
      transition={{ duration: 0.3 }}
      className="fixed top-0 w-full z-50 transition-all duration-300"
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between py-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <img
              src="https://qotdxwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/f6dffc5b-2e0a-4bf8-abfb-e3f4791f3bf1/logo_1764786381125_0.png"
              alt="Impulso Estratégias"
              className="h-12 w-auto"
            />
          </motion.div>

          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-accent-400 transition-colors duration-200 font-medium"
              >
                {item.name}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              onClick={() => window.open('', '_blank')}
              className="btn-primary group"
            >
              Quero Resultados
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </div>

          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-white p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black bg-opacity-95"
          >
            <div className="container-custom py-4">
              <div className="flex flex-col space-y-4">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => scrollToSection(item.id)}
                    className="text-white hover:text-accent-400 transition-colors duration-200 text-left font-medium py-2"
                  >
                    {item.name}
                  </motion.button>
                ))}
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  onClick={() => window.open('', '_blank')}
                  className="btn-primary w-full justify-center mt-4 group"
                >
                  Quero Resultados
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}