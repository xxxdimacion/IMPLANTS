import React from "react";
import { Check, ShieldAlert, Award, HelpingHand } from "lucide-react";
import { motion } from "motion/react";

interface FoundersMessageProps {
  onOpenModal: (title?: string) => void;
}

export default function FoundersMessage({ onOpenModal }: FoundersMessageProps) {
  return (
    <section id="price" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Card */}
        <div className="relative overflow-hidden rounded-[32px] bg-linear-to-r from-[#eedff2]/60 to-[#fdf8ff] border border-fuchsia-100 p-6 sm:p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: founders photo */}
          <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[420px] overflow-hidden rounded-2xl shadow-xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-all duration-300">
            <img
              src="https://i.ibb.co/9HGqzLrR/IMG-4267.jpg"
              alt="Данияр и Александра Даутовы"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {/* Right Side: content, details, payment offers */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              Забота о вашем бюджете
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Лечитесь <span className="text-[#4cb814]">сейчас</span> — платите потом!
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Мы понимаем, что полная имплантация — это важный шаг и весомые инвестиции. Именно поэтому в клинике Dr. Aznabakiyev действуют уникальные партнёрские программы беспроцентной рассрочки и гибкого кредитования до 24 месяцев. Вы получаете новую улыбку сразу, а оплачиваете комфортными частями!
            </p>

            {/* Payment & Installment Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              
              {/* Box 1: Installment Card */}
              <div className="rounded-2xl bg-white border border-gray-150 p-5 space-y-4 shadow-xs hover:border-[#4cb814] hover:shadow-xs transition-all">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[#4cb814]">
                    <span className="font-extrabold text-base">%</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-tight">Беспроцентная рассрочка</h4>
                    <span className="text-[10px] text-[#4cb814] font-bold uppercase tracking-wider block mt-0.5">Одобрение за 2 минуты</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-gray-600">
                  <p className="font-medium text-gray-800">Условия рассрочки и кредита:</p>
                  <ul className="space-y-1.5 pl-1">
                    <li className="flex items-start gap-2">
                      <span className="text-[#4cb814] font-bold mt-0.5">✓</span>
                      <span>Рассрочка до <strong>24 месяцев</strong> без переплат</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#4cb814] font-bold mt-0.5">✓</span>
                      <span>Без первоначального взноса (0%)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#4cb814] font-bold mt-0.5">✓</span>
                      <span>Быстрое оформление прямо в клинике</span>
                    </li>
                  </ul>
                </div>

                {/* Partner Banks icons */}
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">Наши банки-партнеры:</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-red-50 text-red-600 border border-red-100">Kaspi.kz</span>
                    <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-100">Halyk Bank</span>
                    <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-fuchsia-100 text-fuchsia-800 border border-fuchsia-200">Forte Bank</span>
                    <span className="inline-flex items-center text-[10px] font-bold px-2 py-1 rounded bg-orange-50 text-orange-600 border border-orange-100">Jusan</span>
                  </div>
                </div>
              </div>

              {/* Box 2: ENPF Card */}
              <div className="rounded-2xl bg-white border border-gray-150 p-5 space-y-4 shadow-xs hover:border-blue-500 hover:shadow-xs transition-all">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <span className="font-extrabold text-[#0062a3] text-sm">₸</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-tight">Оплата за счет ЕНПФ</h4>
                    <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider block mt-0.5">Пенсионные накопления</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-gray-600">
                  <p className="font-medium text-gray-800">Лечение зубов за счет пенсионных:</p>
                  <ul className="space-y-1.5 pl-1">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">✓</span>
                      <span>Оплачивайте лечение <strong>без кредитов и долгов</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">✓</span>
                      <span>Можно использовать накопления родственников</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold mt-0.5">✓</span>
                      <span>Оформление через платформу <strong>enpf-otbasy.kz</strong></span>
                    </li>
                  </ul>
                </div>

                {/* ENPF badge info */}
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-2">ПОЛНОЕ СОПРОВОЖДЕНИЕ КЛИНИКИ:</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded bg-blue-50 text-[#0062a3] border border-blue-100">ЕНПФ / Отбасы</span>
                    <span className="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-100">Без посредников</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Submit button */}
            <div className="pt-4">
              <button
                onClick={() => onOpenModal("Заявка на рассрочку")}
                className="w-full sm:w-auto px-8 h-13 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
              >
                Оформить рассрочку
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
