import React, { useState } from "react";
import { Phone, MapPin, Instagram, Check, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function ContactFooter() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+7 (");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [errorFlag, setErrorFlag] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;
    if (!input.startsWith("+7 (")) {
      input = "+7 (";
    }
    const digits = input.slice(4).replace(/\D/g, "");
    let formatted = "+7 (";
    if (digits.length > 0) {
      const area = digits.slice(0, 3);
      formatted += area;
      if (digits.length >= 3) {
        formatted += ") ";
        const firstPart = digits.slice(3, 6);
        formatted += firstPart;
        if (digits.length >= 6) {
          formatted += "-";
          const secondPart = digits.slice(6, 8);
          formatted += secondPart;
          if (digits.length >= 8) {
            formatted += "-";
            const thirdPart = digits.slice(8, 10);
            formatted += thirdPart;
          }
        }
      }
    }
    setPhone(formatted);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorFlag("Пожалуйста, введите ваше имя");
      return;
    }
    const digitsCount = phone.replace(/\D/g, "").length;
    if (digitsCount < 11) {
      setErrorFlag("Пожалуйста, введите корректный номер телефона");
      return;
    }

    setErrorFlag("");
    setSubmitted(true);
    console.log("Contact form submitted:", { name, phone });
  };

  return (
    <footer id="contact" className="py-16 bg-[#daffc7]/20 border-t border-[#daffc7]/40 text-[#1f1f1f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Form: Booking Appointment Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#daffc7]/30 flex flex-col justify-center">
            {!submitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl sm:text-3.5xl font-black text-gray-900 tracking-tight leading-tight">
                    <span className="text-[#4cb814]">Запишитесь на консультацию</span> прямо сейчас
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-500">
                    Оставьте контактные данные, и координатор нашей клиники свяжется с вами для записи в удобное время!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">
                      Как вас зовут?
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Имя"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">
                      Номер телефона
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="+7 (777) 000-00-00"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden text-sm"
                      required
                    />
                  </div>
                </div>

                {errorFlag && (
                  <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                    {errorFlag}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-98"
                >
                  ЗАПИСАТЬСЯ НА ПРИЕМ
                </button>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4cb814] text-white mb-6 shadow-md">
                  <Check size={28} />
                </div>
                <h4 className="text-2xl font-bold text-[#1f1f1f]">Ваша заявка отправлена!</h4>
                <p className="mt-3 text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Имя: <strong>{name}</strong>, телефон: <strong>{phone}</strong> успешно зарегистрированы. Наш администратор перезвонит вам в течение 10 минут!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("+7 (");
                  }}
                  className="mt-6 px-6 h-10 border border-[#a5ca92] rounded-full text-xs font-semibold hover:bg-gray-50 transition-colors"
                >
                  Отправить еще одну заявку
                </button>
              </div>
            )}
          </div>

          {/* Right Cards: Clinical Contact Information */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-150 flex flex-col justify-between">
            <div className="space-y-6">


              {/* Working hours */}
              <div className="space-y-1">
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">Режим работы</span>
                <span className="block text-sm text-gray-700 font-medium">Понедельник — Воскресенье: 10:00 - 20:00</span>
              </div>

              {/* Address with 2gis integration */}
              <div className="space-y-1.5">
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">Адрес</span>
                <div className="flex items-start gap-1.5">
                  <MapPin size={16} className="text-[#4cb814] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-800 font-medium">Улица Чайковского, 120/64, Алматы</span>
                </div>
                <a
                  href="https://2gis.kz/almaty/inside/9430047375172076/firm/70000001096864805?m=76.93815%2C43.255919%2F20"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#4cb814] uppercase hover:underline"
                >
                  Построить маршрут в 2GIS <ArrowUpRight size={12} />
                </a>
              </div>

              {/* Phone and Call details */}
              <div className="space-y-1">
                <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">Телефоны</span>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-[#4cb814]" />
                  <a href="tel:+77770131633" className="text-base font-extrabold text-gray-900 hover:text-[#4cb814]">
                    +7 777 013 1633
                  </a>
                </div>
              </div>
            </div>

            {/* Socials connectors */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Следите за нами:</span>
              <div className="flex gap-3">
                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/dr.aznabakiyev" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-all active:scale-95"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>

                {/* WhatsApp */}
                <a 
                  href="https://wa.me/77770131633?text=Здравствуйте!%20Запишите%20меня%20пожалуйста%20на%20консультацию"
                  target="_blank" 
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white shadow-sm hover:bg-[#20ba5a] hover:shadow-md transition-all active:scale-95"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}
