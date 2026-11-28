import { useState } from "react";
import { createPortal } from "react-dom";
import Calendar from "./Calendar";
import FooterCTABar from "./FooterCTABar";
import StepIndicator from "./StepIndicator";
import SuccessModal from "./SuccessModal";

export default function Main() {
  const [{ timeOutput, isButtonDisabled }, setFooterInfo] = useState({
    timeOutput: <></>,
    isButtonDisabled: true,
  });
  const [modalInfo, setModalInfo] = useState({ show: false, text: "" });

  function setShowModal(show) {
    setModalInfo((prev) => {
      return { show: show, text: prev.text };
    });
  }
  function setModalText(text) {
    setModalInfo((prev) => {
      return { show: prev.show, text: text };
    });
  }

  function setTimeOutput(timeOutput) {
    setFooterInfo((prev) => {
      return { ...prev, timeOutput: timeOutput };
    });
  }
  function setIsFooterButtonDisabled(isButtonDisabled) {
    setFooterInfo((prev) => {
      return { ...prev, isButtonDisabled: isButtonDisabled };
    });
  }

  return (
    <main className="main">
      <StepIndicator />

      <div className="content">
        <div className="header-row">
          <button className="back-button">&larr; Назад</button>
          <span className="title">Выберите время записи</span>
        </div>

        <Calendar
          setTimeOutput={setTimeOutput}
          setModalText={setModalText}
          setIsFooterButtonDisabled={setIsFooterButtonDisabled}
        />
        <FooterCTABar
          onNext={() => setShowModal(true)}
          isButtonDisabled={isButtonDisabled}
          timeOutput={timeOutput}
        />
      </div>

      {modalInfo.show &&
        createPortal(
          <SuccessModal
            text={modalInfo.text}
            onClose={() => setShowModal(false)}
          />,
          document.querySelector("#place-modal"),
        )}
    </main>
  );
}
