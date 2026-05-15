import { useEffect, useState } from "react";

const venues = {
  villa: 170,
  restaurant: 110,
  beach: 200,
  luxury: 260,
};

const extras = {
  photo: 1200,
  video: 1800,
  dj: 600,
  host: 800,
  decor: 1500,
  cake: 400,
};

export default function App() {
  const [step, setStep] = useState(1);
  const [guests, setGuests] = useState(50);
  const [venue, setVenue] = useState("villa");
  const [selectedExtras, setSelectedExtras] = useState([]);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) tg.expand();
  }, []);

  const toggleExtra = (key) => {
    setSelectedExtras((prev) =>
      prev.includes(key)
        ? prev.filter((i) => i !== key)
        : [...prev, key]
    );
  };

  const calculate = () => {
    const base = guests * venues[venue];
    const extraCost = selectedExtras.reduce(
      (sum, key) => sum + extras[key],
      0
    );

    const total = base + extraCost;

    return {
      min: total,
      max: Math.round(total * 1.4),
    };
  };

  const result = calculate();

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      {step === 1 && (
        <div>
          <h1>💍 Wedding Budget Spain</h1>
          <button onClick={() => setStep(2)}>Start</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Guests: {guests}</h2>
          <input
            type="range"
            min="20"
            max="200"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />
          <button onClick={() => setStep(3)}>Next</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>Venue</h2>
          {Object.keys(venues).map((v) => (
            <button key={v} onClick={() => { setVenue(v); setStep(4); }}>
              {v}
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <div>
          <h2>Extras</h2>
          {Object.keys(extras).map((e) => (
            <label key={e} style={{ display: "block" }}>
              <input
                type="checkbox"
                checked={selectedExtras.includes(e)}
                onChange={() => toggleExtra(e)}
              />
              {e}
            </label>
          ))}

          <button onClick={() => setStep(5)}>Calculate</button>
        </div>
      )}

      {step === 5 && (
        <div>
          <h1>💰 Result</h1>
          <h2>€{result.min} – €{result.max}</h2>
          <button onClick={() => setStep(1)}>Restart</button>
        </div>
      )}
    </div>
  );
}
