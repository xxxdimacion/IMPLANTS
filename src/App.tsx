import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Myths from "./components/Myths";
import ImplantTypes from "./components/ImplantTypes";
import FoundersMessage from "./components/FoundersMessage";
import DoctorSection from "./components/DoctorSection";
import ImplantDistributor from "./components/ImplantDistributor";
import WorksSlider from "./components/WorksSlider";
import ContactFooter from "./components/ContactFooter";
import AppointmentModal from "./components/AppointmentModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Записаться на консультацию");
  const [modalSource, setModalSource] = useState("general");

  const handleOpenModal = (title?: string, source?: string) => {
    if (title) {
      setModalTitle(title);
    } else {
      setModalTitle("Записаться на консультацию");
    }
    if (source) {
      setModalSource(source);
    } else {
      setModalSource("general");
    }
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans selection:bg-[#daffc7] selection:text-[#1f1f1f]">
      
      {/* Dental Clinic Header Navigation bar */}
      <Header onOpenModal={(title) => handleOpenModal(title, "header")} />
      
      {/* Dynamic content sections */}
      <main className="flex-1 pt-[72px]">
        {/* Hero Segment */}
        <Hero />
        
        {/* Implant Types: All-on-4 and All-on-6 */}
        <ImplantTypes onOpenModal={(title) => handleOpenModal(title, "implant_types")} />

        {/* Myths vs Facts debunking section */}
        <Myths />

        {/* Founders message & Installment pricing offer */}
        <FoundersMessage onOpenModal={(title) => handleOpenModal(title, "founders")} />
        
        {/* Implant Distributor Certificate & Quality highlight */}
        <ImplantDistributor onOpenModal={(title, brand) => handleOpenModal(title, `distributor_${brand}`)} />

        {/* Under direction of Chief Surgeon Section */}
        <DoctorSection onOpenModal={(title) => handleOpenModal(title, "doctor_block")} />

        {/* Real life Before & After Slider Gallery */}
        <WorksSlider />
        
        {/* Lead capturing Footer address map information */}
        <ContactFooter />
      </main>

      {/* Structured Lead dialog popup modal */}
      <AppointmentModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={modalTitle}
        source={modalSource}
      />
    </div>
  );
}
