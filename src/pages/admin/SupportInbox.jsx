import { useCallback, useEffect, useRef, useState } from "react";

import {
    Search,
    MessageCircle,
    Send,
    ArrowLeft,
    CheckCircle,
    RefreshCw,
    Lock,
    Unlock
} from "lucide-react";

import api from "../../services/api";

function SupportInbox() {

    const [conversations, setConversations] = useState([]);

    const [selected, setSelected] = useState(null);

    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);

    const [sending, setSending] = useState(false);

    const bottomRef = useRef(null);

    const fetchConversations = useCallback(async () => {

        try {

            const response = await api.get(
                "/admin/support/conversations"
            );

            setConversations(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }, []);

    const fetchMessages = useCallback(async (id) => {

        try {

            const response = await api.get(
                `/admin/support/conversations/${id}/messages`
            );

            setMessages(response.data);

        } catch (error) {

            console.error(error);

        }

    }, []);

    useEffect(() => {

        fetchConversations();

        const timer = setInterval(fetchConversations, 3000);

        return () => clearInterval(timer);

    }, [fetchConversations]);

    useEffect(() => {

        if (!selected) return;

        fetchMessages(selected.id);

        const timer = setInterval(() => {
            fetchMessages(selected.id);
        }, 3000);

        return () => clearInterval(timer);

    }, [selected, fetchMessages]);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    const sendMessage = async (event) => {

        event.preventDefault();

        if (!message.trim() || !selected || sending) return;

        try {

            setSending(true);

            const text = message.trim();

            setMessage("");

            await api.post(
                `/admin/support/conversations/${selected.id}/messages`,
                {
                    message: text
                }
            );

            await fetchMessages(selected.id);
            await fetchConversations();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to send message."
            );

        } finally {

            setSending(false);

        }

    };

    const changeStatus = async () => {

        if (!selected) return;

        const newStatus =
            selected.status === "OPEN" ? "CLOSED" : "OPEN";

        try {

            const response = await api.patch(
                `/admin/support/conversations/${selected.id}/status`,
                {
                    status: newStatus
                }
            );

            setSelected(response.data);

            await fetchConversations();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update conversation."
            );

        }

    };

    const filteredConversations = conversations.filter(item => {

        const value = search.toLowerCase();

        return (
            item.studentName?.toLowerCase().includes(value) ||
            item.studentEmail?.toLowerCase().includes(value) ||
            item.subject?.toLowerCase().includes(value)
        );

    });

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

            <div>

                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                    Support Inbox
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Manage student conversations and provide assistance.
                </p>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <StatCard
                    title="Total Conversations"
                    value={conversations.length}
                    icon={MessageCircle}
                />

                <StatCard
                    title="Open Conversations"
                    value={conversations.filter(
                        item => item.status === "OPEN"
                    ).length}
                    icon={CheckCircle}
                />

            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                <div className="border-b border-gray-100 p-4">

                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search student or conversation..."
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-500"
                        />

                    </div>

                </div>

                <div className="grid min-h-[600px] grid-cols-1 md:grid-cols-[320px_1fr]">

                    {/* CONVERSATION LIST */}

                    <div className={`border-b border-gray-100 md:border-b-0 md:border-r ${
                        selected ? "hidden md:block" : ""
                    }`}>

                        <div className="p-4">

                            <h3 className="font-bold text-gray-900">
                                Conversations
                            </h3>

                        </div>

                        {loading ? (

                            <div className="p-10 text-center">
                                <RefreshCw className="mx-auto animate-spin text-blue-600" />
                            </div>

                        ) : filteredConversations.length === 0 ? (

                            <div className="p-8 text-center text-sm text-gray-500">
                                No conversations found.
                            </div>

                        ) : (

                            <div className="max-h-[550px] overflow-y-auto">

                                {filteredConversations.map(item => (

                                    <button
                                        key={item.id}
                                        onClick={() => setSelected(item)}
                                        className={`w-full border-t border-gray-100 p-4 text-left hover:bg-gray-50 ${
                                            selected?.id === item.id
                                                ? "bg-blue-50"
                                                : ""
                                        }`}
                                    >

                                        <div className="flex items-center justify-between gap-2">

                                            <p className="truncate text-sm font-bold text-gray-900">
                                                {item.studentName}
                                            </p>

                                            {item.unreadCount > 0 && (

                                                <span className="rounded-full bg-blue-600 px-2 py-1 text-[10px] font-bold text-white">
                                                    {item.unreadCount}
                                                </span>

                                            )}

                                        </div>

                                        <p className="mt-1 truncate text-xs text-gray-500">
                                            {item.studentEmail}
                                        </p>

                                        <p className="mt-2 truncate text-sm font-medium text-gray-700">
                                            {item.subject}
                                        </p>

                                        <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                                            {item.lastMessage}
                                        </p>

                                        <div className="mt-3 flex items-center justify-between">

                                            <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                                                item.status === "OPEN"
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-gray-100 text-gray-500"
                                            }`}>
                                                {item.status}
                                            </span>

                                            <span className="text-[10px] text-gray-400">
                                                {formatDate(item.lastMessageAt)}
                                            </span>

                                        </div>

                                    </button>

                                ))}

                            </div>

                        )}

                    </div>

                    {/* CHAT WINDOW */}

                    <div className={`flex min-h-[600px] flex-col ${
                        selected ? "" : "hidden md:flex"
                    }`}>

                        {!selected ? (

                            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">

                                <MessageCircle
                                    size={40}
                                    className="text-gray-300"
                                />

                                <h3 className="mt-4 font-bold text-gray-900">
                                    Support Inbox
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Select a student conversation to reply.
                                </p>

                            </div>

                        ) : (

                            <>

                                <div className="flex items-center gap-3 border-b border-gray-100 p-4">

                                    <button
                                        onClick={() => setSelected(null)}
                                        className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
                                    >
                                        <ArrowLeft size={18} />
                                    </button>

                                    <div className="min-w-0 flex-1">

                                        <h3 className="truncate font-bold text-gray-900">
                                            {selected.studentName}
                                        </h3>

                                        <p className="truncate text-xs text-gray-500">
                                            {selected.studentEmail}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-blue-600">
                                            {selected.subject}
                                        </p>

                                    </div>

                                    <button
                                        onClick={changeStatus}
                                        className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                                            selected.status === "OPEN"
                                                ? "bg-red-50 text-red-600"
                                                : "bg-green-50 text-green-600"
                                        }`}
                                    >

                                        {selected.status === "OPEN"
                                            ? <Lock size={15} />
                                            : <Unlock size={15} />
                                        }

                                        <span className="hidden sm:inline">
                                            {selected.status === "OPEN"
                                                ? "Close"
                                                : "Reopen"
                                            }
                                        </span>

                                    </button>

                                </div>

                                <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">

                                    {messages.map(item => {

                                        const admin = item.senderRole === "ADMIN";

                                        return (

                                            <div
                                                key={item.id}
                                                className={`flex ${
                                                    admin ? "justify-end" : "justify-start"
                                                }`}
                                            >

                                                <div className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[75%] ${
                                                    admin
                                                        ? "rounded-br-sm bg-blue-600 text-white"
                                                        : "rounded-bl-sm border border-gray-200 bg-white text-gray-800"
                                                }`}>

                                                    {!admin && (

                                                        <p className="mb-1 text-xs font-bold text-blue-600">
                                                            {item.senderName}
                                                        </p>

                                                    )}

                                                    <p className="whitespace-pre-wrap break-words text-sm">
                                                        {item.message}
                                                    </p>

                                                    <p className={`mt-2 text-[10px] ${
                                                        admin
                                                            ? "text-blue-100"
                                                            : "text-gray-400"
                                                    }`}>
                                                        {formatDate(item.createdAt)}
                                                    </p>

                                                </div>

                                            </div>

                                        );

                                    })}

                                    <div ref={bottomRef} />

                                </div>

                                {selected.status === "OPEN" ? (

                                    <form
                                        onSubmit={sendMessage}
                                        className="flex items-center gap-2 border-t border-gray-100 p-3"
                                    >

                                        <input
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            placeholder="Reply to student..."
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
                                        This conversation is closed. Reopen it to reply.
                                    </div>

                                )}

                            </>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );

}

function StatCard({ title, value, icon: Icon }) {

    return (

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5">

            <div>

                <p className="text-sm text-gray-500">
                    {title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                    {value}
                </h3>

            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={23} />
            </div>

        </div>

    );

}

export default SupportInbox;