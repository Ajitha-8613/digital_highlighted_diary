import { ReactNode, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { store } from "@/lib/store";
import { BookOpen, Search, Settings, Home, Sparkles, BarChart3, Menu, X, Github, Twitter, Instagram, Mail } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", path: "/home", icon: Home },
  { label: "Write", path: "/editor", icon: BookOpen },
  { label: "Search", path: "/search", icon: Search },
  { label: "Highlights", path: "/highlights", icon: Sparkles },
  { label: "Summary", path: "/summary", icon: BarChart3 },
  { label: "Settings", path: "/settings", icon: Settings },
];

const AppLayout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const profile = store.getProfile();

  useEffect(() => {
    // Apply saved theme
    const prefs = store.getThemePrefs();
    document.documentElement.classList.toggle("dark", prefs.isDark);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button onClick={() => navigate("/home")} className="flex items-center gap-2">
            <h1 className="font-brand text-xl tracking-widest text-primary md:text-2xl">AURELIA</h1>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path || (item.path === "/editor" && location.pathname.startsWith("/editor"));
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-card ${
                    active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Profile avatar + mobile menu */}
          <div className="flex items-center gap-3">
            {profile?.image && (
              <img
                src={profile.image}
                alt="Profile"
                onClick={() => navigate("/settings")}
                className="hidden h-8 w-8 cursor-pointer rounded-full border border-primary/30 object-cover md:block"
              />
            )}
            <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 text-foreground hover:bg-muted md:hidden">
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenu && (
          <div className="animate-fade-in border-t border-border bg-card p-4 md:hidden">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); setMobileMenu(false); }}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-brand text-lg tracking-widest text-primary">AURELIA</h3>
              <p className="mt-2 text-sm text-muted-foreground">Capture feelings. Highlight memories. Your personal sanctuary for thoughts and reflections.</p>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <button onClick={() => navigate("/about")} className="text-left text-sm text-muted-foreground hover:text-primary">About Us</button>
                <button onClick={() => navigate("/settings")} className="text-left text-sm text-muted-foreground hover:text-primary">Privacy Policy</button>
                <button onClick={() => navigate("/settings")} className="text-left text-sm text-muted-foreground hover:text-primary">Terms & Conditions</button>
                <button onClick={() => navigate("/feedback")} className="text-left text-sm text-muted-foreground hover:text-primary">Feedback</button>
              </div>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-foreground">Contact</h4>
              <p className="text-sm text-muted-foreground">support@aurelia-diary.com</p>
              <div className="mt-3 flex gap-3">
                <a href="#" className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-primary"><Twitter size={18} /></a>
                <a href="#" className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-primary"><Instagram size={18} /></a>
                <a href="#" className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-primary"><Github size={18} /></a>
                <a href="mailto:support@aurelia-diary.com" className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-primary"><Mail size={18} /></a>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aurelia Diary. All rights reserved. Made with ❤️
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
