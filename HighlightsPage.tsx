import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "@/lib/store";
import AppLayout from "@/components/AppLayout";
import { Sparkles, Trash2 } from "lucide-react";

const HighlightsPage = () => {
  const navigate = useNavigate();
  const [entries, setEntries] = useState(store.getEntries());
  const [filterDate, setFilterDate] = useState("");

  const allHighlights = entries.flatMap((e) =>
    (e.highlights || []).map((h) => ({ ...h, entryTitle: e.title, entryDate: e.date, entryId: e.id }))
  );

  const filtered = filterDate
    ? allHighlights.filter((h) => h.date.includes(filterDate) || h.entryDate.includes(filterDate))
    : allHighlights;

  const removeHighlight = (entryId: number, highlightId: number) => {
    if (!confirm("Remove this highlight?")) return;
    const entry = store.getEntryById(entryId);
    if (entry) {
      entry.highlights = entry.highlights.filter((h) => h.id !== highlightId);
      store.updateEntry(entry);
      setEntries(store.getEntries());
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-foreground">
            <Sparkles size={24} className="text-primary" /> Highlights
          </h2>
          <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground outline-none" />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <Sparkles size={40} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-lg font-medium text-foreground">No highlights yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Select text in the diary editor and click "Highlight" to create highlights</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((h) => (
              <div key={h.id} className="group rounded-2xl bg-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elevated">
                <div className="mb-2 flex items-start justify-between">
                  <span className="rounded-full px-3 py-1 text-sm font-medium" style={{ backgroundColor: h.color + "40" }}>
                    {h.text}
                  </span>
                  <button onClick={() => removeHighlight(h.entryId, h.id)} className="rounded p-1 text-muted-foreground opacity-0 transition hover:text-destructive group-hover:opacity-100">
                    <Trash2 size={14} />
                  </button>
                </div>
                {h.entryTitle && <p className="text-xs font-medium text-foreground">{h.entryTitle}</p>}
                <p className="mt-1 text-xs text-muted-foreground">{h.entryDate}</p>
                <button onClick={() => navigate(`/editor/${h.entryId}`)} className="mt-2 text-xs text-primary hover:underline">View diary →</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default HighlightsPage;
