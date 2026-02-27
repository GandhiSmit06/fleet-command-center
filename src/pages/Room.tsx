import { useState } from "react";
import { useAppStore } from "@/stores/app-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { MessageSquare, Send, Plus, CreditCard, DollarSign } from "lucide-react";

export default function Room() {
  const { currentUser, t } = useAppStore();
  const [messages, setMessages] = useState([
    { id: 1, sender: "Sophia", text: "Hey! Excited for our Kyoto trip!", time: "10:30 AM", avatar: "S" },
    { id: 2, sender: "You", text: "Me too! Have we decided on the hotel yet?", time: "10:32 AM", avatar: "Me" },
    { id: 3, sender: "Sophia", text: "Not yet, I was thinking about the Ryokan near Gion.", time: "10:35 AM", avatar: "S" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, {
        id: messages.length + 1,
        sender: "You",
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: "Me"
    }]);
    setNewMessage("");
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
      {/* Chat Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col min-h-0"
      >
        <Card className="flex-1 flex flex-col h-full">
            <CardHeader className="flex flex-row items-center justify-between py-3 border-b">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Avatar>
                            <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" />
                            <AvatarFallback>S</AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background"></span>
                    </div>
                    <div>
                        <CardTitle className="text-base">Kyoto Adventure Group</CardTitle>
                        <CardDescription className="text-xs">3 Members • Online</CardDescription>
                    </div>
                </div>
                <Button variant="ghost" size="icon">
                    <Plus className="h-5 w-5" />
                </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0 min-h-0">
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-3 ${msg.sender === 'You' ? 'flex-row-reverse' : ''}`}>
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className={msg.sender === 'You' ? 'bg-primary text-primary-foreground' : ''}>{msg.avatar}</AvatarFallback>
                                </Avatar>
                                <div className={`max-w-[70%] rounded-lg p-3 text-sm ${msg.sender === 'You' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p>{msg.text}</p>
                                    <span className={`text-[10px] mt-1 block opacity-70 ${msg.sender === 'You' ? 'text-primary-foreground' : 'text-muted-foreground'}`}>{msg.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
                <div className="p-3 border-t bg-background flex gap-2">
                    <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className="flex-1"
                    />
                    <Button size="icon" onClick={handleSend}>
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
      </motion.div>

      {/* Shared Cost Section */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full md:w-80 lg:w-96 flex flex-col gap-4"
      >
        <Card className="flex-1">
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Shared Expenses
                </CardTitle>
                <CardDescription>Track group spending</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                        <span>Total Spent</span>
                        <span>$1,450.00</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-primary w-[65%]" />
                    </div>
                    <p className="text-xs text-muted-foreground text-right">65% of budget used</p>
                </div>

                <div className="space-y-4">
                    <h4 className="text-sm font-semibold">Breakdown</h4>
                    {[
                        { item: "Ryokan Booking", cost: "$800", payer: "You", date: "Apr 15" },
                        { item: "Bullet Train", cost: "$350", payer: "Sophia", date: "Apr 16" },
                        { item: "Food Tour", cost: "$300", payer: "You", date: "Apr 17" },
                    ].map((expense, i) => (
                        <div key={i} className="flex items-center justify-between text-sm border-b pb-2 last:border-0">
                            <div>
                                <p className="font-medium">{expense.item}</p>
                                <p className="text-xs text-muted-foreground">Paid by {expense.payer} • {expense.date}</p>
                            </div>
                            <span className="font-semibold">{expense.cost}</span>
                        </div>
                    ))}
                </div>

                <Button className="w-full gap-2" variant="outline">
                    <CreditCard className="h-4 w-4" />
                    Settle Up
                </Button>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
