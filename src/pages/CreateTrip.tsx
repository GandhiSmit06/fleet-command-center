import { useState } from "react";
import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, MapPin, DollarSign, Wand2 } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function CreateTrip() {
  const { t } = useAppStore();
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();
  const [budget, setBudget] = useState([1500]);
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const interestOptions = ["Adventure", "Food", "Culture", "Nightlife", "Nature", "Luxury", "Budget", "History"];

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleCreate = () => {
    setLoading(true);
    setTimeout(() => {
        navigate("/itinerary");
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-3xl font-bold">{t('plan_title')}</h1>
        <p className="text-muted-foreground">Tell us your preferences, and our AI will build the perfect trip.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
            <CardHeader>
                <CardTitle>Trip Details</CardTitle>
                <CardDescription>Enter the basics for your next adventure.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>{t('plan_dest')}</Label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="e.g. Paris, Tokyo, New York" className="pl-9" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label>{t('plan_dates')}</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <Label>{t('plan_budget')}</Label>
                            <span className="text-sm font-medium text-primary">${budget[0]}</span>
                        </div>
                        <Slider
                            defaultValue={[1500]}
                            max={10000}
                            step={100}
                            onValueChange={setBudget}
                            className="py-4"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>$0</span>
                            <span>$10k+</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Label>{t('plan_interests')}</Label>
                    <div className="flex flex-wrap gap-2">
                        {interestOptions.map((interest) => (
                            <Badge
                                key={interest}
                                variant={interests.includes(interest) ? "default" : "outline"}
                                className="cursor-pointer px-3 py-1 text-sm hover:bg-primary/90 hover:text-primary-foreground transition-colors"
                                onClick={() => toggleInterest(interest)}
                            >
                                {interest}
                            </Badge>
                        ))}
                    </div>
                </div>

                <Button
                    className="w-full h-12 text-lg gap-2"
                    size="lg"
                    onClick={handleCreate}
                    disabled={loading}
                >
                    {loading ? (
                        <>Generating Itinerary...</>
                    ) : (
                        <>
                            <Wand2 className="h-5 w-5" />
                            Generate Plan with AI
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
