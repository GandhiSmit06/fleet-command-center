import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, MessageCircle, Heart, UserPlus, SlidersHorizontal } from "lucide-react";

export default function Matches() {
  const { t } = useAppStore();

  const travelers = [
    {
      id: 1,
      name: "Sophia Chen",
      age: 26,
      location: "Kyoto, Japan",
      matchScore: 94,
      interests: ["Photography", "Foodie", "Culture"],
      budget: "$$$",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    },
    {
      id: 2,
      name: "Marcus Reynolds",
      age: 29,
      location: "Bali, Indonesia",
      matchScore: 88,
      interests: ["Surfing", "Hiking", "Nature"],
      budget: "$$",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    },
    {
      id: 3,
      name: "Elena Rossi",
      age: 24,
      location: "Rome, Italy",
      matchScore: 82,
      interests: ["History", "Art", "Wine"],
      budget: "$$$$",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
    },
    {
      id: 4,
      name: "David Kim",
      age: 27,
      location: "Seoul, South Korea",
      matchScore: 78,
      interests: ["Tech", "Nightlife", "Gaming"],
      budget: "$$",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('match_title')}</h1>
          <p className="text-muted-foreground">Find compatible travel buddies nearby.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {travelers.map((traveler, index) => (
            <motion.div
              key={traveler.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col overflow-hidden border-2 border-transparent hover:border-primary/20 transition-all">
                <div className="relative h-32 bg-gradient-to-r from-blue-500 to-purple-600">
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                        <Avatar className="h-24 w-24 border-4 border-background">
                            <AvatarImage src={traveler.avatar} alt={traveler.name} />
                            <AvatarFallback>{traveler.name[0]}</AvatarFallback>
                        </Avatar>
                    </div>
                </div>

                <CardHeader className="mt-10 text-center pb-2">
                  <CardTitle className="text-xl">{traveler.name}, {traveler.age}</CardTitle>
                  <CardDescription className="flex items-center justify-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {traveler.location}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-primary">Compatibility</span>
                      <span className="font-bold">{traveler.matchScore}%</span>
                    </div>
                    <Progress value={traveler.matchScore} className="h-2" />
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center">
                    {traveler.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-center pt-2">
                     <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">Budget: {traveler.budget}</span>
                  </div>
                </CardContent>

                <CardFooter className="grid grid-cols-2 gap-3 pt-2">
                  <Button variant="outline" className="w-full gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat
                  </Button>
                  <Button className="w-full gap-2">
                    <UserPlus className="h-4 w-4" />
                    Connect
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
