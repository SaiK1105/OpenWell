import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatMessage, Dass21Scores, Page, QuickAction } from '../types';
import { createChatSession } from '../services/geminiService';
import { AI_SYSTEM_INSTRUCTION } from '../constants';
import { UserIcon, SIHIcon, SendIcon } from './icons/Icons';
import type { Chat } from '@google/genai';

interface AiChatProps {
  dass21Scores: Dass21Scores | null;
  initialPrompt: string | null;
  onChatStart: () => void;
  setCurrentPage: (page: Page) => void;
}

const parseResponse = (text: string): { text: string, actions: QuickAction[] } => {
    const actions: QuickAction[] = [];
    const regex = /\[QUICK_ACTION:(.*?)\|(.*?):(.*?)\]/g;
    let cleanText = text;

    let match;
    while ((match = regex.exec(text)) !== null) {
        actions.push({
            text: match[1],
            type: match[2] as 'PROMPT' | 'NAVIGATE',
            value: match[3],
        });
    }
    
    cleanText = cleanText.replace(regex, '').trim();

    return { text: cleanText, actions };
};

const AiChat: React.FC<AiChatProps> = ({ dass21Scores, initialPrompt, onChatStart, setCurrentPage }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const initializeChat = useCallback((firstMessage?: ChatMessage) => {
    try {
        chatSessionRef.current = createChatSession(AI_SYSTEM_INSTRUCTION);
        setMessages(firstMessage ? [firstMessage] : [
            {
                sender: 'model',
                text: 'Hello! I am your OpenWELL AI Companion. How are you feeling today? Feel free to share anything on your mind.',
            },
        ]);
    } catch (error) {
        console.error("Failed to initialize chat:", error);
        setMessages([
            {
                sender: 'model',
                text: 'Sorry, I am having trouble connecting right now. Please check your API Key and refresh the page.',
            },
        ]);
    }
  }, []);

  const sendMessage = useCallback(async (messageText: string) => {
    if (!chatSessionRef.current) return;
    setIsLoading(true);
    
    // Clear actions from the last model message
    setMessages(prev => prev.map(msg => ({ ...msg, actions: [] })));

    try {
        const stream = await chatSessionRef.current.sendMessageStream({ message: messageText });
        
        let modelResponse = '';
        setMessages((prev) => [...prev, { sender: 'model', text: '' }]);
        
        for await (const chunk of stream) {
            modelResponse += chunk.text;
            const { text: cleanText, actions } = parseResponse(modelResponse);
            setMessages((prev) => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { sender: 'model', text: cleanText, actions };
                return newMessages;
            });
        }
    } catch (error) {
        console.error('Error sending message:', error);
        setMessages((prev) => [
            ...prev,
            { sender: 'model', text: 'I encountered an error. Please try again.' },
        ]);
    } finally {
        setIsLoading(false);
    }
  }, []);

  const startContextualChat = useCallback(async (scores: Dass21Scores) => {
    const contextMessage = `I just completed the DASS-21 assessment. My results show: Depression - ${scores.depression.severity} (score: ${scores.depression.score}), Anxiety - ${scores.anxiety.severity} (score: ${scores.anxiety.score}), and Stress - ${scores.stress.severity} (score: ${scores.stress.score}). I'd like to talk about this and understand what it means for me.`;
    const userMessage: ChatMessage = { sender: 'user', text: contextMessage };
    initializeChat(userMessage);
    await sendMessage(contextMessage);
  }, [initializeChat, sendMessage]);

  const startPromptedChat = useCallback(async (prompt: string) => {
    const userMessage: ChatMessage = { sender: 'user', text: prompt };
    initializeChat(userMessage);
    await sendMessage(prompt);
  }, [initializeChat, sendMessage]);

  useEffect(() => {
    if (dass21Scores) {
      startContextualChat(dass21Scores);
      onChatStart();
    } else if (initialPrompt) {
      startPromptedChat(initialPrompt);
      onChatStart();
    } else if (messages.length === 0) {
      initializeChat();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dass21Scores, initialPrompt, onChatStart]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !chatSessionRef.current) return;
    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    const messageToSend = input;
    setInput('');
    await sendMessage(messageToSend);
  };

  const handleActionClick = (action: QuickAction) => {
    if (action.type === 'PROMPT') {
        const userMessage: ChatMessage = { sender: 'user', text: action.text };
        setMessages(prev => [...prev.map(msg => ({...msg, actions: []})), userMessage]);
        sendMessage(action.value);
    } else if (action.type === 'NAVIGATE') {
        setCurrentPage(action.value as Page);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="space-y-6">
          {messages.map((msg, index) => (
            <div key={index}>
              <div className={`flex items-start gap-4 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                {msg.sender === 'model' && (
                  <div className="w-10 h-10 flex-shrink-0 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center">
                    <SIHIcon className="w-6 h-6"/>
                  </div>
                )}
                <div className={`max-w-md p-4 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-sky-600 text-white rounded-br-none'
                      : 'bg-slate-100 text-slate-800 rounded-bl-none'
                  }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-10 h-10 flex-shrink-0 bg-slate-200 rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-slate-600"/>
                  </div>
                )}
              </div>
              {msg.actions && msg.actions.length > 0 && (
                <div className="flex justify-start gap-2 mt-3 ml-14">
                    {msg.actions.map((action, actionIndex) => (
                        <button key={actionIndex} onClick={() => handleActionClick(action)} className="bg-sky-100 text-sky-700 font-semibold text-sm py-2 px-4 rounded-full hover:bg-sky-200 transition-colors">
                            {action.text}
                        </button>
                    ))}
                </div>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.sender !== 'model' && (
            <div className="flex items-start gap-4">
               <div className="w-10 h-10 flex-shrink-0 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center">
                  <SIHIcon className="w-6 h-6"/>
                </div>
              <div className="bg-slate-100 text-slate-800 p-4 rounded-2xl rounded-bl-none">
                <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse delay-75"></span>
                    <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse delay-150"></span>
                    <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse delay-300"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 border-t bg-slate-50 rounded-b-xl">
        <div className="flex items-center bg-white rounded-lg border focus-within:ring-2 focus-within:ring-sky-500">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message here..."
            className="w-full p-4 border-none focus:ring-0 rounded-lg"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-4 text-sky-600 disabled:text-slate-400 hover:text-sky-800 transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiChat;