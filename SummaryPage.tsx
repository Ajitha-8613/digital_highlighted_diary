import { useState } from "react";
import { store } from "@/lib/store";
import AppLayout from "@/components/AppLayout";
import { BarChart3, TrendingUp, BookOpen, Hash, Download } from "lucide-react";

const SummaryPage = () => {
  const [period, setPeriod] = useState<"week" | "month" | "all" | "custom">("week");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const summary = store.generateSummary(period, startDate, endDate);

  const downloadSummary = () => {
    const text = `
Aurelia Diary Summary
=====================
Period: ${period}
Total Entries: ${summary.totalEntries}
Total Words: ${summary.totalWords}
Average Words: ${summary.avgWords}

Emotional Analysis:
${summary.moodAnalysis}

Top Keywords:
${summary.topKeywords.map((k) => `- ${k.word} (${k.count}x)`).join("\n")}

Highlights: ${summary.highlights.length}
${summary.highlights.map((h) => `- "${h.text}" (${h.date})`).join("\n")}
    `.trim();

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aurelia-summary-${period}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold text-foreground">
          <BarChart3 size={24} className="text-primary" /> Diary Summary
        </h2>

        {/* Period selector */}
        <div className="mb-6 flex flex-wrap gap-2">
          {(["week", "month", "all", "custom"] as const).map((p) => (
            <button key={p} onClick={() => setPeriod(p)} className={`rounded-xl px-4 py-2 text-sm font-medium capitalize transition ${period === p ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-muted"}`}>
              {p === "all" ? "All Time" : p}
            </button>
          ))}
        </div>

        {period === "custom" && (
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground outline-none" />
            <span className="text-sm text-muted-foreground">to</span>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="rounded-xl border border-border bg-card px-4 py-2 text-sm text-foreground outline-none" />
          </div>
        )}

        {/* Stats cards */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-card p-4 text-center shadow-card">
            <BookOpen size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-2xl font-bold text-foreground">{summary.totalEntries}</p>
            <p className="text-xs text-muted-foreground">Entries</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-card">
            <Hash size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-2xl font-bold text-foreground">{summary.totalWords}</p>
            <p className="text-xs text-muted-foreground">Words</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-card">
            <TrendingUp size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-2xl font-bold text-foreground">{summary.avgWords}</p>
            <p className="text-xs text-muted-foreground">Avg/Entry</p>
          </div>
          <div className="rounded-2xl bg-card p-4 text-center shadow-card">
            <span className="text-xl">✨</span>
            <p className="text-2xl font-bold text-foreground">{summary.highlights.length}</p>
            <p className="text-xs text-muted-foreground">Highlights</p>
          </div>
        </div>

        {/* Mood analysis */}
        <div className="mb-6 rounded-2xl bg-card p-6 shadow-card">
          <h3 className="mb-2 text-sm font-semibold text-foreground">Emotional Trend</h3>
          <p className="text-sm text-muted-foreground">{summary.moodAnalysis}</p>
        </div>

        {/* Top keywords */}
        {summary.topKeywords.length > 0 && (
          <div className="mb-6 rounded-2xl bg-card p-6 shadow-card">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Top Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {summary.topKeywords.map((k, i) => (
                <span key={i} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {k.word} ({k.count})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Highlights summary */}
        {summary.highlights.length > 0 && (
          <div className="mb-6 rounded-2xl bg-card p-6 shadow-card">
            <h3 className="mb-3 text-sm font-semibold text-foreground">Highlighted Memories</h3>
            <div className="space-y-2">
              {summary.highlights.slice(0, 10).map((h, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                  <span className="text-sm text-foreground">"{h.text.substring(0, 50)}"</span>
                  <span className="text-xs text-muted-foreground">{h.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Download */}
        <button onClick={downloadSummary} className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted">
          <Download size={16} /> Download Summary
        </button>
      </div>
    </AppLayout>
  );
};

export default SummaryPage;
