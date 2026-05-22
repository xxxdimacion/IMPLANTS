import React from "react";
import { Check, ShieldCheck, Heart, Sparkles, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface ImplantDistributorProps {
  onOpenModal: (title?: string, implant?: string) => void;
}

export default function ImplantDistributor({ onOpenModal }: ImplantDistributorProps) {
  return (
    <section className="py-16 bg-[#ecffe3]/30 border-y border-[#daffc7]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-[#4cb814] uppercase">Гарантия оригинальности</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Официальные импланты <span className="text-[#4cb814]">от дистрибьютора</span>
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            Мы дорожим репутацией и здоровьем пациентов. Клиника работает исключительно с сертифицированными производителями с мировым именем.
          </p>
        </div>

        {/* Dual Cards comparison container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">
          
          {/* Brand Card 1: Osstem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl bg-white border border-gray-150 p-6 sm:p-8 hover:shadow-xl hover:border-[#a5ca92] transition-all"
          >
            <div>
              {/* Card head logo/flag */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src="https://static.tildacdn.pro/tild3262-3832-4235-b931-366330303566/Korena.svg"
                    alt="Korea Flag"
                    className="w-8 h-5 object-cover rounded-xs"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">OSSTEM IMPLANT</h3>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">Южная Корея • Мировой лидер</span>
                  </div>
                </div>
                <span className="self-start sm:self-auto text-[#4cb814] bg-[#daffc7]/50 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                  Пожизненная гарантия
                </span>
              </div>

              {/* Specs detailed list */}
              <p className="my-5 text-xs text-gray-500 tracking-normal leading-relaxed">
                Южнокорейская система OSSTEM является одной из самых востребованных в мире благодаря уникальной микропористой поверхности SA, которая ускоряет остеоинтеграцию (приживление) в костной ткани до рекордно коротких сроков.
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">Безупречная приживаемость — 99.5% по статистике</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">Минимальный риск отеков и дискомфорта после процедуры</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">Возможность немедленной нагрузки временной коронкой</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Итоговая стоимость</span>
                <span className="text-2xl font-black text-gray-900">800 000 ₸</span>
              </div>
              <button
                onClick={() => onOpenModal("Импланты Osstem", "Osstem")}
                className="px-6 h-11 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Выбрать Osstem
              </button>
            </div>
          </motion.div>

          {/* Brand Card 2: NeoDent */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl bg-white border border-gray-150 p-6 sm:p-8 hover:shadow-xl hover:border-[#a5ca92] transition-all"
          >
            <div>
              {/* Card head logo/flag */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Switzerland.svg"
                    alt="Switzerland Flag"
                    className="w-8 h-5 object-cover rounded-xs"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">NEODENT BY STRAUMANN</h3>
                    <span className="text-[10px] text-gray-400 uppercase font-semibold">Швейцария • Премиум качество</span>
                  </div>
                </div>
                <span className="self-start sm:self-auto text-[#4cb814] bg-[#daffc7]/50 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                  Премиум стандарт
                </span>
              </div>

              {/* Specs detailed list */}
              <p className="my-5 text-xs text-gray-500 tracking-normal leading-relaxed">
                Швейцарская система NeoDent (дочерний бренд мирового гиганта Straumann) предлагает передовые имплантаты с коническим соединением Grand Morse, что гарантирует абсолютное отсутствие микроподвижности и бактериальных инфильтраций.
              </p>

              <div className="space-y-3.5 mb-8">
                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">98.7% успешных интеграций даже в сложнейших костях</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium font-sans">Одноэтапный хирургический протокол за 1 визит</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 mt-0.5">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">Великолепная поддержка десневого сосочка для эстетики</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="block text-[10px] text-gray-400 uppercase font-bold tracking-wider">Итоговая стоимость</span>
                <span className="text-2xl font-black text-gray-900">800 000 ₸</span>
              </div>
              <button
                onClick={() => onOpenModal("Импланты NeoDent", "NeoDent")}
                className="px-6 h-11 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Выбрать NeoDent
              </button>
            </div>
          </motion.div>

        </div>

        {/* Highlight Section (99% Implant Survival Rate in the requested layout) */}
        <div className="rounded-3xl overflow-hidden bg-[#fafbfa] border border-gray-150 shadow-lg grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Column: Doctor Photo */}
          <div className="relative min-h-[300px] sm:min-h-[380px] md:col-span-6 lg:col-span-6">
            <img
              src="https://i.ibb.co/qYHQGBMD/IMG-4270.jpg"
              alt="Dr. Aznabakiyev Clinic Statistics"
              className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
            />
          </div>

          {/* Right Column: Statistics & Content */}
          <div className="p-6 sm:p-10 md:p-12 md:col-span-6 lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
            <h3 className="text-2xl sm:text-3.5xl font-extrabold text-[#1f1f1f] leading-tight font-sans">
              Наша статистика говорит о{" "}
              <span className="text-[#4cb814]">
                99% случаев успешных приживлений
              </span>{" "}
              имплантов
            </h3>
            
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              Мы выполняем работу на высшем уровне и полностью уверены в её результате, поэтому предоставляем нашим пациентам пожизненную гарантию на имплантацию зубов.
            </p>

            <div>
              <button
                onClick={() => onOpenModal("Консультация", "99% статистика")}
                className="w-full sm:w-auto px-8 h-12 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg active:scale-98"
              >
                Записаться на консультацию
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
