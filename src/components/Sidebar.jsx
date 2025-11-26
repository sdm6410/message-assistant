import React, { useState } from 'react';
import { MessageSquare, User, Settings, Bell, BellOff, MoreHorizontal, Plus, Search, Smile, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar({ rooms, activeRoomId, onSelectRoom, onAddRoom, onSimulate, onOpenSettings, notificationsEnabled, onToggleNotifications }) {
    const [filter, setFilter] = useState('all'); // 'all' or 'unread'

    // Filter rooms based on selected tab
    const filteredRooms = filter === 'unread'
        ? rooms.filter(room => room.unread > 0)
        : rooms;

    // Calculate total unread count
    const totalUnread = rooms.reduce((sum, room) => sum + room.unread, 0);

    return (
        <div className="flex h-full shrink-0">
            {/* Navigation Rail (Leftmost) */}
            <div className="w-[68px] bg-[#ECECED] flex flex-col items-center py-6 gap-8 border-r border-gray-200 pt-8">
                <button className="text-gray-400 hover:text-black transition-colors">
                    <User size={26} />
                </button>
                <button className="text-black relative">
                    <MessageSquare size={26} fill="currentColor" />
                    {totalUnread > 0 && (
                        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full border-2 border-[#ECECED]">
                            {totalUnread}
                        </span>
                    )}
                </button>
                <button className="text-gray-400 hover:text-black transition-colors">
                    <MoreHorizontal size={26} />
                </button>

                <div className="mt-auto flex flex-col gap-8 pb-4">
                    <button className="text-gray-400 hover:text-black transition-colors">
                        <Smile size={26} />
                    </button>
                    <button
                        onClick={onToggleNotifications}
                        className={cn(
                            "transition-colors",
                            notificationsEnabled ? "text-gray-400 hover:text-black" : "text-red-500 hover:text-red-600"
                        )}
                    >
                        {notificationsEnabled ? <Bell size={26} /> : <BellOff size={26} />}
                    </button>
                    <button onClick={onOpenSettings} className="text-gray-400 hover:text-black transition-colors">
                        <Settings size={26} />
                    </button>
                </div>
            </div>

            {/* Chat List Panel */}
            <div className="w-[320px] bg-white flex flex-col border-r border-gray-200">
                {/* Header */}
                <div className="h-16 px-5 flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-xl text-black">채팅</span>
                        <span className="text-xs text-gray-400">▼</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-800">
                        <Search size={22} />
                        <MessageSquare size={22} className="scale-x-[-1]" />
                        <Plus size={24} className="cursor-pointer" onClick={onAddRoom} />
                    </div>
                </div>

                {/* Tabs */}
                <div className="px-5 pb-3 flex items-center gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                            filter === 'all'
                                ? "bg-black text-white"
                                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        전체
                    </button>
                    <button
                        onClick={() => setFilter('unread')}
                        className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1 transition-colors",
                            filter === 'unread'
                                ? "bg-black text-white"
                                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                        )}
                    >
                        안읽음 {totalUnread > 0 && <span className="text-red-500 font-bold">{totalUnread}</span>}
                    </button>
                    <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400">
                        <Plus size={16} />
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto scrollbar-custom">
                    {filteredRooms.map((room) => (
                        <button
                            key={room.id}
                            onClick={() => onSelectRoom(room.id)}
                            className={cn(
                                "w-full flex px-5 py-3 hover:bg-[#F2F2F2] transition-colors relative group",
                                activeRoomId === room.id ? "bg-[#F2F2F2]" : ""
                            )}
                        >
                            <div className="relative shrink-0 mr-3">
                                <div className="w-[50px] h-[50px] rounded-[20px] bg-[#b2c7d9] flex items-center justify-center text-white overflow-hidden border border-black/5">
                                    <User size={24} />
                                </div>
                            </div>

                            <div className="flex-1 text-left overflow-hidden pt-0.5">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="font-bold text-[15px] text-gray-900 truncate max-w-[160px]">{room.name}</span>
                                    <span className="text-[11px] text-gray-400 whitespace-nowrap">오후 2:12</span>
                                </div>
                                <div className="flex justify-between items-start">
                                    <div className="text-[13px] text-gray-500 truncate w-[180px] leading-snug">
                                        최근 대화 내용이 여기에 표시됩니다...
                                    </div>
                                    {room.unread > 0 && (
                                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center mt-0.5">
                                            {room.unread}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Integration Controls */}
                <div className="p-4 border-t bg-gray-50">
                    <div className="text-xs font-bold text-gray-400 mb-2">메일 연동</div>
                    <div className="bg-green-50 border border-green-200 rounded px-3 py-2 mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-xs text-green-700 font-medium">자동 동기화 중...</span>
                        </div>
                        <p className="text-[10px] text-green-600 mt-1">30초~1분 30초마다 새 메일을 확인합니다</p>
                    </div>
                    <div className="flex gap-2 mt-2">
                        <button
                            onClick={() => onSimulate('email')}
                            className="flex-1 bg-gray-100 text-gray-500 text-xs py-1.5 rounded hover:bg-gray-200"
                        >
                            가상 메일
                        </button>
                        <button
                            onClick={() => onSimulate('telegram')}
                            className="flex-1 bg-gray-100 text-gray-500 text-xs py-1.5 rounded hover:bg-gray-200"
                        >
                            가상 텔레그램
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
