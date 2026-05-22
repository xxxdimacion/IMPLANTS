import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  source?: string;
}

export default function AppointmentModal({
  isOpen,
  onClose,
  title = "Запишитесь на консультацию",
  source = "modal"
}: AppointmentModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+7 (");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [errorFlag, setErrorFlag] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;
    
    // Always start with +7 (7
    if (!input.startsWith("+7 (")) {
      input = "+7 (";
    }

    // Strip out non-digits after +7
    const digits = input.slice(4).replace(/\D/g, "");
    
    let formatted = "+7 (";
    if (digits.length > 0) {
      // Force first digit of area code to be 7 if typed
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorFlag("Пожалуйста, введите ваше имя");
      return;
    }
    const digitsCount = phone.replace(/\D/g, "").length;
    if (digitsCount < 11) {
      setErrorFlag("Пожалуйста, введите корректный номер телефона (11 цифр)");
      return;
    }


    setErrorFlag("");
    setSubmitted(true);
    
    // In a real application, you would submit to backend route
    console.log("Submitted lead:", { name, phone, agreed, source });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Underlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[25px] bg-[#daffc7] text-[#1f1f1f] shadow-2xl md:grid md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 border border-[#a5ca92] text-[#1f1f1f] shadow-xs hover:bg-[#4cb814] hover:text-white transition-colors duration-200"
            aria-label="Закрыть"
          >
            <X size={18} />
          </button>

          {/* Left Side: Founders Visual Info */}
          <div className="relative hidden h-full min-h-[400px] bg-sky-100 md:block">
            <img
              src="https://static.tildacdn.pro/tild6635-3233-4561-b362-386563383265/GLM05818_resized.jpg"
              alt="Данияр и Александра Даутовы"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Founders label */}
            <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/95 p-3 shadow-md backdrop-blur-xs">
              <span className="block text-sm font-semibold text-gray-800">
                Данияр и Александра Даутовы
              </span>
              <span className="block text-xs text-[#4cb814]">
                основатели клиники Dr. Aznabakiyev
              </span>
            </div>
          </div>

          {/* Right Side: Form Content */}
          <div className="flex flex-col justify-center p-6 sm:p-10 bg-[#daffc7]">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#1f1f1f] sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-[#434343]">
                    Оставьте заявку — мы свяжемся с вами в течение 10 минут, ответим на все вопросы и подберем удобное время.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                      Как вас зовут? *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ваше имя"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 placeholder-gray-400 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">
                      Номер телефона *
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="+7 (777) 000-00-00"
                      className="w-full h-12 px-4 rounded-xl border border-[#a5ca92] bg-white text-gray-900 placeholder-gray-400 focus:border-[#4cb814] focus:ring-1 focus:ring-[#4cb814] outline-hidden transition-all duration-200"
                    />
                  </div>
                </div>

                {errorFlag && (
                  <p className="text-xs font-medium text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200 fade-in">
                    {errorFlag}
                  </p>
                )}



                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#4cb814] text-white font-semibold text-sm tracking-wider uppercase shadow-md hover:bg-[#419615] hover:shadow-lg focus:outline-hidden focus:ring-2 focus:ring-[#4cb814] focus:ring-offset-2 transition-all duration-300 transform active:scale-98"
                >
                  Записаться на прием
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4cb814] text-white mb-6 shadow-md">
                  <Check size={28} />
                </div>
                <h4 className="text-2xl font-bold text-[#1f1f1f]">
                  Спасибо за заявку!
                </h4>
                <p className="mt-3 text-sm text-[#434343] leading-relaxed">
                  Мы получили ваши контакты и уже готовим индивидуальное предложение. Наш координатор свяжется с вами в течение 10 минут на номер <strong className="text-gray-900">{phone}</strong>.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("+7 (");
                    onClose();
                  }}
                  className="mt-8 px-6 h-11 border border-[#a5ca92] bg-white rounded-full text-sm font-medium hover:bg-gray-55 transition-all duration-200"
                >
                  Вернуться на сайт
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
