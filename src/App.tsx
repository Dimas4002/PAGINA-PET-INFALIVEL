/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, ReactNode } from "react";
import { 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  ArrowRight, 
  PawPrint, 
  Utensils, 
  ShieldCheck, 
  Smartphone,
  BookOpen,
  Monitor,
  Tablet,
  Users,
  Heart,
  Stethoscope,
  Briefcase
} from "lucide-react";

// --- Components ---

const CHECKOUT_URL = "https://pay.cakto.com.br/bvtp9cm_843157";

const Button = ({ children, className = "", secondary = false }: { children: ReactNode, className?: string, secondary?: boolean }) => {
  const handleClick = () => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout');
    }
  };

  return (
    <motion.a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        inline-block w-full py-4 px-8 text-white font-bold text-center uppercase tracking-widest text-sm
        ${secondary ? "bg-brand-pink" : "bg-brand-pink"}
        shadow-lg transition-colors
        ${className}
      `}
    >
      {children}
    </motion.a>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="mb-6">
    <h4 className="font-bold text-brand-dark text-sm mb-2 uppercase tracking-wide border-l-2 border-brand-pink pl-3">{question}</h4>
    <div className="text-gray-500 text-xs leading-relaxed space-y-2 whitespace-pre-line pl-3 font-medium">
      {answer}
    </div>
  </div>
);

// --- Main App ---

const testimonials = [
  {
    text: "Eu comprei pelas receitas, mas o que mais me ajudou foi o método. Organizei a alimentação do meu cachorro, comecei a gastar menos e ele está muito mais ativo. Valeu muito a pena.",
    author: "Rafael Souza - SP"
  },
  {
    text: "Eu não entendia nada sobre alimentação de cachorro. O material explica tudo de forma simples, desde o que pode dar até como organizar a rotina. Hoje me sinto muito mais seguro cuidando dele.",
    author: "Juliana Martins - RJ"
  },
  {
    text: "Além das receitas, o que mais gostei foi a parte de economia e cuidados. Eu estava gastando muito sem necessidade. Depois que comecei a aplicar, reduzi os gastos e meu cachorro melhorou bastante.",
    author: "Carlos Henrique - MG"
  }
];

export default function App() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Header Gradient */}
      <div className="h-2 w-full bg-linear-to-r from-purple-500 to-blue-500" />

      {/* 2. Hero Section */}
      <section className="px-6 pt-12 pb-10 flex flex-col items-center max-w-lg mx-auto">
        <div className="text-center mb-10 space-y-5">
          <h1 className="text-brand-dark font-display font-black text-[28px] leading-tight px-2 tracking-tight">
            Você pode estar jogando dinheiro fora com seu cachorro…
          </h1>
          
          <div className="bg-brand-pink/10 py-3 px-10 rounded-full inline-block transform -rotate-1 shadow-md">
            <p className="text-brand-pink font-black text-[22px] leading-tight uppercase tracking-tighter">
              E talvez nem saiba disso.
            </p>
          </div>
          
          <p className="text-gray-700 font-display font-bold text-[18px] pt-2 px-8 leading-snug">
            Descubra como alimentar melhor e gastar menos ainda hoje.
          </p>
        </div>

        <div className="w-full h-px bg-gray-100 mb-10" />

        <p className="text-center font-display font-bold text-[24px] mb-10 px-6 leading-tight text-gray-400 opacity-60">
          Não é só um livro de receitas
        </p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full max-w-[260px] mb-8"
        >
           <img 
             src="/manual-tutor-elite.webp" 
             alt="Manual do Tutor de Elite" 
             className="w-full h-auto drop-shadow-2xl"
             referrerPolicy="no-referrer"
           />
        </motion.div>

        <Button className="max-w-[320px] py-5 text-base">QUERO ACESSAR AGORA</Button>
      </section>

      {/* 3. BLOCO PRINCIPAL (Manual do Tutor de Elite) */}
      <section className="bg-[#343063] py-12 px-6">
        <div className="max-w-md mx-auto flex flex-col items-center text-center">
          <div className="mb-8 space-y-2">
            <h2 className="text-brand-pink uppercase tracking-widest text-[10px] font-bold">Manual do Tutor de Elite</h2>
            <h3 className="font-display font-bold text-[26px] text-white leading-tight">
              Um método completo para transformar a forma como você cuida do seu cachorro
            </h3>
          </div>

          <div className="w-full space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm text-left shadow-inner">
              <p className="text-brand-pink font-bold text-[13px] uppercase mb-4 tracking-wider">Você não recebe apenas receitas…</p>
              
              <ul className="space-y-4 mb-6">
                {[
                  "Você aprende como alimentar melhor",
                  "Como economizar no dia a dia",
                  "Como evitar problemas antes que apareçam"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-white font-medium leading-snug">
                    <ShieldCheck className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-white/10 text-center">
                <p className="text-white font-display text-xl leading-tight mb-2">Não é só comida. <span className="text-brand-pink font-bold">É cuidado.</span></p>
                <p className="text-gray-400 text-xs italic font-light italic">E seu cachorro depende disso.</p>
              </div>
            </div>

            {/* Acesso Grid (Bento style updated) */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { 
                  title: "30 Receitas", 
                  desc: "Simples e fáceis",
                  tags: ["Sem complicação", "Sem desperdício"]
                },
                { 
                  title: "Alimentação", 
                  desc: "Saiba exatamente:",
                  list: ["O que dar", "Quanto dar", "Equilíbrio"]
                },
                { 
                  title: "Economia", 
                  desc: "Gaste menos",
                  sub: "Sem prejudicar seu pet"
                },
                { 
                  title: "Saúde", 
                  desc: "Foque na prevenção",
                  perks: ["Energia", "Disposição", "Vida"]
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col items-center text-center justify-between">
                  <div>
                    <h5 className="text-[10px] font-bold text-brand-pink uppercase tracking-wider mb-1">{item.title}</h5>
                    <p className="text-[9px] text-white font-medium leading-tight mb-2">{item.desc}</p>
                  </div>
                  
                  {item.tags && (
                    <div className="space-y-0.5 w-full">
                      {item.tags.map((t, i) => <div key={i} className="text-[8px] text-gray-400">✔ {t}</div>)}
                    </div>
                  )}
                  {item.list && (
                    <div className="space-y-0.5 w-full">
                      {item.list.map((l, i) => <div key={i} className="text-[8px] text-gray-400">• {l}</div>)}
                    </div>
                  )}
                  {item.sub && <p className="text-[8px] text-gray-400 italic leading-tight">{item.sub}</p>}
                  {item.perks && (
                    <div className="flex gap-1 flex-wrap justify-center">
                      {item.perks.map((p, i) => <span key={i} className="text-[7px] bg-brand-pink/20 text-brand-pink px-1 rounded">+{p}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 w-full max-w-sm">
            <Button>Quero acessar agora</Button>
            <p className="text-center text-[10px] text-gray-400 mt-2 italic font-light">Não é só comida. É cuidado.</p>
            <img 
              src="/garantia-seguranca.webp" 
              alt="Garantia e Segurança" 
              className="w-full h-auto mt-2" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* 4. BLOCO DE TRANSIÇÃO */}
      <section className="py-8 px-8 flex flex-col items-center overflow-hidden bg-[#343063]">
        <div className="max-w-md w-full text-center">
           <h3 className="text-brand-pink font-bold text-[11px] uppercase tracking-widest mb-6">Além disso, você ainda recebe:</h3>
           
           <div className="space-y-6 text-left mb-8">
             <div className="border border-dashed border-white/20 p-4 rounded-lg bg-white/5">
                <p className="text-brand-pink font-bold text-xs uppercase mb-1">Plano Semanal do Tutor de Elite</p>
                <p className="text-[11px] text-gray-300 font-light">Saiba exatamente o que dar todos os dias sem precisar pensar</p>
             </div>
             <div className="border border-dashed border-white/20 p-4 rounded-lg bg-white/5">
                <p className="text-brand-pink font-bold text-xs uppercase mb-1">Guia de Economia Total para Pets</p>
                <p className="text-[11px] text-gray-300 font-light">Reduza gastos e evite desperdício com estratégias simples</p>
             </div>
             <div className="border border-dashed border-white/20 p-4 rounded-lg bg-white/5">
                <p className="text-brand-pink font-bold text-xs uppercase mb-1">Guia de Emergência do Tutor de Elite</p>
                <p className="text-[11px] text-gray-300 font-light">Saiba como agir rapidamente em situações inesperadas</p>
             </div>
           </div>

           <div className="text-center w-full space-y-2 text-gray-200 text-sm">
             <p className="font-bold text-white text-base">Tudo já pronto para você aplicar</p>
             <p className="text-center mt-2 font-light text-gray-300 italic">Sem precisar pesquisar, testar ou perder dinheiro com erros.</p>
           </div>
           
           <Button className="max-w-[280px] mt-8">ACESSE AGORA</Button>
        </div>
      </section>

      {/* 5. PROVA SOCIAL */}
      <section className="bg-brand-pink/10 py-8 px-6">
        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="relative w-full group">
            {/* Arrows */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-10 p-2 text-brand-pink opacity-50 hover:opacity-100 transition-opacity"
            >
              <ChevronLeft strokeWidth={1} className="w-8 h-8" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-10 p-2 text-brand-pink opacity-50 hover:opacity-100 transition-opacity"
            >
              <ChevronRight strokeWidth={1} className="w-8 h-8" />
            </button>

            <div className="bg-[#3D3533] p-10 rounded-lg shadow-2xl relative w-full overflow-hidden min-h-[220px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <div className="absolute top-2 right-4 opacity-5">
                    <PawPrint className="w-16 h-16 text-white" />
                  </div>
                  <p className="text-white text-sm text-center leading-relaxed italic mb-8 px-4">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <p className="text-brand-pink text-[10px] text-center font-bold uppercase tracking-[0.2em]">
                    — {testimonials[currentTestimonial].author}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <div 
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentTestimonial ? 'bg-brand-pink' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PREÇO */}
      <section className="bg-[#343063] py-8 px-8 flex flex-col items-center">
        <div className="flex items-end justify-center mb-4 text-white">
          <Smartphone className="w-8 h-8 -mr-2 mb-1 z-20 text-white" />
          <Monitor className="w-16 h-16 z-10" />
          <Tablet className="w-10 h-10 -ml-3 mb-1 z-20 text-white" />
        </div>
        
        <h3 className="text-white font-display text-center text-base uppercase tracking-widest mb-4">
          PREÇO
        </h3>
        <p className="text-brand-pink font-bold text-center text-sm mb-6">Acesso imediato por apenas R$ 27,90</p>

        <div className="flex flex-col items-center mb-6">
          <div className="bg-brand-pink px-4 py-1.5 text-white font-bold text-xs uppercase mb-2 relative shadow-lg">
             de R$ 69,90
             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/60 -rotate-3" />
          </div>
          <span className="text-white text-6xl font-bold font-display">R$ 27,90</span>
        </div>

        <div className="max-w-xs text-center mb-8 px-4">
          <p className="text-white text-[15px] leading-relaxed mb-4 font-light">
            Você pode continuar fazendo tudo como sempre…
          </p>
          <p className="text-brand-pink font-bold text-[18px] leading-tight mb-2">
            Ou começar hoje a cuidar melhor do seu cachorro.
          </p>
        </div>

        <Button className="max-w-[320px] py-5 text-base mb-6">QUERO ACESSAR AGORA</Button>
        
        <div className="flex items-center gap-2 text-gray-300 text-[10px] uppercase tracking-widest font-bold">
           <ShieldCheck className="w-4 h-4 text-emerald-400" />
           Compra 100% segura
        </div>
      </section>

      {/* 8. QUEM SOMOS */}
      <section className="py-8 px-8 flex flex-col items-center bg-white">
        <h3 className="text-brand-dark font-display font-bold text-3xl mb-2">Manual do Tutor de Elite</h3>
        <div className="w-full max-w-[280px] h-0.5 bg-gray-200 border-b border-dashed border-gray-400 mb-4" />
        
        <div className="text-gray-600 text-sm leading-relaxed space-y-3 max-w-md text-center">
          <p>
            Somos apaixonados por pets e acreditamos que a saúde começa na alimentação.
          </p>
          <p>
            Criamos o <span className="font-bold text-brand-dark">Manual do Tutor de Elite</span> para ajudar donos comuns a cuidarem melhor dos seus cães sem gastar mais por isso.
          </p>
          <p className="font-bold text-brand-dark">Nosso objetivo é simples:</p>
          <p className="text-brand-pink font-medium">
            ajudar você a dar uma vida melhor para o seu pet.
          </p>
        </div>
      </section>

      {/* 9. PERGUNTAS FREQUENTES */}
      <section className="bg-white py-8 px-8 border-t border-gray-100">
        <div className="max-w-md mx-auto">
          <h3 className="text-brand-dark font-display font-bold text-3xl mb-2">Perguntas Frequentes</h3>
          <div className="w-full h-0.5 bg-gray-100 border-b border-dashed border-gray-200 mb-6" />

          <FAQItem 
            question="GARANTIA - Como funciona a garantia?" 
            answer={`Você tem 7 dias para pedir reembolso total caso não fique satisfeito. 
Sem risco.`} 
          />
          <FAQItem 
            question="ACESSO - Como acessar o produto?" 
            answer={`Você recebe o acesso por email logo após a compra.
Pode acessar pelo celular, computador ou tablet.`} 
          />
          <FAQItem 
            question="Como comprar?" 
            answer={`Clique no botão “Acessar agora” e finalize sua compra.`} 
          />
          <FAQItem 
            question="O acesso é vitalício?" 
            answer={`Sim. O conteúdo será seu para sempre.`} 
          />
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-[#343063] py-8 px-8 text-center text-white text-[10px] space-y-1">
        <p>© 2025 by Manual do Tutor de Elite.</p>
        <p>Desenvolvido para apaixonados por cães</p>
      </footer>

    </div>
  );
}
