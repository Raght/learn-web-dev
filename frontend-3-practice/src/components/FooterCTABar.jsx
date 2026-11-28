export default function FooterCTABar({ timeOutput, isButtonDisabled, onNext }) {
  return (
    <>
      <div className="footer-cta-bar">
        <div className="selected-time-output">{timeOutput}</div>
        <button
          className="button-primary"
          disabled={isButtonDisabled}
          onClick={onNext}
        >
          Далее &rarr;
        </button>
      </div>
    </>
  );
}
