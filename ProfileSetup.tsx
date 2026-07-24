import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store, type UserProfile } from "@/lib/store";

const COUNTRIES = ["India", "USA", "UK", "Italy", "Canada", "Australia", "Germany", "France", "Japan", "Brazil"];
const LANGUAGES = ["English", "Hindi", "Spanish", "French", "German", "Italian", "Portuguese", "Japanese"];

const ProfileSetup = () => {
  const navigate = useNavigate();
  const existing = store.getProfile();
  const [name, setName] = useState(existing?.name || "");
  const [phone, setPhone] = useState(existing?.phone || "");
  const [age, setAge] = useState(existing?.age || "");
  const [country, setCountry] = useState(existing?.country || "India");
  const [language, setLanguage] = useState(existing?.language || "English");
  const [image, setImage] = useState<string | undefined>(existing?.image);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (age && (isNaN(Number(age)) || Number(age) < 1 || Number(age) > 150)) errs.age = "Enter a valid age";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const profile: UserProfile = { name: name.trim(), phone, age, country, language, image };
    store.setProfile(profile);
    navigate("/home");
  };

  return (
    <div className="animated-gradient-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="glass-surface animate-slide-up z-10 w-full max-w-md rounded-[20px] p-8 text-center shadow-elevated">
        <h1 className="font-brand text-3xl tracking-widest text-primary">AURELIA</h1>
        <p className="mb-6 mt-1 text-sm text-muted-foreground">{existing ? "Edit Your Profile" : "Create Your Profile"}</p>

        {image && <img src={image} alt="Profile" className="mx-auto mb-4 h-24 w-24 rounded-full border-2 border-primary object-cover shadow-glow" />}

        <input type="file" accept="image/*" onChange={handleImage} className="mb-3 w-full text-sm text-muted-foreground" />

        <div className="text-left">
          <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <p className="mb-2 text-xs text-destructive">{errors.name}</p>}

          <input className="mb-3 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />

          <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
          {errors.age && <p className="mb-2 text-xs text-destructive">{errors.age}</p>}

          <select className="mb-3 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none" value={country} onChange={(e) => setCountry(e.target.value)}>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          <select className="mb-4 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none" value={language} onChange={(e) => setLanguage(e.target.value)}>
            {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>

        <button onClick={handleSave} className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition hover:scale-105">
          Save Profile
        </button>

        {existing && (
          <button onClick={() => navigate("/home")} className="mt-3 w-full rounded-xl border border-border py-3 text-sm font-medium text-foreground transition hover:bg-muted">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileSetup;
