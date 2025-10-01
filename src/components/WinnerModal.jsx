import React from "react";

const WinnerModal = ({ show, onClose, message }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{message}</h2>
        <button onClick={onClose}>Exit</button>
      </div>
    </div>
  );
};

export default WinnerModal;
