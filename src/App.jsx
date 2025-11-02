import React, { useEffect, useState, useMemo } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from public API
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  // Filter by search query (name or email)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [users, query]);

  // UI
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <header className="max-w-5xl mx-auto mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
          VentureLync — User Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Fetching users from JSONPlaceholder API
        </p>
      </header>

      <main className="max-w-5xl mx-auto">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="Search by name or email..."
            className="flex-1 p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className="text-gray-600 text-sm">
            Results: <strong>{filtered.length}</strong>
          </span>
        </div>

        {/* Loading / Error */}
        {loading && (
          <div className="text-center py-20 text-gray-600">
            Loading users...
          </div>
        )}
        {error && (
          <div className="text-center py-6 text-red-600">Error: {error}</div>
        )}

        {/* User Grid */}
        {!loading && !error && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((user) => (
              <article
                key={user.id}
                className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-lg font-bold text-blue-600">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.company?.name}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-700 space-y-1">
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href={`mailto:${user.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {user.email}
                    </a>
                  </p>
                  <p>
                    <strong>Website:</strong>{" "}
                    <a
                      href={`http://${user.website}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {user.website}
                    </a>
                  </p>
                  <p>
                    <strong>City:</strong> {user.address?.city}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <footer className="max-w-5xl mx-auto text-center mt-8 text-gray-400 text-sm">
        Built with React + Vite + TailwindCSS • API: jsonplaceholder.typicode.com
      </footer>
    </div>
  );
}

export default App;
