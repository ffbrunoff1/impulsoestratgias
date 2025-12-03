import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-br from-primary-900 to-secondary-900 text-white pb-20">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="section-padding"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para <span className="gradient-text">transformar</span> seu negócio?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Não deixe seus concorrentes saírem na frente. Comece agora a atrair clientes qualificados todos os dias.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('', '_blank')}
              className="btn-primary group text-xl px-12 py-6"
            >
              GARANTIR MINHA TRANSFORMAÇÃO
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </motion.button>
          </motion.div>

          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="text-center">
              <img
                src="https://qotdxwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/f6dffc5b-2e0a-4bf8-abfb-e3f4791f3bf1/logo_1764786381125_0.png"
                alt="Impulso Estratégias"
                className="h-16 w-auto mx-auto mb-6"
              />
              <p className="text-gray-300 leading-relaxed">
                Especialistas em transformar negócios através da atração de clientes qualificados. 
                Mais de 500 empresas já confiam no nosso método.
              </p>
            </div>

            <div className="text-center">
              <h4 className="text-xl font-bold mb-6">Método Comprovado</h4>
              <div className="space-y-3 text-gray-300">
                <div>✅ 500+ empresas transformadas</div>
                <div>✅ 300% aumento médio em vendas</div>
                <div>✅ 95% taxa de sucesso</div>
                <div>✅ Garantia incondicional</div>
              </div>
            </div>

            <div className="text-center">
              <h4 className="text-xl font-bold mb-6">Resultados Garantidos</h4>
              <div className="space-y-3 text-gray-300">
                <div>🎯 Clientes qualificados</div>
                <div>💰 Vendas previsíveis</div>
                <div>🚀 Crescimento sustentável</div>
                <div>⚡ Resultados em 7 dias</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          >
            <div className="text-center md:text-left">
              <p className="text-gray-300">
                © {currentYear} Impulso Estratégias. Todos os direitos reservados.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-gray-300">
              <span>Criado com</span>
              <Heart className="h-4 w-4 text-accent-400" />
              <span>por</span>
              <a
                href="https://papum.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="italic hover:text-white transition-colors duration-200"
              >
                Papum
              </a>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="btn-secondary text-sm px-6 py-3"
            >
              Voltar ao Topo
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}