import React from "react";
import { Check, CalendarDays, Award, Star } from "lucide-react";
import { motion } from "motion/react";

interface DoctorSectionProps {
  onOpenModal: (title?: string) => void;
}

export default function DoctorSection({ onOpenModal }: DoctorSectionProps) {
  return (
    <section className="py-16 bg-[#f7fdf4]/50 border-y border-[#ecffe3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Doctor Info (Left side, takes 7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Прием ведет профессиональный <br className="hidden sm:inline" />
              <span className="text-[#4cb814]">хирург-имплантолог, ортопед</span>
            </h2>
            
            <p className="text-sm text-gray-600 leading-relaxed">
              Главный врач клиники специализируется на сложнейших клинических случаях тотальной реабилитации зубного ряда — от восстановления одного утраченного зуба до комплексного воссоздания зубов по передовым протоколам All-on-4 и All-on-6.
            </p>

            {/* Mobile-only Doctor Portrait (above his quote) */}
            <div className="block lg:hidden relative max-w-sm mx-auto my-6">
              <div className="p-2 bg-white rounded-2xl shadow-md border border-gray-100">
                <img
                  src="https://i.ibb.co/qLgPMRXy/IMG-4273.jpg"
                  alt="Профессиональный хирург-имплантолог"
                  className="rounded-xl w-full h-[320px] object-cover"
                />
              </div>
              {/* Experience badge overlay */}
              <div className="absolute -bottom-3 -right-3 bg-white rounded-xl p-2.5 shadow-md border border-gray-150 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#daffc7] text-[#4cb814]">
                  <CalendarDays size={14} />
                </div>
                <div>
                  <span className="block text-[8px] text-gray-400 uppercase font-semibold tracking-wider">Опыт врача</span>
                  <span className="block text-xs font-bold text-gray-800">13+ лет практики</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 border-l-2 border-[#4cb814] pl-4">
              <p className="text-xs text-gray-500 italic">
                «Я берусь за пациентов, которым ранее отказали в других клиниках либо рекомендовали радикальное удаление всех зубов. Моя цель — сохранить максимум здоровых тканей и подарить вам естественную улыбку на всю жизнь.»
              </p>
              <span className="block text-xs font-bold text-gray-800 uppercase tracking-widest">
                — Доктор Азнабакиев
              </span>
            </div>

            {/* Bullets List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-2.5">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#daffc7] text-[#4cb814] mt-0.5">
                  <Check size={12} className="stroke-[3]" />
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  <strong>Более 13 лет непрерывного стажа</strong> в ведущих клиниках СНГ и регулярные стажировки за рубежом.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#daffc7] text-[#4cb814] mt-0.5">
                  <Check size={12} className="stroke-[3]" />
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  <strong>Более 2000 успешных операций</strong> по имплантации и протезированию зубов.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#daffc7] text-[#4cb814] mt-0.5">
                  <Check size={12} className="stroke-[3]" />
                </div>
                <p className="text-xs text-gray-700 font-medium">
                  Использование исключительно <strong>цифровых протоколов 3D-планирования</strong> для безопасности и высочайшей точности.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenModal("Запись к хирургу-имплантологу")}
                className="px-8 h-12 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                Записаться на прием
              </button>
              <a
                href="https://wa.me/77770131633"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full border border-gray-200 bg-white text-gray-700 font-bold text-xs uppercase tracking-wider hover:bg-gray-50 transition-all"
              >
                Консультация в WhatsApp
              </a>
            </div>
          </div>

          {/* Doctor Portrait Image (Right side, 5 columns) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block lg:col-span-5 relative"
          >
            <div className="p-3 bg-white rounded-[32px] shadow-xl border border-gray-100">
              <img
                src="https://i.ibb.co/qLgPMRXy/IMG-4273.jpg"
                alt="Профессиональный хирург-имплантолог"
                className="rounded-[24px] w-full h-[400px] sm:h-[480px] object-cover"
              />
            </div>
            
            {/* Experience overlay card */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 shadow-lg border border-gray-150 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#daffc7] text-[#4cb814]">
                <CalendarDays size={20} />
              </div>
              <div>
                <span className="block text-xs text-gray-400 uppercase font-semibold tracking-wider">Опыт врача</span>
                <span className="block text-sm font-bold text-gray-800">13+ лет практики</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
