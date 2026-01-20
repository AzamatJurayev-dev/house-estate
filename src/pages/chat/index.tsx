"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

/* ================= TYPES ================= */

type ChatType = "group" | "private";

type Chat = {
    id: number;
    name: string;
    type: ChatType;
    online?: boolean;
};

type Message = {
    id: number;
    chatId: number;
    sender: string;
    content: string;
    time: string;
    mine?: boolean;
};

/* ================= MOCK DATA ================= */

const chats: Chat[] = [
    { id: 1, name: "Frontend A", type: "group" },
    { id: 2, name: "Backend B", type: "group" },
    { id: 3, name: "John Doe", type: "private", online: true },
    { id: 4, name: "Jane Smith", type: "private", online: false },
];

const initialMessages: Message[] = [
    {
        id: 1,
        chatId: 1,
        sender: "Azamat",
        content: "Bugun React Hooksni davom ettiramiz",
        time: "09:10",
    },
    {
        id: 2,
        chatId: 1,
        sender: "You",
        content: "Tushundim 👍",
        time: "09:11",
        mine: true,
    },
    {
        id: 3,
        chatId: 3,
        sender: "John Doe",
        content: "Exam qachon bo‘ladi?",
        time: "10:00",
    },
];

/* ================= PAGE ================= */

export default function ChatPage() {
    const [activeChat, setActiveChat] = useState<Chat>(chats[0]);
    const [messages, setMessages] =
        useState<Message[]>(initialMessages);
    const [text, setText] = useState("");

    const scrollRef = useRef<HTMLDivElement>(null);

    /* ================= HELPERS ================= */

    const chatMessages = useMemo(
        () => messages.filter((m) => m.chatId === activeChat.id),
        [messages, activeChat]
    );

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatMessages]);

    /* ================= HANDLERS ================= */

    const sendMessage = () => {
        if (!text.trim()) return;

        setMessages((prev) => [
            ...prev,
            {
                id: Date.now(),
                chatId: activeChat.id,
                sender: "You",
                content: text,
                time: new Date().toLocaleTimeString().slice(0, 5),
                mine: true,
            },
        ]);

        setText("");
    };

    const deleteMessage = (id: number) => {
        if (!confirm("Xabarni o‘chirishni xohlaysizmi?")) return;
        setMessages((prev) => prev.filter((m) => m.id !== id));
    };

    /* ================= UI ================= */

    return (
        <div className="h-[calc(100vh-120px)] flex border rounded-2xl overflow-hidden bg-background">
            {/* LEFT – CHAT LIST */}
            <div className="w-72 border-r">
                <div className="p-4 font-semibold">Chats</div>

                <ScrollArea className="h-full">
                    {chats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setActiveChat(chat)}
                            className={cn(
                                "w-full text-left px-4 py-3 hover:bg-muted transition",
                                activeChat.id === chat.id && "bg-muted"
                            )}
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">{chat.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {chat.type === "group" ? "Group chat" : "Private chat"}
                                    </p>
                                </div>

                                {chat.type === "private" && (
                                    <span
                                        className={cn(
                                            "w-2 h-2 rounded-full",
                                            chat.online ? "bg-green-500" : "bg-gray-400"
                                        )}
                                    />
                                )}
                            </div>
                        </button>
                    ))}
                </ScrollArea>
            </div>

            {/* RIGHT – CHAT WINDOW */}
            <div className="flex-1 flex flex-col">
                {/* HEADER */}
                <div className="p-4 border-b flex items-center justify-between">
                    <div>
                        <h2 className="font-semibold">{activeChat.name}</h2>
                        <p className="text-xs text-muted-foreground">
                            {activeChat.type === "group"
                                ? "Group conversation"
                                : activeChat.online
                                    ? "Online"
                                    : "Offline"}
                        </p>
                    </div>

                    {activeChat.type === "group" && (
                        <Badge variant="outline">Group</Badge>
                    )}
                </div>

                {/* MESSAGES */}
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-3">
                        {chatMessages.map((msg) => (
                            <div
                                key={msg.id}
                                className={cn(
                                    "max-w-[70%] rounded-xl px-3 py-2 text-sm",
                                    msg.mine
                                        ? "ml-auto bg-primary text-primary-foreground"
                                        : "bg-muted"
                                )}
                            >
                                {!msg.mine && (
                                    <p className="text-xs font-medium mb-1">
                                        {msg.sender}
                                    </p>
                                )}

                                <p>{msg.content}</p>

                                <div className="flex items-center justify-between gap-2 mt-1">
                                    <span className="text-xs opacity-70">{msg.time}</span>

                                    {msg.mine && (
                                        <button
                                            onClick={() => deleteMessage(msg.id)}
                                            className="opacity-70 hover:opacity-100"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div ref={scrollRef} />
                    </div>
                </ScrollArea>

                {/* INPUT */}
                <div className="p-4 border-t flex gap-2">
                    <Input
                        placeholder="Type a message..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    />
                    <Button onClick={sendMessage}>
                        <Send size={16} />
                    </Button>
                </div>
            </div>
        </div>
    );
}
