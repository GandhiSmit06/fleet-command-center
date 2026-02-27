import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Calendar, MapPin, Hotel, Plane, Footprints, ChevronDown, Download, Share2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const budgetData = [
    { day: "Day 1", amount: 150 },
    { day: "Day 2", amount: 220 },
    { day: "Day 3", amount: 180 },
    { day: "Day 4", amount: 300 },
    { day: "Day 5", amount: 120 },
];

export default function Itinerary() {
  const { t } = useAppStore();

  const days = [
    {
      id: "day-1",
      title: "Arrival in Kyoto",
      activities: [
        { time: "10:00 AM", title: "Arrive at KIX Airport", type: "transport" },
        { time: "12:30 PM", title: "Check-in at Ryokan", type: "hotel" },
        { time: "03:00 PM", title: "Explore Gion District", type: "activity" },
        { time: "07:00 PM", title: "Kaiseki Dinner", type: "food" },
      ]
    },
    {
      id: "day-2",
      title: "Temples & Bamboo Forest",
      activities: [
        { time: "08:00 AM", title: "Fushimi Inari Shrine", type: "activity" },
        { time: "01:00 PM", title: "Lunch at Nishiki Market", type: "food" },
        { time: "03:00 PM", title: "Arashiyama Bamboo Grove", type: "activity" },
      ]
    },
    {
      id: "day-3",
      title: "Cultural Immersion",
      activities: [
        { time: "09:00 AM", title: "Tea Ceremony", type: "activity" },
        { time: "02:00 PM", title: "Kinkaku-ji (Golden Pavilion)", type: "activity" },
        { time: "06:00 PM", title: "Pontocho Alley Dining", type: "food" },
      ]
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">{t('itin_title')}</h1>
            <p className="text-muted-foreground flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Kyoto, Japan • 5 Days • $1,500 Budget
            </p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
            </Button>
            <Button size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export PDF
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Timeline */}
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>Daily Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="day-1" className="w-full">
                        {days.map((day) => (
                            <AccordionItem key={day.id} value={day.id}>
                                <AccordionTrigger className="hover:no-underline">
                                    <div className="flex items-center gap-3">
                                        <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                                            {day.id.replace('-', ' ').toUpperCase()}
                                        </Badge>
                                        <span className="text-base font-semibold">{day.title}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="relative border-l border-muted ml-4 pl-6 py-2 space-y-6">
                                        {day.activities.map((activity, idx) => (
                                            <div key={idx} className="relative">
                                                <div className={`absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-background ${
                                                    activity.type === 'transport' ? 'bg-blue-500' :
                                                    activity.type === 'hotel' ? 'bg-purple-500' :
                                                    activity.type === 'food' ? 'bg-orange-500' :
                                                    'bg-green-500'
                                                }`} />
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                                                    <span className="text-xs font-mono text-muted-foreground min-w-[60px]">{activity.time}</span>
                                                    <span className="font-medium text-sm">{activity.title}</span>
                                                    <Badge variant="secondary" className="w-fit text-[10px] h-5 capitalize">
                                                        {activity.type}
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>
        </motion.div>

        {/* Right: Budget & Hotel */}
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
        >
            <Card>
                <CardHeader>
                    <CardTitle>Budget Forecast</CardTitle>
                    <CardDescription>Daily spending estimate</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={budgetData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                            <XAxis
                                dataKey="day"
                                tickLine={false}
                                axisLine={false}
                                tick={{ fontSize: 12, fill: "#6b7280" }}
                                dy={10}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tick={{ fontSize: 12, fill: "#6b7280" }}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                                formatter={(value) => [`$${value}`, "Spent"]}
                            />
                            <Line
                                type="monotone"
                                dataKey="amount"
                                stroke="hsl(var(--primary))"
                                strokeWidth={2}
                                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4, stroke: "#fff" }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Accommodation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="rounded-lg overflow-hidden border">
                        <img
                            src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500&auto=format&fit=crop&q=60"
                            alt="Ryokan"
                            className="h-32 w-full object-cover"
                        />
                        <div className="p-3">
                            <h4 className="font-semibold text-sm">Gion Hatanaka Ryokan</h4>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3" />
                                Higashiyama Ward, Kyoto
                            </p>
                            <div className="flex items-center justify-between mt-3">
                                <Badge variant="outline" className="text-xs">4.8 ★</Badge>
                                <span className="text-sm font-bold">$220/night</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
      </div>
    </div>
  );
}
