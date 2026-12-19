import { useCallback, useEffect, useRef, useState } from "react";

import {
    Mail,
    MessageCircle,
    Headphones,
    Send,
    Plus,
    ArrowLeft,
    X
} from "lucide-react";

import api from "../../services/api";

const SUPPORT_EMAIL = "uniprojectsdev@gmail.com";
const WHATSAPP_NUMBER = "919494427953";

function Support() {
    const [conversations, setConversations] = useState([]);
    const [selected, setSelected] = useState(null);
    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");
    const [subject, setSubject] = useState("");
    const [initialMessage, setInitialMessage] = useState("");

    const [showNewConversation, setShowNewConversation] = useState(false);
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [messagesLoading, setMessagesLoading] = useState(false);

    const bottomRef = useRef(null);

    // Fetch conversations
    const fetchConversations = useCallback(async () => {
        try {
            const response = await api.get("/support/conversations");
            setConversations(response.data);
        } catch (error) {
            console.error("Failed to load conversations", error);
        }
    }, []);

    // Fetch messages for selected conversation
    const fetchMessages = useCallback(async (id) => {
        try {
            setMessagesLoading(true);

            const response = await api.get(
                `/support/conversations/${id}/messages`
            );

            setMessages(response.data);
        } catch (error) {
            console.error("Failed to load messages", error);
        } finally {
            setMessagesLoading(false);
        }
    }, []);

    // Fetch conversations only when Support opens
    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    // Poll messages every 3 seconds only while a conversation is open
    useEffect(() => {
        if (!selected?.id) {
            setMessages([]);
            return;
        }

        const conversationId = selected.id;

        // Fetch immediately
        fetchMessages(conversationId);

        // Continue fetching every 3 seconds
        const timer = setInterval(() => {
            fetchMessages(conversationId);
        }, 3000);

        // Stop polling when switching or closing conversation
        return () => clearInterval(timer);

    }, [selected?.id, fetchMessages]);

    // Scroll to latest message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    // Open conversation
    const openConversation = (conversation) => {
        setSelected(conversation);
        setMessages([]);
    };

    // Create new conversation
    const createConversation = async (event) => {
        event.preventDefault();

        if (!subject.trim() || !initialMessage.trim()) return;

        try {
            setLoading(true);

            const response = await api.post(
                "/support/conversations",
                {
                    subject: subject.trim(),
                    message: initialMessage.trim()
                }
            );

            setShowNewConversation(false);
            setSubject("");
            setInitialMessage("");

            await fetchConversations();

            // Selecting it starts message fetching and polling
            setSelected(response.data);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to create conversation."
            );
        } finally {
            setLoading(false);
        }
    };

    // Send message
    const sendMessage = async (event) => {
        event.preventDefault();

        if (!message.trim() || !selected || sending) return;

        try {
            setSending(true);

            const text = message.trim();
            setMessage("");

            await api.post(
                `/support/conversations/${selected.id}/messages`,
                {
                    message: text
                }
            );

            // Refresh after sending
            await fetchMessages(selected.id);
            await fetchConversations();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Message could not be sent."
            );
        } finally {
            setSending(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="space-y-6 pb-8">

            {/* PAGE HEADER */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Help & Support
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    We're here to help you with your projects and orders.
                </p>
            </div>

            {/* CONTACT OPTIONS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <ContactCard
                    icon={Mail}
                    title="Email Support"
                    description="Send us your questions or concerns."
                    action="Write an email"
                    onClick={() => {
                        window.location.href =
                            `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("UniProjects Support")}`;
                    }}
                    color="blue"
                />

                <ContactCard
                    icon={MessageCircle}
                    title="WhatsApp Support"
                    description="Contact our support team directly."
                    action="Chat on WhatsApp"
                    onClick={() => {
                        if (!WHATSAPP_NUMBER) {
                            alert("WhatsApp support number will be available soon.");
                            return;
                        }

                        window.open(
                            `https://wa.me/${WHATSAPP_NUMBER}`,
                            "_blank",
                            "noopener,noreferrer"
                        );
                    }}
                    color="green"
                />

            </div>

            {/* LIVE CHAT */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                {/* CHAT HEADER */}
                <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-3">

                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <Headphones size={23} />
                        </div>

                        <div>
                            <h2 className="font-bold text-gray-900">
                                Live Support Chat
                            </h2>

                            <p className="text-xs text-gray-500">
                                Chat with our support team.
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={() => setShowNewConversation(true)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        <Plus size={17} />
                        New Conversation
                    </button>

                </div>

                <div className="grid min-h-[500px] grid-cols-1 md:grid-cols-[280px_1fr]">

                    {/* CONVERSATION LIST */}
                    <div
                        className={`border-b border-gray-100 md:border-b-0 md:border-r ${
                            selected ? "hidden md:block" : ""
                        }`}
                    >

                        <div className="p-4">
                            <h3 className="text-sm font-bold text-gray-800">
                                Your Conversations
                            </h3>
                        </div>

                        {conversations.length === 0 ? (

                            <div className="px-5 py-10 text-center">

                                <MessageCircle
                                    size={28}
                                    className="mx-auto text-gray-300"
                                />

                                <p className="mt-3 text-sm text-gray-500">
                                    No conversations yet.
                                </p>

                            </div>

                        ) : (

                            <div className="max-h-[450px] overflow-y-auto">

                                {conversations.map(item => (

                                    <button
                                        key={item.id}
                                        onClick={() => openConversation(item)}
                                        className={`w-full border-t border-gray-100 p-4 text-left transition hover:bg-gray-50 ${
                                            selected?.id === item.id
                                                ? "bg-blue-50"
                                                : ""
                                        }`}
                                    >

                                        <div className="flex items-center justify-between gap-2">

                                            <p className="truncate text-sm font-semibold text-gray-900">
                                                {item.subject}
                                            </p>

                                            <span
                                                className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                                                    item.status === "OPEN"
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-gray-100 text-gray-500"
                                                }`}
                                            >
                                                {item.status}
                                            </span>

                                        </div>

                                        <p className="mt-2 line-clamp-2 text-xs text-gray-500">
                                            {item.lastMessage}
                                        </p>

                                        <p className="mt-2 text-[11px] text-gray-400">
                                            {formatDate(item.lastMessageAt)}
                                        </p>

                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                    {/* CHAT WINDOW */}
                    <div
                        className={`flex min-h-[500px] flex-col ${
                            selected ? "" : "hidden md:flex"
                        }`}
                    >

                        {!selected ? (

                            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">

                                <div className="rounded-full bg-blue-50 p-5 text-blue-600">
                                    <MessageCircle size={32} />
                                </div>

                                <h3 className="mt-4 font-bold text-gray-900">
                                    Welcome to Support
                                </h3>

                                <p className="mt-2 max-w-xs text-sm text-gray-500">
                                    Select a conversation or start a new one to chat with our support team.
                                </p>

                            </div>

                        ) : (

                            <>

                                {/* CHAT HEADER */}
                                <div className="flex items-center gap-3 border-b border-gray-100 p-4">

                                    <button
                                        onClick={() => setSelected(null)}
                                        className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
                                    >
                                        <ArrowLeft size={19} />
                                    </button>

                                    <div className="rounded-full bg-blue-50 p-2.5 text-blue-600">
                                        <Headphones size={19} />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <h3 className="truncate text-sm font-bold text-gray-900">
                                            {selected.subject}
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            UniProjects Support
                                        </p>

                                    </div>

                                    <span
                                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                            selected.status === "OPEN"
                                                ? "bg-green-50 text-green-700"
                                                : "bg-gray-100 text-gray-500"
                                        }`}
                                    >
                                        {selected.status}
                                    </span>

                                </div>

                                {/* MESSAGES */}
                                <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">

                                    {messagesLoading && messages.length === 0 ? (

                                        <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                            Loading messages...
                                        </div>

                                    ) : messages.length === 0 ? (

                                        <div className="flex h-full items-center justify-center text-sm text-gray-500">
                                            No messages found.
                                        </div>

                                    ) : (

                                        messages.map(item => {

                                            const mine = item.senderRole === "STUDENT";

                                            return (

                                                <div
                                                    key={item.id}
                                                    className={`flex ${
                                                        mine ? "justify-end" : "justify-start"
                                                    }`}
                                                >

                                                    <div
                                                        className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
                                                            mine
                                                                ? "rounded-br-sm bg-blue-600 text-white"
                                                                : "rounded-bl-sm border border-gray-200 bg-white text-gray-800"
                                                        }`}
                                                    >

                                                        <p className="whitespace-pre-wrap break-words text-sm">
                                                            {item.message}
                                                        </p>

                                                        <p
                                                            className={`mt-2 text-[10px] ${
                                                                mine
                                                                    ? "text-blue-100"
                                                                    : "text-gray-400"
                                                            }`}
                                                        >
                                                            {formatDate(item.createdAt)}
                                                        </p>

                                                    </div>

                                                </div>

                                            );
                                        })
                                    )}

                                    <div ref={bottomRef} />

                                </div>

                                {/* MESSAGE INPUT */}
                                {selected.status === "OPEN" ? (

                                    <form
                                        onSubmit={sendMessage}
                                        className="flex items-center gap-2 border-t border-gray-100 p-3"
                                    >

                                        <input
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            placeholder="Write your message..."
                                            maxLength={5000}
                                            className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />

                                        <button
                                            type="submit"
                                            disabled={!message.trim() || sending}
                                            className="rounded-xl bg-blue-600 p-3 text-white hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            <Send size={18} />
                                        </button>

                                    </form>

                                ) : (

                                    <div className="border-t border-gray-100 p-4 text-center text-sm text-gray-500">
                                        This conversation is closed.
                                    </div>

                                )}

                            </>

                        )}

                    </div>

                </div>

            </div>

            {/* NEW CONVERSATION MODAL */}
            {showNewConversation && (

                <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">

                    <form
                        onSubmit={createConversation}
                        className="w-full max-w-lg space-y-4 rounded-t-3xl bg-white p-5 sm:rounded-2xl sm:p-6"
                    >

                        <div className="flex items-center justify-between">

                            <h2 className="text-xl font-bold text-gray-900">
                                New Conversation
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShowNewConversation(false)}
                                className="rounded-lg bg-gray-100 p-2"
                            >
                                <X size={18} />
                            </button>

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Subject
                            </label>

                            <input
                                value={subject}
                                onChange={e => setSubject(e.target.value)}
                                placeholder="What do you need help with?"
                                maxLength={150}
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Your Message
                            </label>

                            <textarea
                                value={initialMessage}
                                onChange={e => setInitialMessage(e.target.value)}
                                placeholder="Explain your issue..."
                                rows={5}
                                maxLength={5000}
                                required
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />

                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Creating..." : "Start Conversation"}
                        </button>

                    </form>

                </div>

            )}

        </div>
    );
}

function ContactCard({
    icon: Icon,
    title,
    description,
    action,
    onClick,
    color
}) {
    const styles = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600"
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            <div className={`mb-4 inline-flex rounded-xl p-3 ${styles[color]}`}>
                <Icon size={24} />
            </div>

            <h3 className="font-bold text-gray-900">
                {title}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
                {description}
            </p>

            <button
                onClick={onClick}
                className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
                {action}
                <span>→</span>
            </button>

        </div>
    );
}

export default Support;