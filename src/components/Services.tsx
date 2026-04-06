import { motion } from "motion/react";
import { Activity, Target, Zap, Shield } from "lucide-react";

const services = [
  {
    icon: <Target className="w-8 h-8 text-amber-500" />,
    title: "Treino Personalizado",
    description: "Programas desenhados especificamente para sua anatomia, histórico e objetivos. Máxima eficiência em cada sessão."
  },
  {
    icon: <Activity className="w-8 h-8 text-amber-500" />,
    title: "Treinamento Funcional",
    description: "Melhore sua mobilidade, força core e condicionamento geral com exercícios que preparam seu corpo para a vida real."
  },
  {
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    title: "Recuperação & Prevenção",
    description: "Protocolos focados em fortalecer articulações e prevenir lesões, ideal para quem tem restrições ou dores crônicas."
  },
  {
    icon: <Shield className="w-8 h-8 text-amber-500" />,
    title: "Consultoria Premium",
    description: "Acompanhamento de métricas corporais, ajustes de rotina e suporte contínuo via WhatsApp para garantir sua evolução."
  }
];

export function Services() {
  return (
    <section id="servicos" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-3">Nossos Serviços</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Metodologia focada em resultados
          </h3>
          <p className="text-gray-400 text-lg">
            Esqueça as fichas genéricas. Oferecemos soluções completas de saúde e performance, adaptadas à sua rotina.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 p-8 rounded-2xl border border-white/5 hover:border-amber-500/30 transition-colors group"
            >
              <div className="mb-6 p-4 bg-black rounded-xl inline-block group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-xl font-semibold text-white mb-4">{service.title}</h4>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
