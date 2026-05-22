import React, { useState, useEffect } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Hero() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+7 (");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [errorFlag, setErrorFlag] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = [
    "https://i.ibb.co/5hcDJ7n3/IMG-4261.jpg",
    "https://i.ibb.co/Vp3ZhHWQ/IMG-4264.jpg",
    "https://i.ibb.co/ZpzHrXNT/IMG-4268.jpg"
  ];

  // Auto transition for hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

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

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorFlag("Пожалуйста, введите ваше имя");
      return;
    }
    const digitsCount = phone.replace(/\D/g, "").length;
    if (digitsCount < 11) {
      setErrorFlag("Пожалуйста, ведите корректный номер телефона");
      return;
    }


    setErrorFlag("");
    setSubmitted(true);
    console.log("Consultation submitted:", { name, phone });
  };

  return (
    <section className="pt-16 sm:pt-20 pb-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Card Container */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#ecffe3] p-6 sm:p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Content (Form, Tag, Title, Stats) */}
          <div className="lg:col-span-7 space-y-8 relative z-10">
            


            {/* Display Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Профессиональная имплантация без боли{" "}
              <span className="text-[#4cb814] block mt-1">
                All on 4 / All on 6 за короткий срок
              </span>
            </h2>

            {/* In-Line Lead Form */}
            <div className="bg-white/95 rounded-2xl p-6 shadow-xl border border-[#daffc7]/50 max-w-xl">
              {!submitted ? (
                <form onSubmit={handleConsultSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-800">
                    Получить расчет стоимости лечения
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ваше имя"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 placeholder-gray-400 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden text-sm"
                      required
                    />
                    
                    <input
                      type="text"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="+7 (777) 000-00-00"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 placeholder-gray-400 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden text-sm"
                      required
                    />
                  </div>

                  {errorFlag && (
                    <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                      {errorFlag}
                    </p>
                  )}



                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#4cb814] hover:bg-[#419615] text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow-md transition-all active:scale-98"
                  >
                    Заказать расчет цены
                  </button>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4cb814] text-white mb-4">
                    <Check size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-[#1f1f1f]">Заявка принята!</h4>
                  <p className="mt-2 text-xs text-[#434343]">
                    Спасибо за доверие, мы свяжемся с вами в течение 10 минут!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("+7 (");
                    }}
                    className="mt-4 px-4 py-1.5 border border-[#a5ca92] rounded-full text-xs font-semibold hover:bg-gray-50"
                  >
                    Отправить еще
                  </button>
                </div>
              )}
            </div>

            {/* Core Stats / Micro Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              {/* Badge 1 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 p-2.5 rounded-2xl bg-white border border-[#a5ca92]/40">
                <img
                  src="https://static.tildacdn.pro/tild3930-3038-4339-b432-633739323830/Group_2.png"
                  alt="99.5%"
                  className="w-9 h-9 object-contain"
                />
                <div className="text-center sm:text-left">
                  <span className="block text-sm sm:text-base font-bold text-[#1f1f1f] leading-none">99,5%</span>
                  <span className="block text-[10px] text-gray-500 leading-tight mt-0.5">приживаемость</span>
                </div>
              </div>

              {/* Badge 2 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 p-2.5 rounded-2xl bg-white border border-[#a5ca92]/40">
                <img
                  src="https://static.tildacdn.pro/tild3232-6261-4432-b538-393034653262/Group_3.png"
                  alt="2000+"
                  className="w-9 h-9 object-contain"
                />
                <div className="text-center sm:text-left">
                  <span className="block text-sm sm:text-base font-bold text-[#1f1f1f] leading-none">2000+</span>
                  <span className="block text-[10px] text-gray-500 leading-tight mt-0.5">установлено</span>
                </div>
              </div>

              {/* Badge 3 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 p-2.5 rounded-2xl bg-white border border-[#a5ca92]/40">
                <img
                  src="https://static.tildacdn.pro/tild3938-3638-4862-b032-313762386139/Group_4.png"
                  alt="13 лет"
                  className="w-9 h-9 object-contain"
                />
                <div className="text-center sm:text-left">
                  <span className="block text-sm sm:text-base font-bold text-[#1f1f1f] leading-none">13 лет</span>
                  <span className="block text-[10px] text-gray-500 leading-tight mt-0.5">опыта</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Content (Premium Slider) */}
          <div className="lg:col-span-5 h-[340px] sm:h-[480px] w-full relative rounded-2xl overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide}
                src={heroSlides[activeSlide]}
                alt="Dr. Aznabakiyev Clinic"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
              />
            </AnimatePresence>

            {/* Bottom Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === i ? "w-6 bg-[#4cb814]" : "w-2 bg-white/70"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Left/Right controls */}
            <button
              onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 hover:text-green-500 transition-all shadow-xs"
              aria-label="Prev"
            >
              <ChevronLeft size={16} />
            </button>
            
            <button
              onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-800 hover:text-green-500 transition-all shadow-xs"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
