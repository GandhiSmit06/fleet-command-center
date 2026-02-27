import { useState, useEffect } from "react";
import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Search, CheckCircle, Plane, Hotel, Loader2, ArrowRight } from "lucide-react";

const steps = [
  { title: "Searching Flights", icon: Search, color: "text-blue-500" },
  { title: "Comparing Hotels", icon: Hotel, color: "text-purple-500" },
  { title: "Verifying Availability", icon: Loader2, color: "text-orange-500" },
  { title: "Booking Confirmed", icon: CheckCircle, color: "text-green-500" },
];

export default function AgentDemo() {
  const { t } = useAppStore();
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    if (step < steps.length) {
      const timer = setTimeout(() => {
        setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${steps[step].title}...`]);
        setStep(prev => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const resetDemo = () => {
    setStep(0);
    setLog([]);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
      {/* Visual Workflow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex items-center justify-center bg-zinc-950 rounded-xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10" />

        <div className="relative z-10 w-full max-w-md space-y-8 p-8">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur opacity-75 animate-pulse" />
                    <div className="relative bg-background rounded-full p-4 border border-border">
                        <Bot className="h-10 w-10 text-primary" />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {steps.map((s, i) => {
                    const isActive = i === step;
                    const isCompleted = i < step;
                    const Icon = s.icon;

                    return (
                        <motion.div
                            key={i}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: isCompleted || isActive ? 1 : 0.3 }}
                            transition={{ delay: i * 0.2 }}
                            className={`flex items-center gap-4 p-3 rounded-lg border ${isActive ? 'bg-primary/10 border-primary shadow-lg scale-105' : 'bg-card border-border'}`}
                        >
                            <div className={`p-2 rounded-full ${isCompleted ? 'bg-green-100 text-green-600' : isActive ? 'bg-blue-100 text-blue-600 animate-pulse' : 'bg-muted text-muted-foreground'}`}>
                                <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                                <h4 className={`font-medium text-sm ${isActive ? 'text-primary' : ''}`}>{s.title}</h4>
                                {isActive && <p className="text-xs text-muted-foreground animate-pulse">Processing...</p>}
                            </div>
                            {isCompleted && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </motion.div>
                    );
                })}
            </div>

            {step === steps.length && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-center"
                >
                    <Button onClick={resetDemo} className="gap-2">
                        Run Again <ArrowRight className="h-4 w-4" />
                    </Button>
                </motion.div>
            )}
        </div>
      </motion.div>

      {/* Logs Console */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full md:w-80 lg:w-96 flex flex-col"
      >
        <Card className="h-full flex flex-col bg-zinc-900 border-zinc-800">
            <CardHeader className="border-b border-zinc-800 pb-3">
                <CardTitle className="text-zinc-100 flex items-center gap-2 text-sm font-mono">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    Agent Logs
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-4 overflow-hidden font-mono text-xs">
                <div className="space-y-2 text-green-400">
                    {log.map((line, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            {">"} {line}
                        </motion.div>
                    ))}
                    {step < steps.length && (
                        <motion.div
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="w-2 h-4 bg-green-500/50 inline-block align-middle ml-1"
                        />
                    )}
                </div>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
