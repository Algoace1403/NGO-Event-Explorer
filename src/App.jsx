import { useEffect, useState } from "react";

export default function App() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [registered, setRegistered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("all");

  // ✅ custom NGO-friendly titles (no latin)
  const NGO_TITLES = [
    "Blood Donation Drive",
    "Tree Plantation Campaign",
    "Women Empowerment Workshop",
    "Free Health Checkup Camp",
    "Clean City Initiative",
    "Education for All Program",
    "Animal Rescue Mission",
    "Food Distribution Drive",
    "Mental Health Awareness Session",
    "Disaster Relief Support",
    "Skill Development Workshop",
    "Youth Leadership Program",
  ];

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=12"
        );
        const data = await res.json();

        const mapped = data.map((post, index) => ({
          id: post.id, // ✅ still from API
          title: NGO_TITLES[index % NGO_TITLES.length], // ✅ replace latin title
          date:
          index < 6
            ? `2026-01-${String((index % 28) + 1).padStart(2, "0")}` // past
             : `2026-03-${String((index % 28) + 1).padStart(2, "0")}`, // upcoming
          location: ["Bengaluru", "Delhi", "Mumbai", "Chennai"][index % 4],
        }));

        setEvents(mapped);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  function toggleRegister(id) {
    setRegistered((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const filtered = events.filter((e) => {
    const matchesSearch = e.title
      .toLowerCase()
      .includes(search.toLowerCase());
  
    const eventDate = new Date(e.date);
    eventDate.setHours(0, 0, 0, 0);
  
    if (filterType === "upcoming") return matchesSearch && eventDate >= today;
    if (filterType === "past") return matchesSearch && eventDate < today;
  
    return matchesSearch;
  });

  return (
    <div className="page">
      <div className="header">
        <h1>NGO Event Explorer</h1>
        <p className="count">
          Registered: <b>{registered.length}</b>
        </p>
      </div>
      <div className="filters">
  <button
    className={filterType === "all" ? "filterBtn active" : "filterBtn"}
    onClick={() => setFilterType("all")}
  >
    All
  </button>

  <button
    className={filterType === "upcoming" ? "filterBtn active" : "filterBtn"}
    onClick={() => setFilterType("upcoming")}
  >
    Upcoming
  </button>

  <button
    className={filterType === "past" ? "filterBtn active" : "filterBtn"}
    onClick={() => setFilterType("past")}
  >
    Past
  </button>
</div>


      <div className="controls">
        <input
          className="search"
          placeholder="Search events by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="info">Loading events...</p>}

      {!loading && filtered.length === 0 && (
        <p className="info">No events found.</p>
      )}

      <div className="grid">
        {!loading &&
          filtered.map((event) => {
            const isReg = registered.includes(event.id);
            return (
              <div className="card" key={event.id}>
                <h3 className="title">{event.title}</h3>

                <div className="metaRow">
                  <span className="badge">📅 {event.date}</span>
                  <span className="badge">📍 {event.location}</span>
                </div>

                <button
                  className={isReg ? "btn registered" : "btn"}
                  onClick={() => toggleRegister(event.id)}
                >
                  {isReg ? "Registered ✅" : "Register"}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}