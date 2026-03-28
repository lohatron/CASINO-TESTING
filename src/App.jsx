import React, { useState } from "react";

const App = () => {
  const [coin, setCoin] = useState(50);

  const [chance, setChance] = useState({
    glock: 5.00, 
  });
  const [bonus,setBonus] = useState(0)

  const [coolText,setCoolText] = useState("LETS GO GAMBLING")

  const [slot1, setSlot1] = useState("🎱");
  const [slot2, setSlot2] = useState("🎱");
  const [slot3, setSlot3] = useState("🎱");

  const [border, setBorder] = useState("none");

  const moreGold = () => {
    if (coin >= 20 && chance.glock > 1) {
      setCoin((prev) => prev - 20);
      setChance((prev) => ({
        glock: +(prev.glock - 0.33).toFixed(2),
      }));
    }
  };

  const moreGlock = () => {
    if (coin >= 20 && chance.glock < 9) {
      setCoin((prev) => prev - 20);
      setChance((prev) => ({
        glock: +(prev.glock + 0.33).toFixed(2),
      }));
    }
  };

  const rollHandle = () => {
    if (coin < 10) return;

    const r1 = Math.floor(Math.random() * 10);
    const r2 = Math.floor(Math.random() * 10);
    const r3 = Math.floor(Math.random() * 10);

    const s1 = r1 < chance.glock ? "🔫" : "💰";
    const s2 = r2 < chance.glock ? "🔫" : "💰";
    const s3 = r3 < chance.glock ? "🔫" : "💰";

    setSlot1(s1);
    setSlot2(s2);
    setSlot3(s3);

    setCoin((prev) => prev - 10);

    if (s1 === s2 && s2 === s3) {
      setCoin((prev) => prev + 29 + bonus);
      setBorder("6px solid lime");
    } else {
      setBorder("6px solid red");
      if (coin < 11) {
        setCoolText("YOU BANKCRUPT")
      }

    }

    setTimeout(() => setBorder("none"), 150);
    setBonus(0)
  };

  const RESET = () => {
    setChance({
      glock: 5.00, 
    })
    setCoin(50)
    setBonus(0)
  }
  
  const BONUSHANDLE = () => {
    if (coin >= 15) {
      setBonus(bonus + 30)
      setCoin(coin - 15)
    }
  }

  return (
    <>
      <ul>
        <li>🔫 Glock chance: {chance.glock}</li>
        <li>💰 Gold chance: {(10 - chance.glock).toFixed(2)}</li>
        <li>🎁 Bonus reward current value: {bonus}</li>
      </ul>

      <button onClick={moreGold}>more gold (20 coin cost per)</button>
      <button onClick={moreGlock}>more glock (20 coin cost per)</button>
      <button onClick={BONUSHANDLE}>add bonus reward(15 coin cost per)</button>

      <br />
      <p>bonus reward give 30 coins if you get won,on every roll end(win or lose) it get reset</p>
      <hr />

      <p>Your coins: {coin}</p>

      <p
        style={{
          border,
          padding: "10px",
          display: "inline-block",
        }}
      >
        <span style={{ fontSize: "80px" }}>{slot1}</span>
        <span style={{ fontSize: "80px" }}>{slot2}</span>
        <span style={{ fontSize: "80px" }}>{slot3}</span>
      </p>

      <br />

      <button onClick={rollHandle} type="confirm">ROLL IT</button>

      <button onClick={RESET}>reset</button>

      <h1>
        {coolText}
      </h1>
    </>
  )
}

export default App
