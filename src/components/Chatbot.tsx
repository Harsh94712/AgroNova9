import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send, Bot, User, Lightbulb } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SUGGESTED_QUESTIONS = [
  "What are the best crops for monsoon season?",
  "How can I control pests in my wheat field?",
  "What is the ideal soil pH for tomatoes?",
  "When should I plant rice in India?",
  "How to prevent fungal diseases in crops?",
  "What are organic fertilizers for vegetables?",
  "How much water does corn need daily?",
  "Best practices for crop rotation?",
];

const FARMING_RESPONSES: Record<string, string> = {
  "monsoon": "For monsoon season, consider planting rice, sugarcane, cotton, jute, and pulses like moong and urad. These crops thrive in high moisture conditions. Ensure proper drainage to prevent waterlogging.",
  "pest": "For pest control in wheat: 1) Use neem oil spray 2) Introduce beneficial insects like ladybugs 3) Rotate crops annually 4) Apply organic pesticides like BT (Bacillus thuringiensis) 5) Monitor regularly for early detection.",
  "soil ph tomato": "Tomatoes prefer slightly acidic to neutral soil with pH 6.0-7.0. Test your soil and add lime to raise pH or sulfur to lower it. Good drainage and organic matter are also essential.",
  "rice planting": "In India, plant rice during Kharif season (June-July) after monsoon arrival. For Rabi season, plant in November-December. Ensure 2-3 inches of standing water for optimal growth.",
  "fungal disease": "Prevent fungal diseases by: 1) Ensuring good air circulation 2) Avoiding overhead watering 3) Using copper-based fungicides 4) Removing infected plant debris 5) Crop rotation.",
  "organic fertilizer": "Best organic fertilizers: Compost, vermicompost, cow dung manure, bone meal, fish emulsion, and green manure crops like legumes. Apply 2-3 weeks before planting.",
  "corn water": "Corn needs 1-1.5 inches of water per week. Water deeply but less frequently. Critical periods are during tasseling and grain filling. Use drip irrigation for efficiency.",
  "crop rotation": "Rotate crops in families: Legumes → Brassicas → Grains → Root vegetables. This prevents soil depletion, reduces pests, and improves soil health. Follow 3-4 year rotation cycles.",
};

export const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI farming assistant. Ask me anything about sustainable farming, crop management, or pest control. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for keywords and return appropriate responses
    for (const [keyword, response] of Object.entries(FARMING_RESPONSES)) {
      if (lowerMessage.includes(keyword.replace(/\s+/g, ' '))) {
        return response;
      }
    }

    // Default responses for common farming topics
    if (lowerMessage.includes('water')) {
      return "Proper watering is crucial for crop health. Most crops need 1-2 inches per week. Water early morning to reduce evaporation and disease risk.";
    }
    if (lowerMessage.includes('fertilizer')) {
      return "Use balanced NPK fertilizers based on soil testing. Organic options include compost, manure, and green manures. Apply according to crop growth stages.";
    }
    if (lowerMessage.includes('season') || lowerMessage.includes('when')) {
      return "Planting seasons vary by crop and region. Generally: Kharif (June-Oct), Rabi (Nov-Apr), and Zaid (Apr-June) in India. Check local agricultural calendars.";
    }
    if (lowerMessage.includes('disease')) {
      return "Common crop diseases include blight, rust, and wilt. Prevention: crop rotation, resistant varieties, proper spacing, and organic fungicides when needed.";
    }

    return "That's a great farming question! For specific advice, I recommend consulting with local agricultural extension services or soil testing labs. Is there anything else about crops, pests, or farming practices I can help with?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <MessageCircle className="h-6 w-6 text-green-500" />
          AI Farming Assistant
        </h2>
        <p className="text-muted-foreground mt-1">Get instant answers to your farming questions</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Suggested Questions */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              Quick Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {SUGGESTED_QUESTIONS.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="w-full text-left justify-start h-auto p-3 text-wrap"
                onClick={() => handleSuggestedQuestion(question)}
              >
                {question}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-500" />
              Chat with AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Messages */}
            <ScrollArea className="h-96 w-full pr-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'bot' && (
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Bot className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {message.sender === 'user' && (
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <User className="h-4 w-4 text-blue-600" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about crops, pests, soil, weather..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button 
                onClick={handleSendMessage} 
                disabled={!inputValue.trim() || isTyping}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};