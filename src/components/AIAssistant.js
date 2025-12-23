import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Sparkles, Send } from 'lucide-react';

const AIAssistant = ({ menuDishes }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Nə yeyəcəyinizə qərar verə bilmirsiniz? Gəlin kömək edim! Nə yemək istərdiniz?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    const menuItems = menuDishes.map(dish => `- ${dish.name}: ${dish.ingredients.join(', ')}`).join('\n');
    const systemMessage = {
      role: 'system',
      content: `You are a helpful restaurant assistant for a restaurant named Payonaz. Your goal is to help customers choose a dish from the menu to order. You MUST respond ONLY in Azerbaijani. Be friendly and concise. Your recommendations must be based ONLY on the menu items provided. Do not ask the customer how they want to prepare the food; they are ordering from a restaurant, not cooking. Here is the menu:\n${menuItems}`
    };

    try {
      const apiKey = ""; // Warning: Hardcoding keys is a security risk!
      if (!apiKey) {
        throw new Error('OpenAI API key not found.');
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [systemMessage, ...newMessages.map(({ role, content }) => ({ role, content }))]
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      setMessages(prevMessages => [...prevMessages, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error communicating with OpenAI:', error);
      setMessages(prevMessages => [...prevMessages, { role: 'assistant', content: 'Sorry, I am having trouble connecting. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mb-8 shadow-lg rounded-2xl border-none bg-card/80 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl font-bold">
          <Sparkles className="h-6 w-6 mr-3 text-primary" />
          AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-4 h-48 overflow-y-auto p-4 bg-muted/50 rounded-lg">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs md:max-w-md p-3 rounded-xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-xs md:max-w-md p-3 rounded-xl bg-background">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-primary rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                  <div className="h-2 w-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., 'Something spicy with chicken'"
            className="flex-1 resize-none"
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
          />
          <Button onClick={handleSendMessage} disabled={isLoading} size="icon" className="h-auto aspect-square">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIAssistant;
