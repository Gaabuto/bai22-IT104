import React from "react";
import Dropdown from "react-bootstrap/Dropdown";

export default function Dropdowns() {
  return (
    <div>
      <Dropdown>
        <Dropdown.Toggle variant="success" id="dropdown-basic">
          Nguyen Van Nam
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">Cai Dat</Dropdown.Item>
          <Dropdown.Item href="#/action-2">Doi mat khau</Dropdown.Item>
          <Dropdown.Item href="#/action-3">Dang xuat</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}
