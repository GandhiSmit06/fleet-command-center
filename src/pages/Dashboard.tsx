import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MapPin, Users, Calendar, ArrowRight, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { currentUser, t } = useAppStore();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{t('dash_welcome')}</h1>
        <p className="text-muted-foreground">
          Ready to explore the world? Here is your travel overview.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item}>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div variants={item}>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Travel Buddies</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">34</div>
                <p className="text-xs text-muted-foreground">+5 new matches</p>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div variants={item}>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">Next trip in 5 days</p>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div variants={item}>
            <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Savings</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">$1,250</div>
                <p className="text-xs text-muted-foreground">Saved via cost splitting</p>
            </CardContent>
            </Card>
        </motion.div>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-4"
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>{t('dash_upcoming')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { dest: "Kyoto, Japan", date: "Apr 15 - Apr 22", status: "Confirmed", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&auto=format&fit=crop&q=60" },
                  { dest: "Bali, Indonesia", date: "Jun 10 - Jun 20", status: "Planning", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&auto=format&fit=crop&q=60" },
                  { dest: "Reykjavik, Iceland", date: "Aug 05 - Aug 12", status: "Draft", img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=500&auto=format&fit=crop&q=60" },
                ].map((trip, i) => (
                  <div key={i} className="flex items-center gap-4 rounded-lg border p-3 hover:bg-muted/50 transition-colors">
                    <img src={trip.img} alt={trip.dest} className="h-12 w-12 rounded-md object-cover" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{trip.dest}</h4>
                      <p className="text-xs text-muted-foreground">{trip.date}</p>
                    </div>
                    <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                            trip.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                            trip.status === 'Planning' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                        }`}>
                            {trip.status}
                        </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="col-span-3"
        >
          <Card className="h-full bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
                <Link to="/create-trip">
                    <Button className="w-full justify-start gap-2" variant="default">
                        <MapPin className="h-4 w-4" />
                        Plan a New Trip
                    </Button>
                </Link>
                <Link to="/matches">
                    <Button className="w-full justify-start gap-2" variant="outline">
                        <Users className="h-4 w-4" />
                        Find Travel Buddies
                    </Button>
                </Link>
                <Link to="/agent-demo">
                    <Button className="w-full justify-start gap-2" variant="outline">
                        <ArrowRight className="h-4 w-4" />
                        Ask AI Agent
                    </Button>
                </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
