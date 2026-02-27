import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Globe, Eye, EyeOff } from "lucide-react";
import type { UserRole } from "@/lib/types";
import { translations } from "@/lib/translations";
import { motion } from "framer-motion";

export default function Auth() {
  const navigate = useNavigate();
  const { login, t } = useAppStore();
  const [email, setEmail] = useState("alex@nomadsync.com");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      login("fleet_manager"); // Default role
      navigate("/");
    }, 800);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left branding panel - Travel Themed */}
      <div className="relative hidden flex-1 lg:flex flex-col justify-between overflow-hidden bg-zinc-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
            alt="Scenic mountain travel"
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-black/40" />
        </div>

        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary glow-primary">
              <Globe className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-white">NomadSync</span>
          </div>
        </div>

        <div className="relative z-10 p-10 max-w-xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold leading-tight text-white"
          >
            {t('login_title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-lg text-gray-200"
          >
            {t('login_subtitle')}
          </motion.p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex w-full max-w-lg flex-col justify-center px-8 py-12 lg:px-16">
        <div className="lg:hidden mb-8 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary glow-primary">
            <Globe className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-base font-bold text-foreground">NomadSync</span>
        </div>

        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-bold text-foreground">{t('sign_in')}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Continue your journey with us.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                {t('email')}
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@nomadsync.com"
                className="h-10 bg-secondary/50 border-border focus:border-primary focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                  {t('password')}
                </Label>
                <button type="button" className="text-xs text-primary hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-10 bg-secondary/50 border-border pr-10 focus:border-primary focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-xs text-muted-foreground">
                Remember me
              </Label>
            </div>

            {error && (
              <p className="text-xs text-destructive">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="h-10 w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90 transition-all glow-primary"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('sign_in')}
            </Button>

             <div className="relative mt-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
                <Button variant="outline" type="button" className="w-full">
                    Google
                </Button>
                <Button variant="outline" type="button" className="w-full">
                    Facebook
                </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
