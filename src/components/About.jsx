import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Star, Award, Users, TrendingUp, Zap } from 'lucide-react'

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  const benefits = [
    { 
      icon: TrendingUp, 
      title: "Aumento de Vendas", 
      description: "Clientes qualificados geram 300% mais conversões" 
    },
    { 
      icon: Users, 
      title: "Público Certo", 
      description: "Atraímos apenas pessoas interessadas no seu produto" 
    },
    { 
      icon: Zap, 
      title: "Resultados Rápidos", 
      description: "Veja os primeiros resultados em até 7 dias" 
    }
  ]

  const problemSolutions = [
    "❌ Clientes que só querem desconto",
    "❌ Leads que nunca compram",
    "❌ Vendas inconsistentes",
    "❌ Concorrência pelo menor preço"
  ]

  const solutions = [
    "✅ Clientes que valorizam qualidade",
    "✅ Leads prontos para comprar",
    "✅ Vendas previsíveis todo mês",
    "✅ Posicionamento de autoridade"
  ]

  return (
    <section id="metodo" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16"
        >
          <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
              Por que <span className="gradient-text">99% dos negócios</span> atraem os clientes errados?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              A maioria das empresas foca em quantidade, não qualidade. Resultado: clientes que só querem desconto e nunca se tornam fiéis.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} id="metodo-video" className="relative">
            <div className="bg-gradient-to-r from-primary-900 to-secondary-900 rounded-3xl p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h3 className="text-3xl md:text-4xl font-bold text-white">
                    Veja o método que mudou tudo
                  </h3>
                  <p className="text-gray-300 text-lg">
                    Marcus Lorenzi revela os 3 passos exatos que transformaram mais de 500 empresas, 
                    incluindo gigantes como Marcopolo e Winelands.
                  </p>
                </div>
                
                <div className="relative">
                  <div className="aspect-video bg-black rounded-2xl overflow-hidden">
                    <iframe
                      src="https://www.youtube.com/embed/BCYgR37_zrQ"
                      title="Método de 3 Passos Impulso Estratégias"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-12">
            <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-100">
              <h3 className="text-2xl font-bold text-red-800 mb-6 flex items-center">
                <span className="text-3xl mr-3">😰</span>
                Problemas que você enfrenta
              </h3>
              <div className="space-y-4">
                {problemSolutions.map((problem, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-red-700 font-medium"
                  >
                    {problem}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-100">
              <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
                <span className="text-3xl mr-3">🚀</span>
                Com o nosso método
              </h3>
              <div className="space-y-4">
                {solutions.map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-green-700 font-medium"
                  >
                    {solution}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100 card-hover"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('', '_blank')}
              className="btn-primary text-2xl px-12 py-6"
            >
              QUERO TRANSFORMAR MEU NEGÓCIO AGORA
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}