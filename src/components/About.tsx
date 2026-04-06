import { motion } from "motion/react";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                alt="Personal Trainer ajudando aluno"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-amber-500 p-8 rounded-2xl hidden md:block">
              <p className="text-4xl font-bold text-black mb-1">10+</p>
              <p className="text-black/80 font-medium">Anos de<br/>Experiência</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-3">Sobre Nós</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A revolução do seu <br/>treino começa aqui.
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                O Studio Tech Trainer nasceu da necessidade de oferecer uma alternativa real às academias tradicionais. Sabemos que o modelo convencional, lotado e impessoal, não funciona para quem busca resultados de verdade.
              </p>
              <p>
                Localizado na Bela Vista, criamos um refúgio fitness. Um espaço onde a tecnologia encontra o atendimento humano. Aqui, você não divide aparelhos, não espera sua vez e não treina sem supervisão.
              </p>
              <p>
                Nossa metodologia combina biomecânica avançada, equipamentos de padrão internacional e um acompanhamento 100% focado no seu biotipo e objetivos.
              </p>
            </div>
            
            <div className="mt-10">
              <a
                href="#contato"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white border border-amber-500 rounded-full hover:bg-amber-500 hover:text-black transition-all duration-300"
              >
                Fale com um Especialista
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
