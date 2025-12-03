import React from 'react'
import { motion } from 'framer-motion'
import { Play, ArrowRight, Users, TrendingUp, Target } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  const statsData = [
    { icon: Users, value: "500+", label: "Empresas Transformadas" },
    { icon: TrendingUp, value: "300%", label: "Aumento Médio em Vendas" },
    { icon: Target, value: "95%", label: "Taxa de Sucesso" }
  ]

  return (
    <section id="inicio" className="relative min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      <div className="relative z-10 container-custom flex items-center min-h-screen">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-16 items-center w-full"
        >
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="inline-flex items-center bg-accent-500 bg-opacity-20 px-4 py-2 rounded-full border border-accent-400">
                <span className="text-accent-300 font-semibold text-sm">🔥 MÉTODO EXCLUSIVO</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-white">
                Descubra o que acontece quando você atrai
                <span className="gradient-text"> clientes 100% interessados</span>
                <br />no que você vende
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                O método de 3 passos que atrai clientes qualificados para seu negócio todo dia. 
                Transforme visitantes em compradores fiéis com nossa estratégia comprovada.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => window.open('', '_blank')}
                  className="btn-primary group text-center"
                >
                  QUERO ATRAIR CLIENTES AGORA
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-2" />
                </button>
                
                <button 
                  onClick={() => {
                    const videoElement = document.getElementById('metodo-video')
                    if (videoElement) {
                      videoElement.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="btn-secondary group text-center"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Ver Como Funciona
                </button>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>✅ Sem mensalidades</span>
                <span>✅ Resultados garantidos</span>
                <span>✅ Suporte completo</span>
              </div>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="relative">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-8 border border-white border-opacity-20">
              <div className="aspect-video bg-gradient-to-br from-accent-500 to-accent-700 rounded-2xl flex items-center justify-center mb-6">
                <div className="text-center">
                  <Play className="h-20 w-20 text-white mx-auto mb-4 hover:scale-110 transition-transform cursor-pointer" />
                  <p className="text-white font-semibold text-lg">Veja a Transformação</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {statsData.map((stat, index) => {
                  const IconComponent = stat.icon
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="text-center"
                    >
                      <IconComponent className="h-8 w-8 text-accent-400 mx-auto mb-2" />
                      <div className="font-bold text-2xl text-white">{stat.value}</div>
                      <div className="text-xs text-gray-300">{stat.label}</div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  )
}