import React from 'react'
import { motion } from 'framer-motion'
import { Star, Award, Trophy, Users, Clock, Shield, ArrowRight, CheckCircle } from 'lucide-react'

export default function Services() {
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

  const expertProfile = {
    name: "Marcus Lorenzi",
    experience: "Quase 15 anos de experiência",
    clients: ["PMEs", "Médias empresas", "Marcopolo", "Winelands"],
    image: "https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/public/user-files/f6dffc5b-2e0a-4bf8-abfb-e3f4791f3bf1/1764786335694_eutzizkuyik_Marcus_Lorenzi.jpg"
  }

  const methodology = [
    {
      step: "01",
      title: "IDENTIFICAÇÃO",
      description: "Mapeamos o perfil exato do seu cliente ideal usando técnicas avançadas de pesquisa de mercado",
      benefits: ["Análise comportamental", "Pesquisa de dores", "Mapeamento de desejos"]
    },
    {
      step: "02", 
      title: "ATRAÇÃO",
      description: "Criamos estratégias magnéticas que fazem seus clientes ideais te procurarem naturalmente",
      benefits: ["Conteúdo estratégico", "Posicionamento de autoridade", "Canais otimizados"]
    },
    {
      step: "03",
      title: "CONVERSÃO",
      description: "Transformamos interesse em vendas com processos automatizados de alta conversão",
      benefits: ["Funis otimizados", "Follow-up automático", "Vendas recorrentes"]
    }
  ]

  const testimonials = [
    {
      name: "Ana Paula Silva",
      company: "Boutique Elegance",
      result: "+250% em vendas",
      text: "Em 3 meses aplicando o método, triplicamos nossa receita focando nos clientes certos."
    },
    {
      name: "Carlos Mendes",
      company: "Tech Solutions",
      result: "+400% em leads",
      text: "Paramos de correr atrás de qualquer cliente. Agora eles vem até nós."
    },
    {
      name: "Marina Costa",
      company: "Consultoria Premium",
      result: "+300% no ticket médio",
      text: "Nossos clientes agora pagam 3x mais pelos mesmos serviços. É incrível!"
    }
  ]

  const urgencyElements = [
    "🔥 Últimas 48 horas com desconto",
    "⚡ Apenas 50 vagas disponíveis",
    "🎯 Bônus exclusivo até meia-noite",
    "💎 Acesso vitalício por tempo limitado"
  ]

  return (
    <section id="estrategia" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-20"
        >
          <motion.div variants={itemVariants} className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8">
              Conheça o <span className="gradient-text">método exato</span> que transformou mais de 500 empresas
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Marcus Lorenzi desenvolveu um sistema único que já gerou milhões em vendas para empresas de todos os tamanhos
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-gradient-to-r from-primary-900 to-secondary-900 rounded-3xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Quem é Marcus Lorenzi?
                  </h3>
                  <p className="text-gray-300 text-lg mb-6">
                    {expertProfile.experience} na área, Marcus já gerou resultados extraordinários 
                    para PMEs, médias empresas e gigantes como Marcopolo e Winelands.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {expertProfile.clients.map((client, index) => (
                      <span key={index} className="bg-white bg-opacity-20 px-4 py-2 rounded-full text-white font-semibold">
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center text-white">
                    <Award className="h-6 w-6 text-accent-400 mr-3" />
                    <span className="font-semibold">Especialista em atração de clientes qualificados</span>
                  </div>
                  <div className="flex items-center text-white">
                    <Trophy className="h-6 w-6 text-accent-400 mr-3" />
                    <span className="font-semibold">Mais de 500 empresas transformadas</span>
                  </div>
                  <div className="flex items-center text-white">
                    <Users className="h-6 w-6 text-accent-400 mr-3" />
                    <span className="font-semibold">Milhões em vendas geradas</span>
                  </div>
                </div>
              </div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <img
                  src={expertProfile.image}
                  alt="Marcus Lorenzi"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent-500 rounded-xl p-4 shadow-xl">
                  <div className="text-white text-center">
                    <div className="font-bold text-2xl">15+</div>
                    <div className="text-sm">Anos</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-12">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900">
              Os 3 Passos do Método <span className="gradient-text">Impulso Estratégias</span>
            </h3>
            
            <div className="space-y-8">
              {methodology.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xl">{step.step}</span>
                      </div>
                      <h4 className="text-2xl md:text-3xl font-bold text-gray-900">{step.title}</h4>
                    </div>
                    <p className="text-lg text-gray-600 leading-relaxed">{step.description}</p>
                    <div className="space-y-2">
                      {step.benefits.map((benefit, bIndex) => (
                        <div key={bIndex} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl p-8 h-64 flex items-center justify-center ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <div className="text-center">
                      <div className="text-6xl font-black text-primary-400 mb-4">{step.step}</div>
                      <div className="text-xl font-bold text-primary-600">{step.title}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
              Veja os resultados de quem já aplicou
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl p-6 shadow-lg card-hover"
                >
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic mb-6">"{testimonial.text}"</p>
                  <div className="space-y-2">
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                    <div className="text-lg font-bold text-green-600">{testimonial.result}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
              🚨 OFERTA EXCLUSIVA - ÚLTIMAS HORAS! 🚨
            </h3>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {urgencyElements.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white bg-opacity-20 rounded-xl p-4 text-white font-semibold"
                >
                  {element}
                </motion.div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="text-white text-xl mb-6">
                De <span className="line-through">R$ 2.497</span> por apenas
              </div>
              <div className="text-6xl font-black text-white mb-6">
                R$ 497
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('', '_blank')}
                className="bg-white text-accent-600 px-12 py-6 rounded-lg font-bold text-2xl hover:bg-gray-100 transition-all duration-300 group"
              >
                GARANTIR MINHA VAGA AGORA
                <ArrowRight className="ml-3 h-6 w-6 inline transition-transform group-hover:translate-x-2" />
              </motion.button>
              <div className="text-white text-sm">
                ⏰ Restam apenas 23:47:12 para aproveijar esta oferta
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="text-center space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              Garantia Incondicional de 30 Dias
            </h3>
            <div className="max-w-3xl mx-auto bg-green-50 rounded-2xl p-8 border-2 border-green-200">
              <Shield className="h-16 w-16 text-green-500 mx-auto mb-6" />
              <p className="text-lg text-gray-700 leading-relaxed">
                Se você não conseguir resultados em 30 dias aplicando nosso método, 
                devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}