import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store, type ThemePrefs } from "@/lib/store";
import AppLayout from "@/components/AppLayout";
import { ArrowLeft, User, Shield, FileText, Mail, LogOut, Moon, Sun, Trash2, Type, Palette } from "lucide-react";

const SettingsPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<string>("main");
  const [themePrefs, setThemePrefs] = useState<ThemePrefs>(store.getThemePrefs());
  const profile = store.getProfile();
  const entries = store.getEntries();

  // Admin
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [newQuote, setNewQuote] = useState("");

  const toggleDark = () => {
    const newPrefs = { ...themePrefs, isDark: !themePrefs.isDark };
    setThemePrefs(newPrefs);
    store.setThemePrefs(newPrefs);
    document.documentElement.classList.toggle("dark", newPrefs.isDark);
  };

  const updateFontSize = (size: string) => {
    const newPrefs = { ...themePrefs, fontSize: size };
    setThemePrefs(newPrefs);
    store.setThemePrefs(newPrefs);
  };

  const handleLogout = () => {
    store.logout();
    navigate("/");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? All data will be permanently lost. This cannot be undone.")) {
      if (confirm("This is your final warning. Delete everything?")) {
        store.deleteAccount();
        navigate("/");
      }
    }
  };

  const handleAdminLogin = () => {
    if (adminEmail === "admin@aurelia.com" && adminPass === "admin123") {
      setView("admin");
    } else {
      alert("Invalid admin credentials");
    }
  };

  const handleAddQuote = () => {
    if (newQuote.trim()) {
      store.addQuote(newQuote.trim());
      setNewQuote("");
      alert("Quote added!");
    }
  };

  const renderContent = () => {
    switch (view) {
      case "profile":
        return (
          <div className="animate-fade-in">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Your Profile</h2>
            {profile ? (
              <div className="rounded-2xl bg-card p-6 shadow-card">
                {profile.image && <img src={profile.image} alt="Profile" className="mx-auto mb-4 h-28 w-28 rounded-full border-2 border-primary object-cover shadow-glow" />}
                <div className="space-y-3 text-sm">
                  {[
                    ["Name", profile.name],
                    ["Phone", profile.phone || "Not set"],
                    ["Age", profile.age || "Not set"],
                    ["Country", profile.country],
                    ["Language", profile.language || "English"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between rounded-lg bg-muted/50 px-4 py-2">
                      <span className="font-medium text-foreground">{label}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => navigate("/profile-setup")} className="mt-4 w-full rounded-xl bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:scale-105">
                  Edit Profile
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-6 text-center">
                <p className="text-muted-foreground">No profile created yet.</p>
                <button onClick={() => navigate("/profile-setup")} className="mt-3 rounded-xl bg-primary px-6 py-2 text-sm font-medium text-primary-foreground">Create Profile</button>
              </div>
            )}
            <BackButton />
          </div>
        );

      case "theme":
        return (
          <div className="animate-fade-in">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Theme & Appearance</h2>
            <div className="space-y-4 rounded-2xl bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Dark Mode</span>
                <button onClick={toggleDark} className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm text-foreground transition hover:bg-muted/80">
                  {themePrefs.isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {themePrefs.isDark ? "Light" : "Dark"}
                </button>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Font Size</label>
                <div className="flex gap-2">
                  {[
                    { label: "S", value: "sm" },
                    { label: "M", value: "base" },
                    { label: "L", value: "lg" },
                    { label: "XL", value: "xl" },
                  ].map((s) => (
                    <button key={s.value} onClick={() => updateFontSize(s.value)} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${themePrefs.fontSize === s.value ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-muted"}`}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <BackButton />
          </div>
        );

      case "adminLogin":
        return (
          <div className="animate-fade-in">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Admin Login</h2>
            <div className="rounded-2xl bg-card p-6 shadow-card">
              <input className="mb-3 w-full rounded-lg bg-secondary px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" placeholder="Admin Email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} />
              <input className="mb-3 w-full rounded-lg bg-secondary px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" type="password" placeholder="Admin Password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} />
              <button onClick={handleAdminLogin} className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:scale-105">Login as Admin</button>
              <p className="mt-3 text-xs text-muted-foreground">Demo: admin@aurelia.com / admin123</p>
            </div>
            <BackButton />
          </div>
        );

      case "admin":
        return (
          <div className="animate-fade-in">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Admin Panel</h2>

            {/* Stats */}
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-card p-4 text-center shadow-card">
                <p className="text-2xl font-bold text-foreground">{entries.length}</p>
                <p className="text-xs text-muted-foreground">Total Entries</p>
              </div>
              <div className="rounded-xl bg-card p-4 text-center shadow-card">
                <p className="text-2xl font-bold text-foreground">{store.getStorageSize()} KB</p>
                <p className="text-xs text-muted-foreground">Storage Used</p>
              </div>
              <div className="rounded-xl bg-card p-4 text-center shadow-card">
                <p className="text-2xl font-bold text-foreground">{store.getFeedback().length}</p>
                <p className="text-xs text-muted-foreground">Feedback</p>
              </div>
              <div className="rounded-xl bg-card p-4 text-center shadow-card">
                <p className="text-2xl font-bold text-foreground">{store.getQuotes().length}</p>
                <p className="text-xs text-muted-foreground">Quotes</p>
              </div>
            </div>

            {/* Manage quotes */}
            <div className="mb-4 rounded-2xl bg-card p-5 shadow-card">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Manage Quotes</h3>
              <div className="mb-3 flex gap-2">
                <input value={newQuote} onChange={(e) => setNewQuote(e.target.value)} placeholder="Add new quote..." className="flex-1 rounded-lg bg-secondary px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
                <button onClick={handleAddQuote} className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground">Add</button>
              </div>
              <div className="max-h-40 space-y-2 overflow-y-auto">
                {store.getQuotes().map((q, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs">
                    <span className="text-foreground">{q.substring(0, 60)}...</span>
                    <button onClick={() => { store.removeQuote(i); setView("admin"); }} className="text-destructive hover:underline">×</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Feedback list */}
            <div className="mb-4 rounded-2xl bg-card p-5 shadow-card">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Feedback ({store.getFeedback().length})</h3>
              {store.getFeedback().length === 0 ? (
                <p className="text-xs text-muted-foreground">No feedback yet</p>
              ) : (
                <div className="max-h-40 space-y-2 overflow-y-auto">
                  {store.getFeedback().map((f) => (
                    <div key={f.id} className="rounded-lg bg-muted/50 px-3 py-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-amber-400">{"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}</span>
                        <span className="text-muted-foreground">{f.date}</span>
                      </div>
                      <p className="mt-1 text-foreground">{f.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <BackButton />
          </div>
        );

      case "privacy":
        return <PolicyView title="Privacy Policy" content="Your data never leaves this device. Aurelia uses local browser storage only. We do not collect, transmit, or share any of your personal data, diary entries, or profile information. All content is stored securely in your browser's localStorage and can only be accessed on this device. You have full control over your data and can delete it at any time through the app.\n\nData Collection: None. We do not use cookies, analytics, or tracking.\n\nData Storage: All data is stored locally in your browser.\n\nData Sharing: We never share your data with third parties.\n\nYour Rights: You can export, modify, or delete all your data at any time." />;

      case "terms":
        return <PolicyView title="Terms & Conditions" content="By using Aurelia Diary, you agree to the following terms:\n\n1. Aurelia is a personal journaling tool designed for self-reflection and growth.\n\n2. All entries are stored locally on your device. We are not responsible for data loss due to browser cache clearing.\n\n3. You are responsible for the content you create within the app.\n\n4. The app is provided 'as is' without warranties of any kind.\n\n5. We reserve the right to update these terms at any time.\n\n6. Use this tool as a space for your authentic thoughts and memories.\n\n7. Do not use this app for illegal purposes.\n\nLast updated: March 2026" />;

      case "contact":
        return <PolicyView title="Contact Us" content="We'd love to hear from you!\n\n📧 Email: support@aurelia-diary.com\n\n📱 Phone: +91 98765 43210\n\n🌐 Website: www.aurelia-diary.com\n\n📍 Address: 123 Creative Avenue, Bangalore, India\n\nBusiness Hours: Monday - Friday, 9 AM - 6 PM IST\n\nFor technical support, feature requests, or general inquiries, please reach out via email. We typically respond within 24-48 hours." />;

      default:
        return (
          <div className="animate-fade-in space-y-3">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Settings</h2>
            {[
              { icon: User, label: "View Profile", action: () => setView("profile") },
              { icon: Palette, label: "Theme & Appearance", action: () => setView("theme") },
              { icon: Shield, label: "Admin Panel", action: () => setView("adminLogin") },
              { icon: FileText, label: "Privacy Policy", action: () => setView("privacy") },
              { icon: FileText, label: "Terms & Conditions", action: () => setView("terms") },
              { icon: Mail, label: "Contact Us", action: () => setView("contact") },
            ].map((item) => (
              <button key={item.label} onClick={item.action} className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-foreground transition hover:bg-muted">
                <item.icon size={18} /> {item.label}
              </button>
            ))}

            <button onClick={() => navigate("/about")} className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-foreground transition hover:bg-muted">
              <FileText size={18} /> About Us
            </button>

            <div className="pt-4">
              <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-foreground transition hover:bg-muted">
                <LogOut size={18} /> Logout
              </button>
              <button onClick={handleDeleteAccount} className="mt-2 flex w-full items-center gap-3 rounded-xl border border-destructive bg-card px-5 py-4 text-sm font-medium text-destructive transition hover:bg-destructive/10">
                <Trash2 size={18} /> Delete Account
              </button>
            </div>
          </div>
        );
    }
  };

  const BackButton = () => (
    <button onClick={() => setView("main")} className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft size={16} /> Back to Settings
    </button>
  );

  const PolicyView = ({ title, content }: { title: string; content: string }) => (
    <div className="animate-fade-in">
      <h2 className="mb-4 text-xl font-semibold text-foreground">{title}</h2>
      <div className="rounded-2xl bg-card p-6 shadow-card">
        <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{content}</p>
      </div>
      <BackButton />
    </div>
  );

  return (
    <AppLayout>
      <div className="mx-auto max-w-lg px-4 py-8">{renderContent()}</div>
    </AppLayout>
  );
};

export default SettingsPage;
