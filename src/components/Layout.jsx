import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './Sidebar';
import { BellOff } from 'lucide-react';
import { ChatArea } from './ChatArea';
import { SettingsModal } from './SettingsModal';

export function Layout() {
    const [activeRoomId, setActiveRoomId] = useState(null);
    // Load rooms from localStorage on initial mount
    const [rooms, setRooms] = useState(() => {
        const saved = localStorage.getItem('chatRooms');
        return saved ? JSON.parse(saved) : [];
    });
    // Load processed email IDs from localStorage
    const processedEmailIds = useRef((() => {
        const saved = localStorage.getItem('processedEmailIds');
        return saved ? new Set(JSON.parse(saved)) : new Set();
    })());
    const [emailLimit, setEmailLimit] = useState(() => {
        const saved = localStorage.getItem('emailLimit');
        return saved ? parseInt(saved) : 10;
    });
    const [showSettings, setShowSettings] = useState(false);
    // Load notification state from localStorage
    const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
        const saved = localStorage.getItem('notificationsEnabled');
        return saved !== null ? JSON.parse(saved) : true;
    });
    const audioRef = useRef(null); // Audio element for notification sound

    // Save rooms to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('chatRooms', JSON.stringify(rooms));
    }, [rooms]);

    // Save processed email IDs to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('processedEmailIds', JSON.stringify(Array.from(processedEmailIds.current)));
    }, [rooms]); // Trigger when rooms change (which happens when emails are added)

    // Save email limit to localStorage
    useEffect(() => {
        localStorage.setItem('emailLimit', emailLimit.toString());
    }, [emailLimit]);

    // Save notification state to localStorage
    useEffect(() => {
        localStorage.setItem('notificationsEnabled', JSON.stringify(notificationsEnabled));
    }, [notificationsEnabled]);

    // Initialize audio element
    useEffect(() => {
        audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3');
        audioRef.current.volume = 0.5;
    }, []);

    // Helper: Extract sender name from email address
    const extractSenderInfo = (fromString) => {
        // "김팀장 <kim@example.com>" -> { name: "김팀장", email: "kim@example.com" }
        // "kim@example.com" -> { name: "kim@example.com", email: "kim@example.com" }
        const match = fromString.match(/^(.+?)\s*<(.+?)>$/);
        if (match) {
            return { name: match[1].trim(), email: match[2].trim() };
        }
        return { name: fromString.trim(), email: fromString.trim() };
    };

    // Play notification sound
    const playNotificationSound = () => {
        if (notificationsEnabled && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(err => console.log('Audio play failed:', err));
        }
    };

    // Helper: Find or create room for sender
    const findOrCreateRoom = (senderEmail, senderName) => {
        setRooms(prevRooms => {
            const existingRoom = prevRooms.find(r => r.senderEmail === senderEmail);
            if (existingRoom) {
                return prevRooms; // Room already exists
            }

            // Create new room - use senderEmail as ID for uniqueness
            const newRoom = {
                id: senderEmail, // Use email as unique ID
                name: senderName,
                senderEmail: senderEmail,
                unread: 0,
                lastEmailDate: new Date(),
                emails: []
            };

            console.log('📬 New room created:', senderName, senderEmail);
            return [...prevRooms, newRoom];
        });
    };

    // Helper: Add email to room
    const addEmailToRoom = (senderEmail, email) => {
        setRooms(prevRooms => {
            return prevRooms.map(room => {
                if (room.senderEmail === senderEmail) {
                    // Check if email already exists
                    const emailExists = room.emails.some(e => e.id === email.id);
                    if (emailExists) {
                        return room;
                    }

                    return {
                        ...room,
                        emails: [...room.emails, email],
                        lastEmailDate: email.date,
                        unread: room.unread + 1
                    };
                }
                return room;
            });
        });
    };

    // Background polling with random intervals (30-90 seconds)
    useEffect(() => {
        let timeoutId;

        const scheduleNextPoll = () => {
            // Random interval between 30000ms (30s) and 90000ms (90s)
            const randomInterval = 30000 + Math.random() * 60000;
            console.log(`⏰ Next poll in ${Math.round(randomInterval / 1000)}s`);

            timeoutId = setTimeout(async () => {
                await fetchAndProcessEmails();
                scheduleNextPoll(); // Schedule next poll
            }, randomInterval);
        };

        const fetchAndProcessEmails = async () => {
            try {
                console.log('🔄 Fetching emails...');
                const response = await fetch(`/api/emails?limit=${emailLimit}`);
                const data = await response.json();

                if (data.success && data.emails.length > 0) {
                    console.log(`📧 Found ${data.emails.length} emails`);

                    for (const emailData of data.emails) {
                        // Skip if already processed
                        if (processedEmailIds.current.has(emailData.id)) {
                            continue;
                        }

                        processedEmailIds.current.add(emailData.id);

                        const senderInfo = extractSenderInfo(emailData.from);

                        // Create room if doesn't exist
                        findOrCreateRoom(senderInfo.email, senderInfo.name);

                        // Add email to room (with a small delay to ensure room is created)
                        setTimeout(() => {
                            const email = {
                                id: emailData.id,
                                subject: emailData.subject,
                                from: emailData.from,
                                date: new Date(emailData.date),
                                body: emailData.body,
                                fullBody: emailData.body,
                                isRead: false
                            };
                            addEmailToRoom(senderInfo.email, email);
                            console.log('✉️ Email added to room:', senderInfo.name);
                            // Play notification sound for new email
                            playNotificationSound();
                        }, 100);
                    }
                }
            } catch (error) {
                console.error('❌ Background polling failed:', error);
            }
        };

        // Initial fetch
        fetchAndProcessEmails();

        // Schedule first poll
        scheduleNextPoll();

        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [emailLimit]);

    // Mark room as read when opened
    useEffect(() => {
        if (activeRoomId) {
            setRooms(prevRooms =>
                prevRooms.map(room =>
                    room.id === activeRoomId
                        ? { ...room, unread: 0, emails: room.emails.map(e => ({ ...e, isRead: true })) }
                        : room
                )
            );
        }
    }, [activeRoomId]);

    const handleSimulate = async (type) => {
        // For backward compatibility with mock data
        const targetRoomId = type === 'telegram' ? 2 : 1;
        setActiveRoomId(targetRoomId);
    };

    // Get current room
    const currentRoom = rooms.find(r => r.id === activeRoomId);

    return (
        <div className="flex h-screen w-screen bg-white overflow-hidden font-sans relative">
            {/* Sidebar (Main Window) */}
            <div className="w-full h-full">
                <Sidebar
                    rooms={rooms}
                    activeRoomId={activeRoomId}
                    onSelectRoom={setActiveRoomId}
                    onAddRoom={() => {
                        const newId = Date.now();
                        setRooms([...rooms, { id: newId, name: `새 채팅 ${newId}`, unread: 0, emails: [] }]);
                        setActiveRoomId(newId);
                    }}
                    onSimulate={handleSimulate}
                    onOpenSettings={() => setShowSettings(true)}
                    notificationsEnabled={notificationsEnabled}
                    onToggleNotifications={() => setNotificationsEnabled(!notificationsEnabled)}
                />
            </div>

            {/* Popup Chat Window */}
            {activeRoomId && currentRoom && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[360px] h-[600px] z-50 shadow-2xl rounded-lg overflow-hidden border border-gray-300">
                    <ChatArea
                        roomId={activeRoomId}
                        room={currentRoom}
                        onClose={() => setActiveRoomId(null)}
                    />
                </div>
            )}

            {/* Dimmed Background */}
            {activeRoomId && (
                <div
                    className="absolute inset-0 bg-black/10 z-40"
                    onClick={() => setActiveRoomId(null)}
                ></div>
            )}

            {/* Settings Modal */}
            <SettingsModal
                isOpen={showSettings}
                onClose={() => setShowSettings(false)}
                emailLimit={emailLimit}
                onEmailLimitChange={setEmailLimit}
            />
        </div>
    );
}
