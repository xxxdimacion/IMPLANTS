import React from "react";
import { ChevronRight, ShieldCheck, HeartPulse, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface ImplantTypesProps {
  onOpenModal: (title?: string) => void;
}

export default function ImplantTypes({ onOpenModal }: ImplantTypesProps) {
  return (
    <section id="implant-types" className="py-16 bg-[#fcfbfe] border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Container */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#4cb814] uppercase">восстановление зубного ряда</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Виды имплантации <span className="text-[#4cb814]">на несколько зубов</span>
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            Современные протоколы полной реабилитации челюсти, которые позволяют вернуть функционал и эстетику улыбки всего за несколько визитов.
          </p>
        </div>

        {/* Alternate Items Stack */}
        <div className="space-y-20">
          
          {/* Block 1: All-on-4 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Box */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="p-3 bg-white rounded-[30px] shadow-lg border border-gray-100 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://static.tildacdn.pro/tild3839-6132-4065-b261-323964393637/_0_cr.jpg"
                  alt="Имплантация All-on-4"
                  className="rounded-[22px] w-full object-cover aspect-4/3"
                />
              </div>
              {/* Floating micro stats badge */}
              <div className="absolute -bottom-4 right-10 rounded-xl bg-white p-3 shadow-md border border-gray-100 flex items-center gap-1.5 animate-pulse">
                <ShieldCheck size={18} className="text-[#4cb814]" />
                <span className="text-xs font-bold text-gray-800">4 опорных импланта</span>
              </div>
            </motion.div>

            {/* Texts Box */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block text-xs font-bold uppercase py-1 px-3 rounded-full bg-[#daffc7]/50 text-[#4cb814] tracking-wider">
                Протокол All-on-4
              </span>
              <h3 className="text-2xl sm:text-3.5xl font-extrabold text-gray-900 tracking-tight leading-none">
                Концепция имплантации <span className="text-[#4cb814]">All-on-4</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Имплантация зубов по концепции All-on-4 — это современный метод восстановления зубного ряда у пациентов с полной или значительной утратой зубов. Технология All-on-4 позволяет восстановить жевательную функцию и эстетику зубов в наиболее короткие сроки за счёт установки надежного несъёмного зубного протеза всего на 4 титановых опорах.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Установка на 4 стабильных имплантатах</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Мгновенная несъемная фиксация зубов</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Без сложной костной пластики</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Приживаемость свыше 99,5%</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenModal("Консультация по All-on-4")}
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[#4cb814] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#419615] transition-all shadow-md hover:shadow-lg"
                >
                  Записаться на консультацию <ChevronRight size={14} />
                </button>
              </div>
            </div>

          </div>

          {/* Block 2: All-on-6 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center lg:flex-row-reverse">
            
            {/* Texts Box (Order 2 on desktop to be on left) */}
            <div className="lg:col-span-7 space-y-6 lg:order-1">
              <span className="inline-block text-xs font-bold uppercase py-1 px-3 rounded-full bg-blue-50 text-blue-600 tracking-wider">
                Протокол All-on-6
              </span>
              <h3 className="text-2xl sm:text-3.5xl font-extrabold text-gray-900 tracking-tight leading-none">
                Концепция имплантации <span className="text-[#4cb814]">All-on-6</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Имплантация зубов по концепции All-on-6 — это современный метод восстановления зубного ряда при практически полной потере зубов или сильной атрофии костной ткани. Технология основана на установке шести имплантов, которые служат более распределенной и надёжной опорой для фиксации несъёмного зубного протеза, обеспечивая эталонную стабильность и долговечность.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">6 прочных опорных точек</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Равномерное распределение нагрузки</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Идеально при сложной атрофии кости</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#4cb814] mt-0.5 shrink-0" />
                  <span className="text-xs text-gray-700 font-medium">Экстра-прочность конструкции</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenModal("Консультация по All-on-6")}
                  className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[#4cb814] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#419615] transition-all shadow-md hover:shadow-lg"
                >
                  Записаться на консультацию <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Image Box (Order 1 on desktop to be on right) */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative lg:order-2"
            >
              <div className="p-3 bg-white rounded-[30px] shadow-lg border border-gray-100 transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <img
                  src="https://static.tildacdn.pro/tild6662-3833-4135-b332-303034366361/all-on-4-6pngpagespe.png"
                  alt="Имплантация All-on-6"
                  className="rounded-[22px] w-full object-cover aspect-4/3"
                />
              </div>
              {/* Floating micro stats badge */}
              <div className="absolute -bottom-4 left-10 rounded-xl bg-white p-3 shadow-md border border-gray-100 flex items-center gap-1.5 animate-pulse">
                <HeartPulse size={18} className="text-[#4cb814]" />
                <span className="text-xs font-bold text-gray-800">6 опорных имплантов</span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
