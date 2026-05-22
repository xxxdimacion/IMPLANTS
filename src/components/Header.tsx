import React, { useState, useEffect } from "react";
import { Phone, MapPin, Instagram, Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenModal: (title?: string) => void;
}

export default function Header({ onOpenModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll for premium fixed background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: "Имплантация", path: "#" },
    { name: "Гнатология", path: "#" },
    { name: "Элайнеры", path: "#" },
    { name: "Элайнеры Invisalign", path: "#" },
    { name: "Установка виниров", path: "#" },
    { name: "Циркониевые коронки", path: "#" },
    { name: "Самолигирующие брекеты", path: "#" },
    { name: "Лигатурные брекеты", path: "#" },
    { name: "Выравнивание зубов", path: "#" },
    { name: "Исправление зубов", path: "#" },
    { name: "Имплантация All on 6, All on 4", path: "#" }
  ];

  const companyLinks = [
    { name: "Главная", path: "#" },
    { name: "О клинике", path: "#" },
    { name: "Врачи", path: "#" },
    { name: "До/после", path: "#" },
    { name: "Подарочные карты", path: "#" },
    { name: "Цены", path: "#" },
    { name: "Оферта", path: "#" },
    { name: "Политика конфиденциальности", path: "#" },
    { name: "Контакты", path: "#contact" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/95 shadow-md backdrop-blur-md h-[70px] " 
            : "bg-white/80 backdrop-blur-xs h-[75px]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 select-none">
            <span className="text-xl font-bold tracking-tight text-black font-sans md:text-2xl">
              Dr. Aznabakiyev
            </span>
          </div>

          {/* Navigation & Contact Info - Desktop Only */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Static address info with link */}
            <div className="flex flex-col text-right pr-4 border-r border-gray-150">
              <span className="text-[11px] font-medium text-gray-500">Улица Чайковского, 120/64</span>
              <a 
                href="https://2gis.kz/almaty/inside/9430047375172076/firm/70000001096864805?m=76.93815%2C43.255919%2F20" 
                target="_blank" 
                rel="noreferrer"
                className="text-[10px] font-bold text-[#4cb814] uppercase hover:underline flex items-center justify-end gap-0.5"
              >
                Маршрут в 2GIS <ArrowUpRight size={8} />
              </a>
            </div>

            {/* Phone */}
            <a 
              href="tel:+77770131633" 
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-[#4cb814] transition-colors"
            >
              <Phone size={14} className="text-[#4cb814]" />
              +7 777 013 1633
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/dr.aznabakiyev" 
              target="_blank" 
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:border-[#4cb814] hover:text-[#4cb814] transition-all"
              aria-label="Instagram"
            >
              <Instagram size={15} />
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/77770131633?text=Здравствуйте!%20Запишите%20меня%20пожалуйста%20на%20консультацию"
              target="_blank" 
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-green-500 hover:border-green-500 hover:bg-green-50 transition-all"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>

            {/* Booking callout Button */}
            <button
              onClick={() => onOpenModal("Записаться на прием")}
              className="rounded-full bg-[#4cb814] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm hover:bg-[#419615] transition-all"
            >
              Записаться на прием
            </button>
          </div>

          {/* Hamburger Menu - Mobile Only */}
          <div className="lg:hidden flex items-center gap-3">
            <a 
              href="tel:+77770131633"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 active:bg-gray-100"
              aria-label="Call"
            >
              <Phone size={15} />
            </a>

            <a 
              href="https://www.instagram.com/dr.aznabakiyev" 
              target="_blank" 
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 active:bg-gray-100"
              aria-label="Instagram"
            >
              <Instagram size={15} />
            </a>
            
            <a 
              href="https://wa.me/77770131633?text=Здравствуйте!%20Запишите%20меня%20пожалуйста%20на%20консультацию"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-green-500 active:bg-green-50"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>


          </div>

        </div>
      </header>

      {/* Mobile Menu Slide-Over */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Dark transparency overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-gray-150 pb-4 mb-6">
                  <span className="text-lg font-bold tracking-tight text-[#1f1f1f]">
                    Dr. Aznabakiyev
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-full text-gray-500 hover:bg-gray-100 hover:text-[#4cb814]"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* List items block */}
                <nav className="space-y-4">
                  <a
                    href="#implant-types"
                    className="block text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#4cb814]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Имплантация
                  </a>
                  <a
                    href="#myths"
                    className="block text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#4cb814]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Гнатология
                  </a>
                  <a
                    href="#price"
                    className="block text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#4cb814]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Цены
                  </a>
                  <a
                    href="#do-posle"
                    className="block text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#4cb814]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Наши работы
                  </a>
                  <a
                    href="#contact"
                    className="block text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#4cb814]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Контакты
                  </a>
                </nav>
              </div>

              {/* Drawer footer details */}
              <div className="border-t border-gray-150 pt-6 space-y-6">
                <div className="space-y-1">
                  <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    Адрес Клиники
                  </span>
                  <span className="block text-sm text-gray-800">
                    Улица Чайковского, 120/64
                  </span>
                  <a
                    href="https://2gis.kz/almaty/inside/9430047375172076/firm/70000001096864805?m=76.93815%2C43.255919%2F20"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#4cb814] uppercase hover:underline"
                  >
                    построить маршрут <ArrowUpRight size={10} />
                  </a>
                </div>

                <div className="space-y-1">
                  <span className="block text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    Call-центр
                  </span>
                  <a
                    href="tel:+77770131633"
                    className="block text-base font-bold text-gray-900"
                  >
                    +7 777 013 1633
                  </a>
                </div>

                <div className="flex gap-4">
                  <a
                    href="https://wa.me/77770131633"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 h-11 flex items-center justify-center rounded-full bg-green-500 text-white font-medium text-xs uppercase tracking-wider gap-1 hover:bg-green-600 transition-colors"
                  >
                    WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal("Записаться на прием");
                    }}
                    className="flex-1 h-11 rounded-full bg-[#4cb814] text-white font-medium text-xs uppercase tracking-wider hover:bg-[#419615] transition-colors"
                  >
                    Запись
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
