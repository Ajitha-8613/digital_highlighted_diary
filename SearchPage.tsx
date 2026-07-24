import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "@/lib/store";
import { Search as SearchIcon } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const SearchPage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const entries = store.getEntries();

  const filtered = entries.filter((e) => {
    const matchText = !query || e.text.toLowerCase().includes(query.toLowerCase()) || e.title?.toLowerCase().includes(query.toLowerCase()) || e.summary?.toLowerCase().includes(query.toLowerCase());

    let matchDate = true;
    if (dateFrom) {
      matchDate = matchDate && e.createdAt >= new Date(dateFrom).getTime();
    }
    if (dateTo) {
      matchDate = matchDate && e.createdAt <= new Date(dateTo).getTime() + 86400000;
    }

    if (filter === "summary") return e.summary && matchText && matchDate;
    if (filter === "highlight") return e.highlights && e.highlights.length > 0 && matchText && matchDate;
    return matchText && matchDate;
  });

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h2 className="mb-6 text-2xl font-semibold text-foreground">Search Memories</h2>

        {/* Search bar */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon size={16} className="absolute left-3 top-3.5 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search keywords..." className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none">
            <option value="all">All Entries</option>
            <option value="summary">Summaries</option>
            <option value="highlight">Highlights Only</option>
          </select>
        </div>

        {/* Date range */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="text-sm text-muted-foreground">Date range:</label>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground outline-none" />
          <span className="text-sm text-muted-foreground">to</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground outline-none" />
          {(dateFrom || dateTo) && (
            <button onClick={() => { setDateFrom(""); setDateTo(""); }} className="text-xs text-primary hover:underline">Clear dates</button>
          )}
        </div>

        {/* Results */}
        <p className="mb-4 text-sm text-muted-foreground">{filtered.length} result{filtered.length !== 1 ? "s" : ""} found</p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <SearchIcon size={40} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-lg font-medium text-foreground">No results found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try different keywords or adjust your filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((entry) => (
              <div key={entry.id} onClick={() => navigate(`/editor/${entry.id}`)} className="cursor-pointer rounded-2xl border-l-4 bg-card p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated" style={{ borderLeftColor: entry.highlightColor || "hsl(var(--primary))" }}>
                <div className="flex items-center justify-between">
                  <strong className="text-sm text-foreground">{entry.date}</strong>
                  <span className="text-xs text-muted-foreground">{entry.wordCount} words</span>
                </div>
                {entry.title && <p className="mt-1 text-sm font-medium text-foreground">{entry.title}</p>}
                <p className="mt-1 text-sm text-muted-foreground">{entry.text.substring(0, 150)}...</p>
                {entry.highlights && entry.highlights.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {entry.highlights.slice(0, 3).map((h) => (
                      <span key={h.id} className="rounded-full px-2 py-0.5 text-xs" style={{ backgroundColor: h.color + "40" }}>{h.text.substring(0, 20)}</span>
                    ))}
                  </div>
                )}
                {entry.summary && <p className="mt-1 text-xs italic text-primary">Summary: {entry.summary}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default SearchPage;
