import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "@/lib/store";

const AuthPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (isSignup: boolean) => {
    const errs: Record<string, string> = {};
    if (!email) errs.email = "Email is required";
    else if (!email.includes("@gmail.com")) errs.email = "Enter a valid Gmail address";
    if (!pass) errs.password = "Password is required";
    else if (isSignup && pass.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = () => {
    if (!validate(false)) return;
    const creds = store.getCredentials();
    if (email === creds.email && pass === creds.pass) {
      store.createSession();
      const profile = store.getProfile();
      navigate(profile ? "/home" : "/profile-setup");
    } else {
      setErrors({ form: "Invalid email or password" });
    }
  };

  const handleSignup = () => {
    if (!validate(true)) return;
    store.setCredentials(email, pass);
    alert("Account created successfully!");
    setView("login");
    setErrors({});
  };

  const handleForgot = () => {
    const inputEmail = prompt("Enter your Gmail:");
    const creds = store.getCredentials();
    if (inputEmail === creds.email) {
      alert("Your password is: " + creds.pass);
    } else {
      alert("Account not found");
    }
  };

  return (
    <div className="animated-gradient-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="glass-surface animate-slide-up z-10 w-full max-w-md rounded-[20px] p-8 text-center shadow-elevated">
        <h1 className="font-brand text-3xl tracking-widest text-primary">AURELIA</h1>
        <p className="mb-6 mt-1 text-sm text-muted-foreground">Capture feelings. Highlight memories.</p>

        {errors.form && <p className="mb-3 rounded-lg bg-destructive/10 p-2 text-sm text-destructive">{errors.form}</p>}

        {view === "login" ? (
          <>
            <h2 className="mb-4 text-xl font-semibold text-foreground">Welcome Back</h2>
            <div className="text-left">
              <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" placeholder="Gmail" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <p className="mb-2 text-xs text-destructive">{errors.email}</p>}
              <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
              {errors.password && <p className="mb-2 text-xs text-destructive">{errors.password}</p>}
            </div>
            <button onClick={handleLogin} className="mt-4 w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition hover:scale-105">Login</button>
            <p className="mt-4 cursor-pointer text-sm text-muted-foreground underline hover:text-foreground" onClick={() => { setView("signup"); setErrors({}); }}>Create Account</p>
            <p className="mt-2 cursor-pointer text-sm text-muted-foreground underline hover:text-foreground" onClick={handleForgot}>Forgot Password?</p>
          </>
        ) : (
          <>
            <h2 className="mb-4 text-xl font-semibold text-foreground">Create Account</h2>
            <div className="text-left">
              <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" placeholder="Gmail address" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <p className="mb-2 text-xs text-destructive">{errors.email}</p>}
              <input className="mb-1 w-full rounded-lg border-0 bg-secondary px-4 py-3 text-foreground outline-none placeholder:text-muted-foreground" type="password" placeholder="Password (min 6 chars)" value={pass} onChange={(e) => setPass(e.target.value)} />
              {errors.password && <p className="mb-2 text-xs text-destructive">{errors.password}</p>}
            </div>
            <p className="mb-4 text-xs text-muted-foreground">Email: example@gmail.com · Password: minimum 6 characters</p>
            <button onClick={handleSignup} className="w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition hover:scale-105">Sign Up</button>
            <p className="mt-4 cursor-pointer text-sm text-muted-foreground underline hover:text-foreground" onClick={() => { setView("login"); setErrors({}); }}>Back to Login</p>
          </>
        )}

        <p className="mt-6 text-xs text-muted-foreground">🔒 Secure local-only storage active</p>
      </div>
    </div>
  );
};

export default AuthPage;
