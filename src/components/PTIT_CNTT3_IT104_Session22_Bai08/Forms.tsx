import React from "react";

export default function Forms() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <form style={{ width: "350px" }}>
        <h1>Dang ky tai khoan</h1>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div>Email</div>
            <input type="text" />
          </div>
          <div>
            <div>Mat khau</div>
            <input type="password" />
          </div>
        </div>

        <div>
          <div>Ho va ten</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Vi du: Nguyen Van A"
          />
        </div>
        <div>
          <div>Dia chi</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Vi du: 123 Nguyen Van B, Q1, TP.HCM"
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div>Thanh pho</div>
            <select id="">
              <option value="">Ha Noi</option>
            </select>
          </div>
          <div>
            <div>Quan</div>
            <select id="">
              <option value="">Dong Da</option>
            </select>
          </div>
          <div>
            <div>Ma Buu dien</div>
            <input type="text" />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
