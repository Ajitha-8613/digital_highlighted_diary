import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { ArrowLeft, Heart, Shield, Sparkles, BookOpen } from "lucide-react";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="font-brand text-4xl tracking-widest text-primary">AURELIA</h1>
          <p className="mt-2 text-lg text-muted-foreground">Your Personal Diary Sanctuary</p>
        </div>

        <div className="mb-8 rounded-2xl bg-card p-8 shadow-card">
          <h2 className="mb-4 text-xl font-semibold text-foreground">About Aurelia</h2>
          <p className="leading-relaxed text-muted-foreground">
            Aurelia is more than just a diary app — it's a sanctuary for your thoughts, feelings, and memories.
            Built with love and care, Aurelia provides a beautiful, distraction-free space for self-reflection
            and personal growth. Whether you're jotting down daily gratitude, capturing creative ideas, or
            processing your emotions, Aurelia is here for you.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          {[
            { icon: BookOpen, title: "Rich Journaling", desc: "Write with style using multiple fonts, themes, templates, and emoji support." },
            { icon: Sparkles, title: "Smart Highlights", desc: "Highlight important moments and revisit them anytime with our highlight system." },
            { icon: Shield, title: "100% Private", desc: "Your data never leaves your device. Everything is stored locally and securely." },
            { icon: Heart, title: "Emotional Insights", desc: "Get AI-powered summaries and emotional trend analysis of your journal entries." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl bg-card p-6 shadow-card">
              <f.icon size={24} className="mb-3 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-card p-8 text-center shadow-card">
          <h3 className="mb-2 text-lg font-semibold text-foreground">Our Mission</h3>
          <p className="text-sm text-muted-foreground">
            To empower individuals to capture their authentic stories, celebrate daily moments,
            and grow through the practice of mindful journaling.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">Version 1.0 · Made with ❤️ in India</p>
        </div>

        <button onClick={() => navigate("/home")} className="mt-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    </AppLayout>
  );
};

export default AboutPage;
