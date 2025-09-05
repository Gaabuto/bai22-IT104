import React from "react";
import Toast from "react-bootstrap/Toast";

export default function Toasts() {
  return (
    <div>
      <Toast>
        <Toast.Header>
          <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
          <strong className="me-auto">Canh bao</strong>
        </Toast.Header>
        <Toast.Body>Loi ket noi voi may chu.</Toast.Body>
      </Toast>
    </div>
  );
}
