import React, { useState, useEffect, useRef } from 'react';
import { Send, RefreshCw, Copy, Check, User, Search, Phone, Video, Menu, Volume2, Plus, Smile, FileText, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { generateResponse } from '../services/gemini';

export function ChatArea({ onClose, roomId, room }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const triggerSummarization = async (text) => {
        try {
            const aiMsg = {
                id: Date.now() + 1,
                role: 'assistant',
                content: '요약 중입니다...',
                type: 'loading'
            };
            setMessages(prev => [...prev, aiMsg]);

            const prompt = `다음 내용을 요약해줘:\n${text}`;
            const result = await generateResponse(prompt);

            setMessages(prev => {
                const filtered = prev.filter(m => m.type !== 'loading');
                return [...filtered, {
                    id: Date.now() + 2,
                    role: 'assistant',
                    summary: result.summary,
                    reply: result.reply,
                    type: 'result'
                }];
            });
        } catch (error) {
            console.error(error);
            setMessages(prev => {
                const filtered = prev.filter(m => m.type !== 'loading');
                return [...filtered, {
                    id: Date.now() + 2,
                    role: 'assistant',
                    content: '오류가 발생했습니다.',
                    type: 'text'
                }];
            });
        }
    };

    // Load emails from room into messages
    useEffect(() => {
        let isCancelled = false;

        const loadEmailsWithSummaries = async () => {
            if (room && room.emails && room.emails.length > 0) {
                const allMessages = [];

                for (const email of room.emails) {
                    // Add user message (email content)
                    const userMsg = {
                        id: `email-${email.id}`,
                        role: 'user',
                        content: email.subject,
                        fullBody: email.body,
                        type: 'text',
                        subject: email.subject,
                        from: email.from,
                        date: email.date
                    };
                    allMessages.push(userMsg);

                    // Add loading message
                    const loadingMsg = {
                        id: `loading-${email.id}`,
                        role: 'assistant',
                        content: '요약 중입니다...',
                        type: 'loading'
                    };
                    allMessages.push(loadingMsg);
                }

                if (!isCancelled) {
                    setMessages(allMessages);
                }

                // Generate summaries one by one
                for (let i = 0; i < room.emails.length; i++) {
                    if (isCancelled) break; // Stop if room changed

                    const email = room.emails[i];
                    try {
                        const prompt = `다음 이메일을 요약해줘:\n제목: ${email.subject}\n\n내용:\n${email.body}`;
                        const result = await generateResponse(prompt);

                        if (!isCancelled) {
                            setMessages(prev => {
                                const newMessages = [...prev];
                                const loadingIndex = newMessages.findIndex(m => m.id === `loading-${email.id}`);
                                if (loadingIndex !== -1) {
                                    newMessages[loadingIndex] = {
                                        id: `summary-${email.id}`,
                                        role: 'assistant',
                                        summary: result.summary,
                                        reply: result.reply,
                                        type: 'result'
                                    };
                                }
                                return newMessages;
                            });
                        }
                    } catch (error) {
                        console.error('요약 생성 실패:', error);
                        if (!isCancelled) {
                            setMessages(prev => {
                                const newMessages = [...prev];
                                const loadingIndex = newMessages.findIndex(m => m.id === `loading-${email.id}`);
                                if (loadingIndex !== -1) {
                                    newMessages[loadingIndex] = {
                                        id: `error-${email.id}`,
                                        role: 'assistant',
                                        content: '요약 생성에 실패했습니다.',
                                        type: 'text'
                                    };
                                }
                                return newMessages;
                            });
                        }
                    }
                }
            } else {
                if (!isCancelled) {
                    setMessages([]);
                }
            }
        };

        loadEmailsWithSummaries();

        // Cleanup function to cancel ongoing operations when room changes
        return () => {
            isCancelled = true;
        };
    }, [room, roomId]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), role: 'user', content: input, type: 'text' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        await triggerSummarization(input);
    };

    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState('');

    return (
        <div className="flex flex-col h-full bg-[#b2c7d9] shadow-2xl border border-gray-300 relative">
            {/* Modal for Full Content */}
            {showModal && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white w-full h-[80%] rounded-lg shadow-lg flex flex-col overflow-hidden">
                        <div className="flex justify-between items-center p-3 border-b bg-gray-50">
                            <span className="font-bold text-sm">전체 내용</span>
                            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-black">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 text-sm whitespace-pre-wrap leading-relaxed">
                            {modalContent}
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="h-12 bg-[#b2c7d9]/90 backdrop-blur-sm flex items-center justify-between px-3 shrink-0 z-10 border-b border-black/5 cursor-move">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-[12px] bg-white flex items-center justify-center text-gray-400 overflow-hidden border border-black/5">
                        <User size={16} fill="currentColor" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="font-semibold text-[14px] text-black leading-tight">{room?.name || '채팅방'}</span>
                        <div className="flex items-center gap-1 text-[10px] text-gray-600">
                            <User size={8} />
                            <span>{room?.emails?.length || 0}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-black/70">
                    <Search size={18} className="cursor-pointer hover:text-black" />
                    <Menu size={18} className="cursor-pointer hover:text-black" />
                    <div className="w-[1px] h-4 bg-black/10 mx-1"></div>
                    <X size={20} className="cursor-pointer hover:text-black" onClick={onClose} />
                </div>
            </div>

            {/* Announcement Bar */}
            <div className="px-3 pb-2 pt-2">
                <div className="bg-white/90 rounded-[4px] px-3 py-2 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <Volume2 size={14} className="text-blue-500 shrink-0" fill="currentColor" />
                        <span className="text-[12px] text-black truncate">나중에 면세점에서 조말론 구경해죠라....</span>
                    </div>
                    <span className="text-gray-400 text-[10px] ml-2">▼</span>
                </div>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-3 scrollbar-custom">
                {messages.map((msg) => {
                    return (
                        <div key={msg.id} className={cn("flex w-full mb-1", msg.role === 'user' ? "justify-end" : "justify-start")}>

                            {/* Assistant Profile */}
                            {msg.role === 'assistant' && (
                                <div className="flex flex-col items-start gap-1 mr-2 max-w-[80%]">
                                    <div className="flex items-start gap-2">
                                        <div className="w-8 h-8 rounded-[12px] bg-white flex items-center justify-center text-gray-400 overflow-hidden shrink-0 border border-black/5 mt-1">
                                            <User size={16} fill="currentColor" />
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <span className="text-[12px] text-gray-600 ml-1">{room?.name || 'AI'}</span>
                                            <div className="flex items-end gap-1.5">
                                                <div className="bg-white px-3 py-2 rounded-[4px] text-[13px] text-black shadow-sm relative leading-snug">
                                                    <div className="absolute top-[8px] -left-[5px] w-0 h-0 border-t-[5px] border-t-transparent border-r-[6px] border-r-white border-b-[5px] border-b-transparent"></div>

                                                    {msg.type === 'loading' ? (
                                                        <div className="flex items-center gap-2 text-gray-400">
                                                            <RefreshCw size={12} className="animate-spin" />
                                                            <span>...</span>
                                                        </div>
                                                    ) : msg.type === 'result' ? (
                                                        <div className="w-full">
                                                            <div className="font-bold text-xs mb-1 text-black">요약</div>
                                                            <p className="text-gray-800 mb-2 leading-relaxed">{msg.summary}</p>
                                                            <div className="border-t pt-2">
                                                                <div className="bg-gray-50 p-2 rounded text-gray-700 whitespace-pre-wrap">
                                                                    {msg.reply}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        msg.content
                                                    )}
                                                </div>
                                                <span className="text-[10px] text-gray-500 whitespace-nowrap mb-0.5">오후 12:54</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* User Message */}
                            {msg.role === 'user' && (
                                <div className="flex items-end gap-1.5 max-w-[80%] justify-end">
                                    <div className="flex flex-col items-end gap-0.5">
                                        <span className="text-[10px] text-yellow-900 font-bold">1</span>
                                        <span className="text-[10px] text-gray-500 whitespace-nowrap">오후 12:55</span>
                                    </div>
                                    <div className="bg-[#FEE500] px-3 py-2 rounded-[4px] text-[13px] text-black shadow-sm relative leading-snug flex flex-col gap-2">
                                        <div className="absolute top-[8px] -right-[5px] w-0 h-0 border-t-[5px] border-t-transparent border-l-[6px] border-l-[#FEE500] border-b-[5px] border-b-transparent"></div>
                                        <div>{msg.content}</div>
                                        {msg.fullBody && (
                                            <button
                                                onClick={() => {
                                                    setModalContent(msg.fullBody);
                                                    setShowModal(true);
                                                }}
                                                className="text-[11px] bg-white/50 hover:bg-white/80 px-2 py-1 rounded text-yellow-900 font-medium self-start transition-colors"
                                            >
                                                전체 보기
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}

                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white min-h-[120px] flex flex-col border-t border-gray-100">
                <div className="px-3 pt-2 pb-1 flex gap-3 text-gray-400">
                    <Plus size={20} className="hover:text-gray-600 cursor-pointer" />
                    <Smile size={20} className="hover:text-gray-600 cursor-pointer" />
                    <FileText size={20} className="hover:text-gray-600 cursor-pointer" />
                </div>

                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    className="w-full flex-1 bg-transparent border-none focus:ring-0 resize-none text-[13px] px-4 py-1 placeholder:text-gray-300 leading-relaxed"
                />

                <div className="flex justify-end items-center px-3 pb-3">
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className={cn(
                            "px-3 py-1 rounded-[4px] text-[11px] border transition-colors",
                            input.trim() ? "bg-[#FEE500] border-[#FEE500] text-black hover:bg-[#FDD835]" : "bg-white border-gray-200 text-gray-300"
                        )}
                    >
                        전송
                    </button>
                </div>
            </div>
        </div>
    );
}
