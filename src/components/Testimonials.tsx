import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Silva",
    role: "Empresária",
    content: "Sempre odiei o ambiente de academia tradicional. No Studio Tech Trainer encontrei a privacidade que precisava e um treino que realmente mudou meu corpo em 3 meses.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Carlos Eduardo",
    role: "Advogado",
    content: "A localização na Bela Vista é perfeita para mim. O diferencial é o atendimento: o professor sabe exatamente meus limites e me puxa na medida certa. Recomendo de olhos fechados.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "Fernanda Costa",
    role: "Médica",
    content: "Equipamentos impecáveis e um ambiente super acolhedor. Ter a atenção exclusiva de um profissional faz toda a diferença para evitar lesões e otimizar o tempo.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-3">Prova Social</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Quem treina, aprova.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black p-8 rounded-2xl border border-white/5 relative"
            >
              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 italic">"{testimonial.content}"</p>
              <div className="flex items-center mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
