import { motion } from "motion/react";
import { Dumbbell, HeartPulse, UserCheck, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Studio Tech Trainer"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
              O Treino Feito <br />
              <span className="text-amber-500 italic">Exclusivamente</span> Para Você.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
          >
            Fuja das academias lotadas. No Studio Tech Trainer, você tem atendimento individualizado, ambiente premium e resultados reais no coração da Bela Vista.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-black bg-amber-500 rounded-full hover:bg-amber-400 transition-colors duration-300"
            >
              Agendar Aula Experimental
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors duration-300"
            >
              Conheça o Studio
            </a>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 border-t border-white/10 pt-12"
        >
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-lg">
              <UserCheck className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Atendimento Individual</h3>
              <p className="text-gray-400 text-sm">Foco total em você, seus objetivos e suas limitações.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-lg">
              <Dumbbell className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Equipamentos Premium</h3>
              <p className="text-gray-400 text-sm">Tecnologia de ponta para otimizar cada movimento.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-lg">
              <HeartPulse className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Ambiente Acolhedor</h3>
              <p className="text-gray-400 text-sm">Privacidade e conforto no coração da Bela Vista.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
