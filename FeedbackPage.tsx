import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store, type FeedbackItem } from "@/lib/store";
import { Star, ArrowLeft } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const FeedbackPage = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) { alert("Please select a rating"); return; }
    const profile = store.getProfile();
    const feedback: FeedbackItem = {
      id: Date.now(),
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString(),
      userName: profile?.name || "Anonymous",
    };
    store.addFeedback(feedback);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <div className="animate-slide-up rounded-2xl bg-card p-8 shadow-card">
            <p className="text-5xl">🎉</p>
            <h2 className="mt-4 text-xl font-semibold text-foreground">Thank You!</h2>
            <p className="mt-2 text-sm text-muted-foreground">Your feedback helps us make Aurelia better for everyone.</p>
            <button onClick={() => navigate("/home")} className="mt-6 flex items-center gap-2 mx-auto rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:scale-105">
              <ArrowLeft size={16} /> Back to Home
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-md px-4 py-8">
        <h2 className="mb-6 text-2xl font-semibold text-foreground">Your Feedback</h2>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <p className="mb-3 text-sm font-medium text-foreground">How would you rate your experience?</p>

          <div className="mb-6 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={36}
                className={`cursor-pointer transition-transform hover:scale-110 ${
                  s <= (hoverRating || rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
                }`}
                onMouseEnter={() => setHoverRating(s)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(s)}
              />
            ))}
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tell us about your experience... (optional)"
            className="mb-4 w-full resize-none rounded-xl bg-secondary px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            rows={4}
          />

          <button onClick={handleSubmit} className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:scale-105">
            Submit Feedback
          </button>
        </div>

        <button onClick={() => navigate("/home")} className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    </AppLayout>
  );
};

export default FeedbackPage;
