import React from 'react'

const header = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: "50px", alignItems: "center" }}>
      <img src="src/assets/logo (1).svg" alt="alt" />

      <p style={{ width: "153px" }}>Лучшие цены в интернет-магазинах </p>

      <select style={{ padding: "10px", backgroundColor: "orange", color: "white", border: "5px solid" }}>
        <option>Каталог товаров</option>
      </select>

      <input type="text" placeholder='O, Поиск товаров' style={{ backgroundColor: "#F2F5F9", border: "5px solid" }} />

      <img src="src/assets/Button (1).svg" alt="" />

      <img src="src/assets/Button (2).svg" alt="" />

      <img src="src/assets/Button.svg" alt="" />

    </div>
  )
}

export default header