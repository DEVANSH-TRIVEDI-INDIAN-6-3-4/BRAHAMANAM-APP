import React, { useContext, useState, useEffect, useRef, useMemo } from 'react';
import { AppContext } from '../App';
import type { AppContextType, ChatMessage, UserProfile } from '../types';
import { TEXTS, ICONS } from '../constants';
import { 
  Wifi, 
  WifiOff, 
  Sparkles, 
  AlertTriangle, 
  Send, 
  User, 
  ShieldAlert, 
  CheckCheck,
  Info
} from 'lucide-react';

const REACTION_EMOJIS = ['🙏', '❤️', '👍', '✨', '😂', '😮'];

const Chat: React.FC = () => {
  const { language, userProfile } = useContext(AppContext) as AppContextType & { userProfile: UserProfile };
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');
  const [infoAlert, setInfoAlert] = useState<string | null>(null);
  const [openReactionMenuId, setOpenReactionMenuId] = useState<number | null>(null);

  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate or retrieve persistent Session/Sender ID of our user (to differentiate in multi-browser scopes)
  const mySenderId = useMemo(() => {
    let savedId = localStorage.getItem('chat_sender_id');
    if (!savedId) {
      savedId = 'user_' + Math.random().toString(36).substring(2, 9);
      localStorage.setItem('chat_sender_id', savedId);
    }
    return savedId;
  }, []);

  const currentFont = language === 'HI' ? 'font-hindi' : 'font-serif';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (openReactionMenuId === null) return;
    const handleOutsideClick = () => {
      setOpenReactionMenuId(null);
    };
    window.addEventListener('click', handleOutsideClick);
    return () => {
      window.removeEventListener('click', handleOutsideClick);
    };
  }, [openReactionMenuId]);

  const handleReact = (messageId: number, emoji: string) => {
    if (!socketRef.current || connectionStatus !== 'connected') return;
    socketRef.current.send(JSON.stringify({
      type: 'reaction',
      messageId,
      emoji,
      senderId: mySenderId
    }));
  };

  // Establish WebSocket connection with auto-reconnect strategy
  const connectWebSocket = () => {
    if (socketRef.current) {
      socketRef.current.close();
    }

    setConnectionStatus('connecting');
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;

    try {
      const ws = new WebSocket(wsUrl);
      socketRef.current = ws;

      ws.onopen = () => {
        setConnectionStatus('connected');
        // Join channel
        ws.send(JSON.stringify({
          type: 'join',
          senderId: mySenderId,
          name: userProfile.name
        }));
      };

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);

          if (payload.type === 'history') {
            const mappedHistory: ChatMessage[] = payload.messages.map((m: any) => ({
              id: m.id,
              sender: m.senderId === mySenderId ? 'user' : 'other',
              senderId: m.senderId,
              name: m.name,
              text: m.text,
              isOffensive: m.isOffensive,
              reason: m.reason,
              timestamp: m.timestamp,
              reactions: m.reactions || {}
            }));
            setMessages(mappedHistory);
          } else if (payload.type === 'message') {
            const m = payload.message;
            const singleMessage: ChatMessage = {
              id: m.id,
              sender: m.senderId === mySenderId ? 'user' : 'other',
              senderId: m.senderId,
              name: m.name,
              text: m.text,
              isOffensive: m.isOffensive,
              reason: m.reason,
              timestamp: m.timestamp,
              reactions: m.reactions || {}
            };
            
            // Deduplicate safely
            setMessages(prev => {
              if (prev.some(item => item.id === singleMessage.id)) return prev;
              return [...prev, singleMessage];
            });

            // If incoming message our user sent was AI offensive moderated, notify them
            if (m.senderId === mySenderId && m.isOffensive) {
              setInfoAlert(
                language === 'HI'
                  ? `🌸 ध्यान दें: आपके संदेश को शांति और सौहार्दपूर्ण बनाए रखने के लिए एआई द्वारा संशोधित किया गया।`
                  : `🌸 Note: Your message was moderated by Gemini AI to maintain pure and respectful thoughts.`
              );
              setTimeout(() => setInfoAlert(null), 7000);
            }
          } else if (payload.type === 'reaction_update') {
            const { messageId, reactions } = payload;
            setMessages(prev => prev.map(msg => {
              if (msg.id === Number(messageId)) {
                return { ...msg, reactions };
              }
              return msg;
            }));
          } else if (payload.type === 'system') {
            console.log("System socket notification:", payload.text);
          }
        } catch (e) {
          console.error("Failed to parse websocket payload:", e);
        }
      };

      ws.onclose = () => {
        setConnectionStatus('disconnected');
        // Retry connection in 4 seconds
        reconnectTimeoutRef.current = setTimeout(() => {
          connectWebSocket();
        }, 4000);
      };

      ws.onerror = (err) => {
        console.warn("WebSocket client error state:", err);
        ws.close();
      };
    } catch (err) {
      console.error("WS initialize error:", err);
      setConnectionStatus('disconnected');
    }
  };

  useEffect(() => {
    connectWebSocket();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [userProfile.name, mySenderId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !socketRef.current || connectionStatus !== 'connected') return;

    // Send payload
    socketRef.current.send(JSON.stringify({
      type: 'message',
      senderId: mySenderId,
      name: userProfile.name,
      text: newMessage.trim()
    }));

    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-navy-dark">
      {/* Dynamic Header */}
      <header className="p-4 border-b border-gray-150 dark:border-navy-light/30 sticky top-0 bg-white/95 dark:bg-navy-dark/95 backdrop-blur-md z-30 transition-all flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="text-2.5xl">💬</span>
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-navy-dark ${
              connectionStatus === 'connected' 
                ? 'bg-emerald-500 animate-pulse' 
                : connectionStatus === 'connecting' 
                ? 'bg-amber-500 animate-bounce' 
                : 'bg-rose-500'
            }`} />
          </div>
          <div>
            <h1 className={`text-xl font-extrabold text-navy-dark dark:text-white tracking-tight leading-none ${currentFont}`}>
              {TEXTS.communityChat[language]}
            </h1>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-widest font-extrabold">
              {connectionStatus === 'connected' 
                ? (language === 'HI' ? "सक्रिय • सजीव संवाद कक्ष" : "ACTIVE • LIVE CONVERSATION") 
                : connectionStatus === 'connecting' 
                ? (language === 'HI' ? "जुड़ रहा है..." : "CONNECTING SECURELY...") 
                : (language === 'HI' ? "ऑफ़लाइन • प्रयास जारी" : "OFFLINE • RETRYING CONNECTION")}
            </p>
          </div>
        </div>

        {/* Network Status indicator */}
        <div className="flex items-center gap-2">
          {connectionStatus === 'connected' ? (
            <span className="flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 px-2.5 py-1 rounded-full font-bold">
              <Wifi className="w-3 h-3" />
              ONLINE
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 px-2.5 py-1 rounded-full font-bold animate-pulse">
              <WifiOff className="w-3 h-3" />
              OFFLINE
            </span>
          )}
        </div>
      </header>

      {/* Floating System Alerts & Moderation Warning Notices */}
      {infoAlert && (
        <div className="mx-4 mt-3 bg-amber-100/90 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900 px-4 py-3 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm animate-fade-in shadow-sm select-none">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-normal flex-1 font-medium">{infoAlert}</p>
          <button onClick={() => setInfoAlert(null)} className="text-[10px] font-bold text-gray-400 hover:text-gray-600">✕</button>
        </div>
      )}

      {/* Primary Message Stream */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto max-w-4xl w-full mx-auto pb-28">
        {messages.length === 0 && connectionStatus === 'connected' && (
          <div className="text-center text-gray-400 dark:text-gray-500 p-8 max-w-sm mx-auto bg-white dark:bg-navy-light/30 border border-dashed border-gray-200 dark:border-navy-light/40 rounded-3xl mt-12 space-y-3">
            <Sparkles className="w-10 h-10 text-saffron dark:text-gold-DEFAULT mx-auto animate-spin" />
            <p className="font-bold text-navy-dark dark:text-gray-200">
              {language === 'HI' ? "सजीव शंखनाद संवाद" : "Sacred Silence Broken"}
            </p>
            <p className="text-xs">
              {language === 'HI'
                ? "सजीव संवाद क्षेत्र रिक्त है। पहला पावन और सकारात्मक संदेश प्रेषित करें!"
                : "No live messages yet. Share the first word of greetings, peace, or query!"}
            </p>
          </div>
        )}

        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const timeString = msg.timestamp 
            ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : '';

          return (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 ${isUser ? 'justify-end animate-fade-in-right' : 'justify-start animate-fade-in-left'}`}
            >
              {/* Other User Profile Emblem */}
              {!isUser && (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white dark:bg-navy-light shadow-sm text-navy-dark dark:text-gold-light border border-gray-150 dark:border-navy-light/40 font-bold shrink-0 select-none">
                  <User className="w-4.5 h-4.5 text-saffron shrink-0" />
                </div>
              )}

              {/* Chat Speech Bubble */}
              <div className={`relative max-w-xs sm:max-w-md p-3.5 rounded-2xl shadow-sm border ${
                isUser 
                  ? 'bg-gradient-to-br from-saffron-dark to-amber-600 text-white border-saffron-dark rounded-tr-none' 
                  : 'bg-white dark:bg-navy-light text-navy-dark dark:text-gray-100 border-gray-150 dark:border-navy-light/20 rounded-tl-none'
              }`}>
                {/* Participant Name */}
                {!isUser && (
                  <p className="text-xs font-bold text-saffron-dark dark:text-gold-light pb-0.5 truncate flex items-center gap-1.5">
                    <span>{msg.name}</span>
                  </p>
                )}

                {/* AI-Moderated Warning Label */}
                {msg.isOffensive && (
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 text-[9px] font-extrabold uppercase tracking-wider rounded-lg mb-1.5 border border-amber-500/20 select-none">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>{language === 'HI' ? "एआई संशोधित" : "AI MODERATED SPEECH"}</span>
                    {msg.reason && (
                      <span className="opacity-75 font-normal lowercase italic select-none">({msg.reason})</span>
                    )}
                  </div>
                )}

                {/* Core Message Text */}
                <p className={`text-[14.5px] leading-relaxed break-words whitespace-pre-wrap ${msg.isOffensive ? 'italic opacity-90' : ''}`}>
                  {msg.text}
                </p>

                {/* Persistent 1-click Reaction Row under each message */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-black/5 dark:border-white/10">
                  {REACTION_EMOJIS.map((emoji) => {
                    const userIds = msg.reactions?.[emoji] || [];
                    const count = userIds.length;
                    const hasReacted = userIds.includes(mySenderId);

                    let btnStyle = '';
                    if (isUser) {
                      if (hasReacted) {
                        btnStyle = 'bg-white text-amber-900 border-white font-extrabold shadow-sm scale-105';
                      } else {
                        btnStyle = 'bg-white/10 hover:bg-white/20 text-white/80 border-white/10 hover:border-white/20';
                      }
                    } else {
                      if (hasReacted) {
                        btnStyle = 'bg-amber-100 dark:bg-gold-DEFAULT/30 text-amber-950 dark:text-gold-light border-amber-300 dark:border-gold-DEFAULT/40 font-extrabold scale-105';
                      } else {
                        btnStyle = 'bg-gray-50/70 hover:bg-gray-100 dark:bg-navy-dark dark:hover:bg-navy-dark/85 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 border-gray-150 dark:border-navy-light/10';
                      }
                    }

                    return (
                      <button
                        key={emoji}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReact(msg.id, emoji);
                        }}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold border transition-all duration-150 active:scale-90 cursor-pointer ${btnStyle}`}
                        title={count > 0 ? `${count} reaction${count > 1 ? 's' : ''}` : `React with ${emoji}`}
                      >
                        <span className="text-sm select-none">{emoji}</span>
                        {count > 0 && (
                          <span className="text-[10px] font-mono select-none font-bold">
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Bubble Footer details */}
                <div className="flex items-center justify-end gap-1.5 mt-1.5 opacity-60">
                  <span className="text-[9px] font-mono">{timeString}</span>
                  {isUser && <CheckCheck className="w-3 h-3 text-white/90" />}
                </div>
              </div>

              {/* Core User Avatar Icon */}
              {isUser && (
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-500 to-saffron text-white shadow-md border border-amber-600/10 font-bold shrink-0 select-none">
                  👤
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Fixed Chat Input Dock Panel */}
      <form 
        onSubmit={handleSendMessage} 
        className="fixed bottom-20 left-4 right-4 md:left-1/2 md:right-auto md:transform md:-translate-x-1/2 max-w-2xl w-[calc(100%-2rem)] md:w-full bg-white/95 dark:bg-navy-light border border-gray-150/90 dark:border-navy-DEFAULT/80 shadow-2xl rounded-2xl z-40 p-3.5 backdrop-blur-md"
      >
        <div className="flex items-center gap-2">
          {/* Main text box */}
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={connectionStatus !== 'connected'}
            placeholder={
              connectionStatus === 'connected' 
                ? TEXTS.typeMessage[language] 
                : (language === 'HI' ? "कनेक्शन जुड़ने की प्रतीक्षा कर रहे हैं..." : "Waiting for socket online connection...")
            }
            className={`flex-1 px-4 py-3 rounded-xl bg-gray-100 dark:bg-navy-DEFAULT border text-sm text-navy-dark dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border-gray-200 dark:border-navy-light/40 focus:outline-none focus:ring-2 focus:ring-saffron dark:focus:ring-gold-dark disabled:opacity-50 transition-all ${currentFont}`}
          />

          {/* Send Trigger */}
          <button 
            type="submit" 
            disabled={connectionStatus !== 'connected' || newMessage.trim() === ''}
            className="p-3.5 rounded-xl bg-gradient-to-r from-saffron to-amber-500 text-white hover:brightness-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shrink-0 flex items-center justify-center cursor-pointer"
            title={language === 'HI' ? 'संदेश भेजें' : 'Send message'}
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
