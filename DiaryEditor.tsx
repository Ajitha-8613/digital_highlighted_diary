import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { store, type DiaryEntry, type HighlightItem, DIARY_TEMPLATES } from "@/lib/store";
import { ArrowLeft, Save, Trash2, Smile, Eye, Edit3, FileText, Type } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const PASTEL_THEMES = [
  { name: "Mint", value: "pastel-mint", cls: "bg-pastel-mint" },
  { name: "Rose", value: "pastel-rose", cls: "bg-pastel-rose" },
  { name: "Lavender", value: "pastel-lavender", cls: "bg-pastel-lavender" },
  { name: "Sky", value: "pastel-sky", cls: "bg-pastel-sky" },
  { name: "Peach", value: "pastel-peach", cls: "bg-pastel-peach" },
  { name: "Cream", value: "pastel-cream", cls: "bg-pastel-cream" },
  { name: "Sage", value: "pastel-sage", cls: "bg-pastel-sage" },
];

const FONTS = [
  { name: "Modern", value: "font-body" },
  { name: "Classic", value: "font-brand" },
  { name: "Elegant", value: "font-elegant" },
  { name: "Journal", value: "font-code" },
];

const FONT_SIZES = [
  { name: "Small", value: "text-sm" },
  { name: "Medium", value: "text-base" },
  { name: "Large", value: "text-lg" },
  { name: "X-Large", value: "text-xl" },
];

const EMOJIS = ["✨", "❤️", "😊", "🌸", "🌙", "☀️", "🦋", "🌿", "💫", "🎵", "📖", "🕊️", "🔥", "💪", "🌈", "🎨", "📝", "💡", "🌺", "⭐"];

