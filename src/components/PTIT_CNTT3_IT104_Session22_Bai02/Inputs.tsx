import React from "react";
import Form from "react-bootstrap/Form";

export default function Inputs() {
  return (
    <div>
      <Form.Control size="lg" type="text" placeholder="input co lon" />
      <br />
      <Form.Control type="text" placeholder="input co vua" />
      <br />
      <Form.Control size="sm" type="text" placeholder="input co nho" />
    </div>
  );
}
