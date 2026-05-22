import React from "react";
import { Check } from "lucide-react";
import { motion } from "motion/react";

export default function Myths() {
  const myths = [
    {
      id: "01",
      crossed: "дорого!",
      correct: "доступно",
      text: "В нашей клинике цены на импланты Корейского производства начинаются от 90.000 тенге! При правильном уходе и установке импланты можно носить всю жизнь!"
    },
    {
      id: "02",
      crossed: "больно!",
      correct: "не больно",
      text: "Мы работаем только под эффективной современной анестезией на высококачественных имплантах. У нас большой опыт — процедура проходит комфортно и быстро!"
    },
    {
      id: "03",
      crossed: "дискомфортно",
      correct: "неощутимо",
      text: "Прочное крепление коронки на имплантах обеспечивает идеальную устойчивость, надежность и максимальный комфорт при разговоре и приёме любой пищи."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Myths Section Section Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#4cb814] uppercase">факты и заблуждения</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Разбиваем мифы <span className="text-[#4cb814]">о зубной имплантации</span>
          </h2>
        </div>

        {/* Myths Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {myths.map((myth, idx) => (
            <motion.div
              key={myth.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl bg-linear-to-b from-[#f4f3f9] to-[#f9f8fe] border border-gray-150 p-6 sm:p-8 hover:shadow-lg transition-transform hover:-translate-y-1 group"
            >
              {/* Myth index */}
              <div className="absolute top-4 right-6 text-5xl font-black text-gray-150 select-none group-hover:text-green-100 transition-colors">
                {myth.id}
              </div>

              {/* Myth Head section */}
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Миф {myth.id}:</span>
                  <span className="text-base font-bold text-gray-400 line-through decoration-red-400 decoration-2">
                    {myth.crossed}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Custom green checklist icon */}
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#daffc7] text-[#4cb814]">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                  <span className="text-xl sm:text-2xl font-bold text-[#4cb814] uppercase tracking-tight">
                    {myth.correct}
                  </span>
                </div>

                {/* Myth explanation text */}
                <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-200/60 pt-4">
                  {myth.text}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