const DiaryEditor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const autoSaveTimerRef = useRef<NodeJS.Timeout>();

  const existingEntry = id ? store.getEntryById(Number(id)) : null;

  const [title, setTitle] = useState(existingEntry?.title || "");
  const [text, setText] = useState(existingEntry?.text || "");
  const [font, setFont] = useState(existingEntry?.font || "font-body");
  const [fontSize, setFontSize] = useState(existingEntry?.fontSize || "text-base");
  const [theme, setTheme] = useState(existingEntry?.theme || "pastel-mint");
  const [highlightColor, setHighlightColor] = useState(existingEntry?.highlightColor || "#ffff00");
  const [highlights, setHighlights] = useState<HighlightItem[]>(existingEntry?.highlights || []);
  const [imageData, setImageData] = useState<string | undefined>(existingEntry?.imageData);
  const [imageSize, setImageSize] = useState(60); // percentage
  const [showEmojis, setShowEmojis] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [readMode, setReadMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [autoSaved, setAutoSaved] = useState(false);

  const dateStr = existingEntry?.date || new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  // Canvas setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (existingEntry?.canvasData) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = existingEntry.canvasData;
    }

    const startDraw = () => { drawingRef.current = true; };
    const stopDraw = () => { drawingRef.current = false; ctx.beginPath(); };
    const draw = (e: MouseEvent) => {
      if (!drawingRef.current) return;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#333";
      const rect = canvas.getBoundingClientRect();
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    };

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mouseup", stopDraw);
    canvas.addEventListener("mouseleave", stopDraw);
    canvas.addEventListener("mousemove", draw);
    return () => {
      canvas.removeEventListener("mousedown", startDraw);
      canvas.removeEventListener("mouseup", stopDraw);
      canvas.removeEventListener("mouseleave", stopDraw);
      canvas.removeEventListener("mousemove", draw);
    };
  }, []);

  // Auto-save
  useEffect(() => {
    if (!text.trim()) return;
    clearTimeout(autoSaveTimerRef.current);
    autoSaveTimerRef.current = setTimeout(() => {
      setAutoSaved(true);
      setTimeout(() => setAutoSaved(false), 2000);
    }, 5000);
    return () => clearTimeout(autoSaveTimerRef.current);
  }, [text]);

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && canvasRef.current) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImageData(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleHighlightSelection = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const selectedText = text.substring(textarea.selectionStart, textarea.selectionEnd);
    if (!selectedText.trim()) { alert("Select some text first to highlight"); return; }

    const newHighlight: HighlightItem = {
      id: Date.now(),
      text: selectedText.trim(),
      color: highlightColor,
      entryId: existingEntry?.id || Date.now(),
      date: dateStr,
    };
    setHighlights((prev) => [...prev, newHighlight]);
  };

  const removeHighlight = (hid: number) => {
    setHighlights((prev) => prev.filter((h) => h.id !== hid));
  };

  const handleSave = () => {
    if (!text.trim()) { alert("Write something first!"); return; }
    setSaving(true);

    const canvasData = canvasRef.current?.toDataURL() || undefined;
    const entry: DiaryEntry = {
      id: existingEntry?.id || Date.now(),
      title: title.trim(),
      text,
      date: dateStr,
      font,
      fontSize,
      theme,
      summary: text.split(".")[0].substring(0, 100),
      highlightColor,
      highlights,
      imageData,
      canvasData,
      wordCount,
      createdAt: existingEntry?.createdAt || Date.now(),
      updatedAt: Date.now(),
    };

    if (existingEntry) {
      store.updateEntry(entry);
    } else {
      store.addEntry(entry);
    }

    setTimeout(() => {
      setSaving(false);
      navigate("/home");
    }, 500);
  };

  const handleDelete = () => {
    if (existingEntry && confirm("Are you sure you want to delete this memory forever? This action cannot be undone.")) {
      store.deleteEntry(existingEntry.id);
      navigate("/home");
    }
  };

  const addEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
    setShowEmojis(false);
  };

  const applyTemplate = (content: string) => {
    if (text.trim() && !confirm("This will replace your current text. Continue?")) return;
    setText(content);
    setShowTemplates(false);
  };

  const themeClass = PASTEL_THEMES.find((t) => t.value === theme)?.cls || "bg-pastel-mint";

  // Saving overlay
  if (saving) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
        <div className="h-10 w-10 rounded-full border-4 border-muted border-t-primary animate-spinner" />
        <p className="text-sm text-muted-foreground">Saving your memory...</p>
      </div>
    );
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6">
        {/* Toolbar */}
        {!readMode && (
          <div className="mb-4 animate-fade-in space-y-3">
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/50 p-3">
              <select value={font} onChange={(e) => setFont(e.target.value)} className="rounded-lg border-0 bg-card px-3 py-2 text-sm text-foreground outline-none">
                {FONTS.map((f) => <option key={f.value} value={f.value}>{f.name}</option>)}
              </select>
              <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="rounded-lg border-0 bg-card px-3 py-2 text-sm text-foreground outline-none">
                {FONT_SIZES.map((s) => <option key={s.value} value={s.value}>{s.name}</option>)}
              </select>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} className="rounded-lg border-0 bg-card px-3 py-2 text-sm text-foreground outline-none">
                {PASTEL_THEMES.map((t) => <option key={t.value} value={t.value}>{t.name}</option>)}
              </select>
              <div className="flex items-center gap-1">
                <Type size={14} className="text-muted-foreground" />
                <input type="color" value={highlightColor} onChange={(e) => setHighlightColor(e.target.value)} className="h-8 w-8 cursor-pointer rounded border-0 p-0" />
              </div>
              <button onClick={() => setShowEmojis(!showEmojis)} className="rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-card" title="Emojis">
                <Smile size={16} />
              </button>
              <button onClick={() => setShowTemplates(!showTemplates)} className="rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-card" title="Templates">
                <FileText size={16} />
              </button>
              <button onClick={handleHighlightSelection} className="rounded-lg border border-border px-3 py-2 text-xs font-medium transition hover:bg-card" title="Highlight selected text">
                🖍️ Highlight
              </button>
            </div>

            {/* Word count & auto-save */}
            <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
              <span>{wordCount} words</span>
              {autoSaved && <span className="text-success">✓ Auto-saved draft</span>}
            </div>
          </div>
        )}

        {/* View mode toggle */}
        <div className="mb-4 flex gap-2">
          <button onClick={() => setReadMode(false)} className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${!readMode ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-muted"}`}>
            <Edit3 size={12} /> Edit
          </button>
          <button onClick={() => setReadMode(true)} className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${readMode ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-muted"}`}>
            <Eye size={12} /> Read
          </button>
        </div>

        {/* Emoji picker */}
        {showEmojis && (
          <div className="animate-fade-in mb-4 flex flex-wrap gap-2 rounded-xl bg-card p-3 shadow-card">
            {EMOJIS.map((e) => (
              <button key={e} onClick={() => addEmoji(e)} className="rounded-lg p-2 text-xl transition hover:bg-muted">{e}</button>
            ))}
          </div>
        )}

        {/* Templates */}
        {showTemplates && (
          <div className="animate-fade-in mb-4 grid grid-cols-2 gap-2 rounded-xl bg-card p-3 shadow-card sm:grid-cols-3">
            {DIARY_TEMPLATES.map((t) => (
              <button key={t.name} onClick={() => applyTemplate(t.content)} className="rounded-lg border border-border p-3 text-left text-xs transition hover:bg-muted">
                <span className="font-medium text-foreground">{t.name}</span>
                <p className="mt-1 line-clamp-2 text-muted-foreground">{t.content || "Start from scratch"}</p>
              </button>
            ))}
          </div>
        )}

        {/* Editor paper */}
        <div className={`${themeClass} rounded-2xl p-6 shadow-card transition-colors md:p-8`} style={{ boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)" }}>
          <p className="mb-2 text-xs font-medium text-foreground/50">{dateStr}</p>

          {readMode ? (
            <>
              {title && <h2 className={`${font} mb-4 text-2xl font-bold text-foreground`}>{title}</h2>}
              <div className={`${font} ${fontSize} min-h-[200px] whitespace-pre-wrap leading-relaxed text-foreground`}>
                {text || "Nothing written yet..."}
              </div>
            </>
          ) : (
            <>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Entry title (optional)"
                className={`${font} mb-3 w-full border-0 bg-transparent text-xl font-bold text-foreground outline-none placeholder:text-foreground/30`}
              />
              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Start writing your thoughts..."
                className={`${font} ${fontSize} w-full resize-none border-0 bg-transparent leading-relaxed text-foreground outline-none placeholder:text-foreground/30`}
                rows={12}
              />
            </>
          )}

          {/* Highlights display */}
          {highlights.length > 0 && (
            <div className="mt-4 border-t border-foreground/10 pt-3">
              <p className="mb-2 text-xs font-medium text-foreground/60">Highlights:</p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <span key={h.id} className="group relative inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: h.color + "50" }}>
                    {h.text.substring(0, 30)}{h.text.length > 30 ? "..." : ""}
                    {!readMode && (
                      <button onClick={() => removeHighlight(h.id)} className="ml-1 text-foreground/40 hover:text-destructive">×</button>
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Image */}
          {!readMode && (
            <div className="mt-4">
              <label className="mb-1 block text-xs text-foreground/60">Attach Image:</label>
              <input type="file" accept="image/*" onChange={handleImage} className="text-xs text-muted-foreground" />
            </div>
          )}
          {imageData && (
            <div className="mt-3">
              <img src={imageData} alt="Diary attachment" className="rounded-xl object-contain" style={{ maxHeight: "300px", width: `${imageSize}%` }} />
              {!readMode && (
                <div className="mt-2 flex items-center gap-3">
                  <label className="text-xs text-muted-foreground">Size:</label>
                  <input type="range" min={20} max={100} value={imageSize} onChange={(e) => setImageSize(Number(e.target.value))} className="flex-1" />
                  <button onClick={() => setImageData(undefined)} className="text-xs text-destructive hover:underline">Remove</button>
                </div>
              )}
            </div>
          )}

          {/* Canvas */}
          {!readMode && (
            <div className="mt-6">
              <label className="mb-1 block text-xs font-medium text-foreground/60">Quick Sketch:</label>
              <canvas ref={canvasRef} width={400} height={200} className="w-full max-w-[400px] cursor-crosshair rounded-lg border border-dashed border-foreground/20 bg-card" />
              <button onClick={clearCanvas} className="mt-1 text-xs text-muted-foreground hover:text-foreground">Clear sketch</button>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={handleSave} className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:scale-105 hover:shadow-elevated">
            <Save size={16} /> Save Entry
          </button>
          <button onClick={() => navigate("/home")} className="flex items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-muted">
            <ArrowLeft size={16} /> Back
          </button>
          {existingEntry && (
            <button onClick={handleDelete} className="flex items-center gap-2 rounded-xl border border-destructive px-6 py-3 text-sm font-medium text-destructive transition hover:bg-destructive/10">
              <Trash2 size={16} /> Delete
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default DiaryEditor;
