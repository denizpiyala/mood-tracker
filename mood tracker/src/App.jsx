import { useEffect, useState } from "react";
import "./App.css";

const STORAGE_KEY = "mood-tracker-entries-v1";

export default function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [text, setText] = useState("");
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const moods = [
    { emoji: "😴", label: "yorgun" },
    { emoji: "😊", label: "mutlu" },
    { emoji: "😢", label: "üzgün" },
    { emoji: "😡", label: "sinirli" },
  ];

  const saveEntry = () => {
    if (!selectedMood) return;
    const newEntry = {
      mood: selectedMood,
      text: text || "(not yok)",
      date: new Date().toLocaleDateString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setText("");
    setSelectedMood(null);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // localStorage not available
    }
  }, [entries]);

  return (
    <div className="app">
      <h1>Günün nasıl geçti?</h1>
      <div className="moods">
        {moods.map((mood, index) => (
          <div
            key={index}
            className={`mood ${selectedMood?.label === mood.label ? "selected" : ""}`}
            onClick={() => setSelectedMood(mood)}
          >
            <span className="emoji">{mood.emoji}</span>
            <p>{mood.label}</p>
          </div>
        ))}
      </div>

      {selectedMood ? (
        <div className="editor">
          <h2>Seçtiğin mood: {selectedMood.label}</h2>
          <textarea
            placeholder="Bir şeyler yaz..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={saveEntry}>kaydet</button>
          <button className="back" onClick={() => setSelectedMood(null)}>
            tekrar seç
          </button>
        </div>
      ) : (
        <p>Bir mood seçmek için bir emoji tıklayın.</p>
      )}

      {entries.length > 0 && (
        <div className="entries">
          <h3>Geçmiş Kaydedilenler</h3>
          {entries.map((entry, index) => (
            <div className="entry" key={index}>
              <span className="emoji">{entry.mood.emoji}</span>
              <div>
                <p>{entry.mood.label} • {entry.date}</p>
                <p>{entry.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
