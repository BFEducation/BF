import React, { useState, useRef, useEffect } from 'react';
import { ASSETS } from '../data/appData';
import { ChatMessage } from '../types';

export const AiAssistantView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Bonjour ! 👋 J'ai vu que tu étudiais le projet sur l'Algérie. Veux-tu réviser le vocabulaire ou faire un petit quiz ?",
      time: '10:42'
    },
    {
      id: 'm2',
      sender: 'user',
      text: "Faisons un petit quiz rapide !",
      time: '10:45'
    },
    {
      id: 'm3',
      sender: 'ai',
      text: "Excellent choix ! 🚀 Voici ta première question :",
      time: '10:45',
      quiz: {
        question: "Quel est le chef-lieu de la wilaya d'Alger ?",
        options: [
          { key: 'A', text: 'Oran' },
          { key: 'B', text: 'Alger (الجزائر)', isCorrect: true },
          { key: 'C', text: 'Constantine' }
        ]
      }
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageText = textToSend || input.trim();
    if (!messageText) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageText,
          history: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            text: m.text
          }))
        })
      });

      const data = await response.json();
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || "C'est parfait ! As-tu d'autres questions ?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const aiMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: "Excellente idée ! Mars est surnommée la Planète Rouge car son sol est riche en oxyde de fer (la rouille). Quelle autre planète aimerais-tu découvrir ?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuizSelect = (key: string, text: string) => {
    setSelectedQuizOption(key);
    handleSendMessage(`J'ai choisi la réponse ${key}) ${text}`);
  };

  return (
    <div className="pt-20 pb-28 px-4 max-w-2xl mx-auto flex flex-col h-[calc(100vh-64px)] relative">
      {/* Header Info */}
      <div className="py-2 flex flex-col items-center justify-center shrink-0">
        <div className="relative w-20 h-20 mb-2">
          <div className="absolute inset-0 bg-[#00666e]/20 rounded-full animate-ping"></div>
          <img
            src={ASSETS.mascotTutor}
            alt="Bout de Ficelle AI"
            className="w-20 h-20 rounded-full object-cover relative z-10 border-4 border-[#eaefef] shadow-md"
          />
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#00666d] rounded-full border-2 border-white flex items-center justify-center z-20">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        <h1 className="font-display text-lg font-bold text-[#181c1d]">
          Bout de Ficelle AI
        </h1>
        <p className="font-label text-xs text-[#3e494a] text-center max-w-xs">
          Je suis là pour t'aider à apprendre ! (أنا هنا لمساعدتك)
        </p>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 overflow-y-auto space-y-4 py-2 pr-1 no-scrollbar">
        <div className="flex justify-center my-1">
          <span className="font-label text-[11px] text-[#3e494a] bg-[#eaefef] px-3 py-1 rounded-full">
            Aujourd'hui
          </span>
        </div>

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2 items-end ${
              m.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {m.sender === 'ai' && (
              <img
                src={ASSETS.mascotStanding}
                alt="AI Mascot"
                className="w-8 h-8 rounded-full object-cover shadow-sm shrink-0 mb-1"
              />
            )}

            <div
              className={`p-3.5 rounded-2xl max-w-[85%] shadow-sm relative text-sm ${
                m.sender === 'user'
                  ? 'bg-[#00666e] text-white rounded-br-sm'
                  : 'bg-[#eaefef] text-[#181c1d] rounded-bl-sm'
              }`}
            >
              <p className="font-body leading-relaxed">{m.text}</p>

              {/* Embedded Quiz if present */}
              {m.quiz && (
                <div className="bg-white rounded-xl p-3 shadow-sm border border-[#bdc9ca] mt-2 text-[#181c1d]">
                  <p className="font-label text-xs font-bold mb-2">
                    {m.quiz.question}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {m.quiz.options.map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => handleQuizSelect(opt.key, opt.text)}
                        className={`py-2 px-3 rounded-lg text-left font-body text-xs transition-colors ${
                          selectedQuizOption === opt.key
                            ? 'bg-[#9ff0f7] font-bold border border-[#00666d]'
                            : 'bg-[#f0f4f5] hover:bg-[#eaefef]'
                        }`}
                      >
                        {opt.key}) {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {m.time && (
                <span className="text-[10px] text-gray-400 block text-right mt-1">
                  {m.time}
                </span>
              )}
            </div>

            {m.sender === 'user' && (
              <img
                src={ASSETS.mascotAvatar}
                alt="User"
                className="w-8 h-8 rounded-full object-cover shadow-sm shrink-0 mb-1"
              />
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-2 items-end justify-start opacity-80">
            <img
              src={ASSETS.mascotStanding}
              alt="Mascot"
              className="w-8 h-8 rounded-full object-cover shadow-sm shrink-0"
            />
            <div className="bg-[#eaefef] rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5 h-9">
              <div className="w-2 h-2 bg-[#00666e] rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-[#00666e] rounded-full animate-bounce [animation-delay:150ms]"></div>
              <div className="w-2 h-2 bg-[#00666e] rounded-full animate-bounce [animation-delay:300ms]"></div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Action Chips */}
      <div className="py-2 flex gap-2 overflow-x-auto no-scrollbar snap-x shrink-0">
        <button
          onClick={() => handleSendMessage('Un indice, s\'il te plaît ! 💡 (تلميح من فضلك)')}
          className="snap-start flex-shrink-0 bg-[#d5e0f3] text-[#586373] font-label text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm hover:bg-[#bcc7da] transition-colors whitespace-nowrap"
        >
          Un indice ! 💡
        </button>
        <button
          onClick={() => handleSendMessage('Raconte-moi une histoire ! 📖')}
          className="snap-start flex-shrink-0 bg-[#d5e0f3] text-[#586373] font-label text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm hover:bg-[#bcc7da] transition-colors whitespace-nowrap"
        >
          Raconte une histoire 📖
        </button>
        <button
          onClick={() => handleSendMessage('Aide-moi à réviser la leçon sur l\'Algérie 🇩🇿')}
          className="snap-start flex-shrink-0 bg-[#d5e0f3] text-[#586373] font-label text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-sm hover:bg-[#bcc7da] transition-colors whitespace-nowrap"
        >
          Aide-moi pour l'Algérie 🇩🇿
        </button>
      </div>

      {/* Input Area */}
      <div className="pt-2 bg-[#f6fafa]/95 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2 bg-[#dfe3e3] rounded-full p-1 pl-4 shadow-sm focus-within:ring-2 focus-within:ring-[#00666e]">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Écris ta réponse ou pose une question..."
            className="flex-1 bg-transparent font-body text-sm text-[#181c1d] placeholder:text-[#3e494a] outline-none py-1.5"
          />
          <button
            onClick={() => handleSendMessage("Raconte-moi quelque chose d'intéressant !")}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#00666e] hover:bg-[#00666e]/10 transition-colors"
            title="Speech input"
          >
            <span className="material-symbols-outlined text-[20px] ms-fill">mic</span>
          </button>
          <button
            onClick={() => handleSendMessage()}
            className="w-9 h-9 rounded-full bg-[#00666e] text-white flex items-center justify-center shadow-sm hover:bg-[#00818b] transition-all"
            title="Send"
          >
            <span className="material-symbols-outlined text-[18px] ms-fill">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};
