import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from './services/geminiService';
import Bubble from './components/Bubble';
import Login from './components/Login';
import { ChatMessage } from './types';
import { GREETINGS } from './constants';

interface UserContext {
    monthlyIncome?: string;
    existingEmi?: string;
    cibilScore?: string;
}

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userPhone, setUserPhone] = useState('');
  const [userName, setUserName] = useState('');
  const [userLang, setUserLang] = useState('en');
  const [userContext, setUserContext] = useState<UserContext>({});
  
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle Login
  const handleLogin = (data: { name: string; phone: string; language: string; monthlyIncome?: string; existingEmi?: string; cibilScore?: string }) => {
    setUserName(data.name);
    setUserPhone(data.phone);
    setUserLang(data.language);
    setUserContext({
        monthlyIncome: data.monthlyIncome,
        existingEmi: data.existingEmi,
        cibilScore: data.cibilScore
    });
    setIsLoggedIn(true);

    // Initialize Chat with greeting in selected language
    const greetingText = GREETINGS[data.language] || GREETINGS['en'];
    setMessages([
        {
            id: 'init-1',
            role: 'assistant',
            content: '',
            timestamp: Date.now(),
            data: {
              language: data.language,
              action: 'info',
              assistant_message: greetingText,
              confidence: 1
            }
          }
    ]);
  };

  // Focus input when logged in
  useEffect(() => {
    if (isLoggedIn) {
        setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isLoggedIn]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setIsLoading(true);

    const newUserMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newUserMsg]);

    try {
      // Check if this is the first user interaction to inject context
      let promptToSend = userText;
      const userMessageCount = messages.filter(m => m.role === 'user').length;
      
      if (userMessageCount === 0) {
        // Prepare context string
        const contextParts = [`User Name: ${userName}`];
        if (userContext.monthlyIncome) contextParts.push(`Monthly Income: ₹${userContext.monthlyIncome}`);
        if (userContext.existingEmi) contextParts.push(`Existing EMI: ₹${userContext.existingEmi}`);
        if (userContext.cibilScore) contextParts.push(`CIBIL Score: ${userContext.cibilScore}`);
        
        const contextStr = contextParts.join(', ');
        promptToSend = `[System: The user has provided the following profile context: ${contextStr}. Use this to personalize the response.]\n\n${userText}`;
      }
      
      const response = await sendMessageToGemini(promptToSend);
      
      const newAssistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '', // Content is driven by data for assistant
        data: response,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, newAssistantMsg]);
    } catch (error) {
      console.error("Failed to get response", error);
    } finally {
      setIsLoading(false);
      // Keep focus
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center shadow-sm sticky top-0 z-10">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-3 shadow-sm">
          L
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">LoanAdvisor Agent</h1>
          <p className="text-xs text-slate-500">AI Banking Assistant • Multilingual</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
             {/* Display user name if available */}
             {userName && (
                <span className="hidden md:inline-block text-sm text-slate-600 font-medium">
                  {userName}
                </span>
             )}
            {/* Language Selector Dropdown */}
            <select 
              value={userLang} 
              onChange={(e) => setUserLang(e.target.value)}
              className="text-xs font-medium px-2 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">Hindi (हिंदी)</option>
              <option value="kn">Kannada (ಕನ್ನಡ)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="ta">Tamil (தமிழ்)</option>
            </select>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        <div className="max-w-3xl mx-auto w-full">
            {messages.map((msg) => (
            <Bubble key={msg.id} message={msg} />
            ))}
            
            {isLoading && (
            <div className="flex justify-start animate-pulse">
                <div className="bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                </div>
                </div>
            </div>
            )}
            <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t border-slate-200 p-4 sticky bottom-0">
        <div className="max-w-3xl mx-auto relative flex items-center">
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-full py-3 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm disabled:opacity-50"
            placeholder={
                userLang === 'hi' ? "लोन, ईएमआई के बारे में पूछें..." :
                userLang === 'kn' ? "ಸಾಲ, ಇಎಂಐ ಬಗ್ಗೆ ಕೇಳಿ..." :
                userLang === 'te' ? "రుణం, EMI గురించి అడగండి..." :
                userLang === 'ta' ? "கடன், EMI பற்றி கேளுங்கள்..." :
                "Ask about loans, EMI, or eligibility..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <svg
              className="w-5 h-5 transform rotate-90"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
        <div className="max-w-3xl mx-auto text-center mt-2">
            <p className="text-[10px] text-slate-400">
                LoanAdvisor Agent can make mistakes. Please verify important financial information with your bank.
            </p>
        </div>
      </footer>
    </div>
  );
};

export default App;