// Comprehensive localStorage store for Aurelia Diary

export interface UserProfile {
  name: string;
  phone: string;
  age: string;
  country: string;
  image?: string;
  language: string;
}

export interface DiaryEntry {
  id: number;
  title: string;
  text: string;
  date: string;
  font: string;
  fontSize: string;
  theme: string;
  summary: string;
  highlightColor: string;
  highlights: HighlightItem[];
  imageData?: string;
  canvasData?: string;
  template?: string;
  wordCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface HighlightItem {
  id: number;
  text: string;
  color: string;
  entryId: number;
  date: string;
}

export interface FeedbackItem {
  id: number;
  rating: number;
  text: string;
  date: string;
  userName: string;
}

export interface ThemePrefs {
  isDark: boolean;
  fontSize: string;
  fontFamily: string;
  bgTheme: string;
}

const KEYS = {
  email: "aurelia_email",
  pass: "aurelia_pass",
  profile: "aurelia_profile",
  entries: "aurelia_entries",
  theme: "aurelia_theme",
  feedback: "aurelia_feedback",
  quotes: "aurelia_custom_quotes",
  session: "aurelia_session",
  sessionExpiry: "aurelia_session_expiry",
};

const DEFAULT_QUOTES = [
  "The palest ink is better than the best memory.",
  "Write what should not be forgotten. — Isabel Allende",
  "Your life is a story, make it a bestseller.",
  "Journaling is like whispering to oneself and listening at the same time.",
  "Capture the beauty in the mundane.",
  "Fill your paper with the breathings of your heart. — William Wordsworth",
  "Start writing, no matter what. The water does not flow until the faucet is turned on.",
  "One day you will look back and realize every experience was a page worth keeping.",
  "A diary is a friend that never judges.",
  "The act of writing is the act of discovering what you believe.",
  "In the journal I do not just express myself more openly than I could to any person; I create myself.",
  "Keep a diary, and someday it'll keep you. — Mae West",
];

export const DIARY_TEMPLATES = [
  { name: "Blank", content: "" },
  { name: "Gratitude", content: "Today I am grateful for:\n1. \n2. \n3. \n\nWhat made me smile today:\n\nOne thing I learned:" },
  { name: "Reflection", content: "How am I feeling today?\n\nWhat happened today that I want to remember?\n\nWhat challenged me today?\n\nWhat am I looking forward to tomorrow?" },
  { name: "Goals", content: "Today's Goals:\n☐ \n☐ \n☐ \n\nProgress on long-term goals:\n\nWhat I accomplished today:" },
  { name: "Creative", content: "✨ Inspiration of the day:\n\n🎨 Creative ideas:\n\n📝 Story snippet / poem:\n\n🌟 Highlight of the day:" },
  { name: "Mood Journal", content: "Mood: [😊 😐 😢 😡 😴]\n\nEnergy Level: [1-10]\n\nWhat influenced my mood:\n\nSelf-care activities:\n\nAffirmation for tomorrow:" },
];

export const store = {
  // Auth
  getCredentials: () => ({
    email: localStorage.getItem(KEYS.email),
    pass: localStorage.getItem(KEYS.pass),
  }),
  setCredentials: (email: string, pass: string) => {
    localStorage.setItem(KEYS.email, email);
    localStorage.setItem(KEYS.pass, pass);
  },

  // Session management
  createSession: () => {
    const expiry = Date.now() + 30 * 60 * 1000; // 30 min
    localStorage.setItem(KEYS.session, "active");
    localStorage.setItem(KEYS.sessionExpiry, String(expiry));
  },
  isSessionValid: () => {
    const session = localStorage.getItem(KEYS.session);
    const expiry = localStorage.getItem(KEYS.sessionExpiry);
    if (!session || !expiry) return false;
    if (Date.now() > Number(expiry)) {
      store.clearSession();
      return false;
    }
    return true;
  },
  refreshSession: () => {
    if (store.isSessionValid()) {
      const expiry = Date.now() + 30 * 60 * 1000;
      localStorage.setItem(KEYS.sessionExpiry, String(expiry));
    }
  },
  clearSession: () => {
    localStorage.removeItem(KEYS.session);
    localStorage.removeItem(KEYS.sessionExpiry);
  },

  // Profile
  getProfile: (): UserProfile | null => {
    const p = localStorage.getItem(KEYS.profile);
    return p ? JSON.parse(p) : null;
  },
  setProfile: (profile: UserProfile) => {
    localStorage.setItem(KEYS.profile, JSON.stringify(profile));
  },

  // Entries
  getEntries: (): DiaryEntry[] => {
    const e = localStorage.getItem(KEYS.entries);
    return e ? JSON.parse(e) : [];
  },
  saveEntries: (entries: DiaryEntry[]) => {
    localStorage.setItem(KEYS.entries, JSON.stringify(entries));
  },
  addEntry: (entry: DiaryEntry) => {
    const entries = store.getEntries();
    entries.push(entry);
    store.saveEntries(entries);
  },
  updateEntry: (entry: DiaryEntry) => {
    const entries = store.getEntries();
    const idx = entries.findIndex((e) => e.id === entry.id);
    if (idx !== -1) entries[idx] = entry;
    store.saveEntries(entries);
  },
  deleteEntry: (id: number) => {
    store.saveEntries(store.getEntries().filter((e) => e.id !== id));
  },
  getEntryById: (id: number): DiaryEntry | undefined => {
    return store.getEntries().find((e) => e.id === id);
  },

  // Highlights
  getAllHighlights: (): HighlightItem[] => {
    const entries = store.getEntries();
    return entries.flatMap((e) => e.highlights || []);
  },

  // Theme preferences
  getThemePrefs: (): ThemePrefs => {
    const t = localStorage.getItem(KEYS.theme);
    return t ? JSON.parse(t) : { isDark: false, fontSize: "base", fontFamily: "font-body", bgTheme: "pastel-mint" };
  },
  setThemePrefs: (prefs: ThemePrefs) => {
    localStorage.setItem(KEYS.theme, JSON.stringify(prefs));
  },

  // Feedback
  getFeedback: (): FeedbackItem[] => {
    const f = localStorage.getItem(KEYS.feedback);
    return f ? JSON.parse(f) : [];
  },
  addFeedback: (item: FeedbackItem) => {
    const all = store.getFeedback();
    all.push(item);
    localStorage.setItem(KEYS.feedback, JSON.stringify(all));
  },

  // Quotes
  getQuotes: (): string[] => {
    const q = localStorage.getItem(KEYS.quotes);
    return q ? JSON.parse(q) : DEFAULT_QUOTES;
  },
  setQuotes: (quotes: string[]) => {
    localStorage.setItem(KEYS.quotes, JSON.stringify(quotes));
  },
  addQuote: (quote: string) => {
    const q = store.getQuotes();
    q.push(quote);
    store.setQuotes(q);
  },
  removeQuote: (index: number) => {
    const q = store.getQuotes();
    q.splice(index, 1);
    store.setQuotes(q);
  },

  // Logout
  logout: () => {
    store.clearSession();
  },

  // Delete account
  deleteAccount: () => {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
  },

  // Stats
  getStorageSize: () => {
    let total = 0;
    for (const key in localStorage) {
      if (Object.prototype.hasOwnProperty.call(localStorage, key)) {
        total += (localStorage.getItem(key)?.length || 0) * 2; // UTF-16
      }
    }
    return (total / 1024).toFixed(2);
  },

  // Summary
  generateSummary: (period: "week" | "month" | "all" | "custom", startDate?: string, endDate?: string) => {
    const entries = store.getEntries();
    const now = Date.now();
    let filtered = entries;

    if (period === "week") {
      filtered = entries.filter((e) => now - e.createdAt < 7 * 24 * 60 * 60 * 1000);
    } else if (period === "month") {
      filtered = entries.filter((e) => now - e.createdAt < 30 * 24 * 60 * 60 * 1000);
    } else if (period === "custom" && startDate && endDate) {
      const start = new Date(startDate).getTime();
      const end = new Date(endDate).getTime() + 86400000;
      filtered = entries.filter((e) => e.createdAt >= start && e.createdAt <= end);
    }

    if (filtered.length === 0) return { totalEntries: 0, totalWords: 0, avgWords: 0, topKeywords: [], moodAnalysis: "No entries found", highlights: [] };

    const totalWords = filtered.reduce((sum, e) => sum + e.wordCount, 0);
    const allText = filtered.map((e) => e.text).join(" ").toLowerCase();
    const words = allText.split(/\s+/).filter((w) => w.length > 4);
    const freq: Record<string, number> = {};
    words.forEach((w) => { freq[w] = (freq[w] || 0) + 1; });
    const topKeywords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([word, count]) => ({ word, count }));

    // Simple mood analysis
    const positiveWords = ["happy", "joy", "grateful", "love", "amazing", "wonderful", "great", "beautiful", "smile", "excited", "blessed", "peace"];
    const negativeWords = ["sad", "angry", "frustrated", "tired", "stressed", "worried", "anxious", "difficult", "hard", "lonely", "pain"];
    let positive = 0, negative = 0;
    positiveWords.forEach((w) => { positive += (allText.match(new RegExp(w, "gi")) || []).length; });
    negativeWords.forEach((w) => { negative += (allText.match(new RegExp(w, "gi")) || []).length; });

    let moodAnalysis = "Your entries show a balanced emotional state.";
    if (positive > negative * 2) moodAnalysis = "Your entries radiate positivity and gratitude! ✨";
    else if (negative > positive * 2) moodAnalysis = "Your entries suggest you've been going through some challenges. Remember to be kind to yourself. 💛";
    else if (positive > negative) moodAnalysis = "Your entries lean towards positive emotions. Keep nurturing that energy! 🌟";
    else if (negative > positive) moodAnalysis = "Your entries reflect some tough moments. Writing about them is a great step. 🌱";

    const highlights = filtered.flatMap((e) => e.highlights || []);

    return { totalEntries: filtered.length, totalWords, avgWords: Math.round(totalWords / filtered.length), topKeywords, moodAnalysis, highlights };
  },
};

export const getRandomQuote = () => {
  const quotes = store.getQuotes();
  return quotes[Math.floor(Math.random() * quotes.length)];
};
