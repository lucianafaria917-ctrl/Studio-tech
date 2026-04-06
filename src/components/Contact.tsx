import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-3">Dê o Primeiro Passo</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Agende sua Aula Experimental
            </h3>
            <p className="text-gray-400 text-lg mb-10">
              Vagas limitadas para garantir a exclusividade do atendimento. Entre em contato agora e reserve seu horário.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-900 rounded-lg text-amber-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Localização</h4>
                  <p className="text-gray-400">Rua Exemplo, 123 - Bela Vista<br/>São Paulo - SP</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-900 rounded-lg text-amber-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
                  <p className="text-gray-400">(11) 99999-9999</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-900 rounded-lg text-amber-500">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Horário de Funcionamento</h4>
                  <p className="text-gray-400">Seg a Sex: 06h às 22h<br/>Sáb: 08h às 14h</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10">
              <h4 className="text-2xl font-bold text-white mb-6">Envie uma mensagem</h4>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="(11) 90000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="goal" className="block text-sm font-medium text-gray-400 mb-1">Qual seu principal objetivo?</label>
                  <select
                    id="goal"
                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                  >
                    <option value="">Selecione...</option>
                    <option value="emagrecimento">Emagrecimento</option>
                    <option value="hipertrofia">Hipertrofia</option>
                    <option value="condicionamento">Condicionamento Físico</option>
                    <option value="reabilitacao">Reabilitação/Dores</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-500 text-black font-bold text-lg py-4 rounded-lg hover:bg-amber-400 transition-colors mt-4"
                >
                  Quero Agendar Minha Aula
                </button>
                <p className="text-xs text-gray-500 text-center mt-4">
                  Ao enviar, você concorda em receber contato via WhatsApp.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
