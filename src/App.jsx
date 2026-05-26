import { useEffect, useState } from "react";

export default function App() {
  const [entries, setEntries] = useState([]);
  const [family, setFamily] = useState("");
  const [guests, setGuests] = useState("");
  const [menu, setMenu] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("mealTracker");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("mealTracker", JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!family || !menu || !date) return;

    const newEntry = {
      id: Date.now(),
      family,
      guests,
      menu,
      date
    };

    setEntries([newEntry, ...entries]);
    setFamily("");
    setGuests("");
    setMenu("");
    setDate("");
  };

  const latestByFamily = Object.values(
    entries.reduce((acc, e) => {
      if (!acc[e.family] || new Date(e.date) > new Date(acc[e.family].date)) {
        acc[e.family] = e;
      }
      return acc;
    }, {})
  );

  const sorted = [...latestByFamily].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", fontFamily: "Arial", padding: 20 }}>
      <h1>Meal Hosting Tracker</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        <input placeholder="Family" value={family} onChange={(e) => setFamily(e.target.value)} />
        <input placeholder="Guests" value={guests} onChange={(e) => setGuests(e.target.value)} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input placeholder="Menu" value={menu} onChange={(e) => setMenu(e.target.value)} />
        <button onClick={addEntry}>Add</button>
      </div>

      <h2>Who to Invite Next</h2>
      {sorted.map((e) => (
        <div key={e.id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10 }}>
          <b>{e.family}</b>
          <div>Last hosted: {e.date}</div>
        </div>
      ))}

      <h2>All Entries</h2>
      {entries.map((e) => (
        <div key={e.id} style={{ border: "1px solid #eee", padding: 10, marginBottom: 10 }}>
          <b>{e.family}</b>
          <div>{e.date}</div>
          <div>{e.menu}</div>
          {e.guests && <div>Guests: {e.guests}</div>}
        </div>
      ))}
    </div>
  );
}
