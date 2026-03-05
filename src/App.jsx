import { useState } from "react";

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  return (
    <div className="app">
      <header className="app-header">
        <h1>NGO Event Explorer</h1>
        <p>Find and register for community events near you.</p>
      </header>

      <main>
        {loading ? (
          <p className="muted">Loading events…</p>
        ) : events.length === 0 ? (
          <p className="muted">No events yet. Check back soon.</p>
        ) : (
          <ul className="event-list">
            {events.map((e) => (
              <li key={e.id}>{e.title}</li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
