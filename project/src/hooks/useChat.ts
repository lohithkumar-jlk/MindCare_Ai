import { useState, useCallback } from 'react';
import { ChatMessage, ChatSession } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: uuidv4(),
        content: generateAIResponse(content),
        sender: 'ai',
        timestamp: new Date(),
        emotion: 'supportive',
        sentiment: 0.8,
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  }, []);

  const startNewSession = useCallback(() => {
    const session: ChatSession = {
      id: uuidv4(),
      userId: '1', // Would come from auth context
      messages: [],
      startTime: new Date(),
      topics: [],
    };

    setCurrentSession(session);
    setMessages([]);
    
    // Welcome message
    const welcomeMessage: ChatMessage = {
      id: uuidv4(),
      content: "Hello! I'm your MindCare AI companion. I'm here to support you with whatever is on your mind. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date(),
      emotion: 'welcoming',
    };

    setMessages([welcomeMessage]);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
    setCurrentSession(null);
  }, []);

  return {
    messages,
    isTyping,
    currentSession,
    sendMessage,
    startNewSession,
    clearChat,
  };
};

function generateAIResponse(userMessage: string): string {
  const responses = [
    "I understand how you're feeling. It's completely normal to experience these emotions, and I'm here to help you work through them.",
    "Thank you for sharing that with me. Let's explore some strategies that might help you feel more balanced.",
    "That sounds challenging. What would feel most supportive for you right now?",
    "I hear you. It takes courage to open up about these feelings. How long have you been experiencing this?",
    "Your feelings are valid. Let's try a brief mindfulness exercise that might help you feel more grounded.",
    "I'm glad you're taking time to focus on your mental health. What has helped you cope with similar situations in the past?",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}