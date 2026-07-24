import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store, getRandomQuote, type DiaryEntry } from "@/lib/store";
import { BookOpen, Calendar, Star, ChevronLeft, ChevronRight } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const HomePage = () => {
  const navigate = useNavigate();
  const [quote, setQuote] = useState("");
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [calendarDate, setCalendarDate] = useState(new Date());
  const profile = store.getProfile();

  useEffect(() => {
    setQuote(getRandomQuote());
    setEntries(store.getEntries());
  }, []);

  // Highlight entries
  const highlightedEntries = entries.filter((e) => e.highlights && e.highlights.length > 0);
  const latestHighlight = highlightedEntries.length > 0 ? highlightedEntries[highlightedEntries.length - 1] : null;
  const recentEntries = entries.slice().reverse().slice(0, 6);

  // Calendar logic
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const getEntriesForDay = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return entries.filter((e) => e.date.includes(dateStr) || e.date.includes(`${day}/${month + 1}/${year}`));
  };

  return (
    <AppLayout>
      {/* Motivational quote marquee */}
      <div className="overflow-hidden border-b border-border bg-primary/5 py-2">
        <div className="animate-marquee whitespace-nowrap">
          <span className="mx-8 text-sm italic text-primary">✨ {quote} ✨</span>
          <span className="mx-8 text-sm italic text-primary">✨ {quote} ✨</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Welcome */}
        <div className="mb-6 animate-slide-up">
          <h2 className="text-2xl font-semibold text-foreground">
            Welcome{profile?.name ? `, ${profile.name}` : ""} 👋
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Your personal sanctuary for thoughts and memories</p>
        </div>

        {/* Highlight popup */}
        {latestHighlight && (
          <div
            onClick={() => navigate(`/editor/${latestHighlight.id}`)}
            className="mb-6 animate-pulse-glow cursor-pointer rounded-2xl gradient-primary px-5 py-4 text-primary-foreground transition hover:scale-[1.01]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium opacity-80">✨ Latest Highlight</p>
                <p className="mt-1 text-sm font-medium">
                  "{latestHighlight.highlights?.[0]?.text || latestHighlight.summary || latestHighlight.text.substring(0, 60)}"
                </p>
              </div>
              <span className="text-xs opacity-70">{latestHighlight.date}</span>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Quick actions */}
            <div className="mb-6 flex gap-3">
              <button onClick={() => navigate("/editor")} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:scale-105 hover:shadow-elevated">
                <BookOpen size={18} /> Write New Entry
              </button>
            </div>

            {/* Recent entries */}
            <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Entries</h3>
            {recentEntries.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
                <BookOpen size={40} className="mx-auto mb-3 text-muted-foreground" />
                <p className="text-muted-foreground">No entries yet. Start writing your first diary entry!</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {recentEntries.map((entry) => (
                  <div
                    key={entry.id}
                    onClick={() => navigate(`/editor/${entry.id}`)}
                    className="cursor-pointer rounded-2xl border-l-4 bg-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
                    style={{ borderLeftColor: entry.highlightColor || "hsl(var(--primary))" }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-foreground">{entry.date}</span>
                      {entry.highlights?.length > 0 && <span className="text-xs text-primary">✨ {entry.highlights.length}</span>}
                    </div>
                    {entry.title && <p className="mt-1 text-sm font-medium text-foreground">{entry.title}</p>}
                    <p className="mt-1 text-xs text-muted-foreground">{entry.text.substring(0, 80)}{entry.text.length > 80 ? "..." : ""}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{entry.wordCount} words</span>
                      {entry.imageData && <span className="text-xs text-muted-foreground">📷</span>}
                      {entry.canvasData && <span className="text-xs text-muted-foreground">🎨</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Recent highlights */}
            {highlightedEntries.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Highlights</h3>
                <div className="space-y-3">
                  {highlightedEntries.slice(-3).reverse().map((entry) => (
                    <div key={entry.id} onClick={() => navigate(`/editor/${entry.id}`)} className="cursor-pointer rounded-xl bg-card p-4 shadow-card transition hover:bg-muted/50">
                      <div className="flex flex-wrap gap-2">
                        {entry.highlights?.slice(0, 3).map((h) => (
                          <span key={h.id} className="rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: h.color + "40", color: h.color === "#ffff00" ? "#666" : h.color }}>
                            {h.text.substring(0, 30)}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">{entry.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar: Calendar */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-card p-5 shadow-card">
              <div className="mb-3 flex items-center justify-between">
                <button onClick={() => setCalendarDate(new Date(year, month - 1))} className="rounded-lg p-1 hover:bg-muted"><ChevronLeft size={16} /></button>
                <span className="text-sm font-semibold text-foreground">{monthNames[month]} {year}</span>
                <button onClick={() => setCalendarDate(new Date(year, month + 1))} className="rounded-lg p-1 hover:bg-muted"><ChevronRight size={16} /></button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <div key={i} className="py-1 font-medium text-muted-foreground">{d}</div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const hasEntries = getEntriesForDay(day).length > 0;
                  const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
                  return (
                    <div
                      key={day}
                      className={`rounded-lg py-1 text-xs transition ${
                        isToday ? "bg-primary font-bold text-primary-foreground" :
                        hasEntries ? "bg-primary/10 font-medium text-primary cursor-pointer hover:bg-primary/20" :
                        "text-foreground"
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-2xl bg-card p-5 shadow-card">
              <h4 className="mb-3 text-sm font-semibold text-foreground">Your Stats</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Total Entries</span><span className="font-medium text-foreground">{entries.length}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Total Words</span><span className="font-medium text-foreground">{entries.reduce((s, e) => s + (e.wordCount || 0), 0)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Highlights</span><span className="font-medium text-foreground">{entries.reduce((s, e) => s + (e.highlights?.length || 0), 0)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Storage</span><span className="font-medium text-foreground">{store.getStorageSize()} KB</span></div>
              </div>
            </div>

            {/* Quick feedback */}
            <button onClick={() => navigate("/feedback")} className="w-full rounded-xl border border-border bg-card py-3 text-sm font-medium text-foreground transition hover:bg-muted">
              💬 Give Feedback
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default HomePage;
