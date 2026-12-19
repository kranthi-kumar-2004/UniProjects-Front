import { useCallback, useEffect, useState } from "react";

import {
    Search,
    Users,
    UserCheck,
    UserX,
    Eye,
    ShieldCheck,
    ShieldOff,
    ChevronLeft,
    ChevronRight,
    X,
    Mail,
    Phone,
    GraduationCap,
    CalendarDays,
    Building2,
    RefreshCw
} from "lucide-react";

import api from "../../services/api";

function Students() {

    const [students, setStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [totalElements, setTotalElements] = useState(0);

    const [loading, setLoading] = useState(true);

    const [updatingId, setUpdatingId] = useState(null);

    const [selectedStudent, setSelectedStudent] = useState(null);

    const [error, setError] = useState("");

    const pageSize = 10;

    const fetchStudents = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/admin/students", {
                params: {
                    keyword: search.trim(),
                    page,
                    size: pageSize
                }
            });

            const data = response.data;

            setStudents(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || 0);

        } catch (err) {

            console.error("Failed to fetch students:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load student records."
            );

        } finally {

            setLoading(false);

        }

    }, [search, page]);

    useEffect(() => {

        const timer = setTimeout(() => {
            fetchStudents();
        }, 350);

        return () => clearTimeout(timer);

    }, [fetchStudents]);

    const handleSearch = (value) => {

        setSearch(value);
        setPage(0);

    };

    const handleStatusChange = async (student) => {

        const newStatus = !student.active;

        const confirmed = window.confirm(
            `Are you sure you want to ${
                newStatus ? "activate" : "deactivate"
            } ${student.fullName}?`
        );

        if (!confirmed) return;

        try {

            setUpdatingId(student.id);

            const response = await api.patch(
                `/admin/students/${student.id}/status`,
                {
                    active: newStatus
                }
            );

            const updatedStudent = response.data;

            setStudents(previous =>
                previous.map(item =>
                    item.id === student.id
                        ? updatedStudent
                        : item
                )
            );

            if (selectedStudent?.id === student.id) {
                setSelectedStudent(updatedStudent);
            }

        } catch (err) {

            console.error("Status update failed:", err);

            alert(
                err.response?.data?.message ||
                "Unable to update student status."
            );

        } finally {

            setUpdatingId(null);

        }

    };

    const activeStudents = students.filter(
        student => student.active
    ).length;

    const inactiveStudents = students.filter(
        student => !student.active
    ).length;

    const formatDate = (date) => {

        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    };

    return (

        <div className="space-y-6 pb-8">

            {/* HEADER */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Students
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage registered students on UniProjects.
                    </p>
                </div>

                <button
                    onClick={fetchStudents}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? "animate-spin" : ""}
                    />

                    Refresh
                </button>

            </div>

            {/* STATISTICS */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <StatCard
                    title="Total Students"
                    value={totalElements}
                    icon={Users}
                    color="blue"
                />

                <StatCard
                    title="Active on This Page"
                    value={activeStudents}
                    icon={UserCheck}
                    color="green"
                />

                <StatCard
                    title="Inactive on This Page"
                    value={inactiveStudents}
                    icon={UserX}
                    color="red"
                />

            </div>

            {/* SEARCH */}

            <div className="rounded-2xl border border-gray-200 bg-white p-4">

                <div className="relative">

                    <Search
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Search by name, email or mobile number..."
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    />

                </div>

            </div>

            {/* ERROR */}

            {error && (

                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>

            )}

            {/* STUDENT TABLE */}

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                    <div>
                        <h2 className="font-bold text-gray-900">
                            Registered Students
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            {totalElements} students registered
                        </p>
                    </div>

                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                        Students
                    </span>

                </div>

                {loading ? (

                    <div className="flex min-h-64 items-center justify-center">

                        <RefreshCw
                            size={28}
                            className="animate-spin text-blue-600"
                        />

                    </div>

                ) : students.length === 0 ? (

                    <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">

                        <div className="mb-3 rounded-full bg-gray-100 p-4">
                            <Users size={28} className="text-gray-400" />
                        </div>

                        <h3 className="font-semibold text-gray-800">
                            No students found
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search keyword.
                        </p>

                    </div>

                ) : (

                    <>

                        {/* DESKTOP TABLE */}

                        <div className="hidden overflow-x-auto md:block">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">

                                    <tr>

                                        <th className="px-6 py-4">Student</th>

                                        <th className="px-6 py-4">Contact</th>

                                        <th className="px-6 py-4">Joined Date</th>

                                        <th className="px-6 py-4">Status</th>

                                        <th className="px-6 py-4 text-right">Actions</th>

                                    </tr>

                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {students.map(student => (

                                        <tr
                                            key={student.id}
                                            className="transition hover:bg-gray-50"
                                        >

                                            <td className="px-6 py-4">

                                                <div className="flex items-center gap-3">

                                                    <Avatar name={student.fullName} />

                                                    <div>
                                                        <p className="font-semibold text-gray-900">
                                                            {student.fullName}
                                                        </p>

                                                        <p className="text-xs text-gray-500">
                                                            ID: #{student.id}
                                                        </p>
                                                    </div>

                                                </div>

                                            </td>

                                            <td className="px-6 py-4">

                                                <p className="text-sm text-gray-700">
                                                    {student.email}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {student.mobileNumber}
                                                </p>

                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {formatDate(student.createdAt)}
                                            </td>

                                            <td className="px-6 py-4">
                                                <StatusBadge active={student.active} />
                                            </td>

                                            <td className="px-6 py-4">

                                                <div className="flex justify-end gap-2">

                                                    <button
                                                        onClick={() => setSelectedStudent(student)}
                                                        title="View details"
                                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                                                    >
                                                        <Eye size={17} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleStatusChange(student)}
                                                        disabled={updatingId === student.id}
                                                        title={student.active ? "Deactivate" : "Activate"}
                                                        className={`rounded-lg p-2 transition disabled:opacity-50 ${
                                                            student.active
                                                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                                : "bg-green-50 text-green-600 hover:bg-green-100"
                                                        }`}
                                                    >

                                                        {student.active
                                                            ? <ShieldOff size={17} />
                                                            : <ShieldCheck size={17} />
                                                        }

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                        {/* MOBILE CARDS */}

                        <div className="divide-y divide-gray-100 md:hidden">

                            {students.map(student => (

                                <div
                                    key={student.id}
                                    className="space-y-4 p-4"
                                >

                                    <div className="flex items-start justify-between gap-3">

                                        <div className="flex min-w-0 items-center gap-3">

                                            <Avatar name={student.fullName} />

                                            <div className="min-w-0">

                                                <h3 className="truncate font-semibold text-gray-900">
                                                    {student.fullName}
                                                </h3>

                                                <p className="text-xs text-gray-500">
                                                    Student #{student.id}
                                                </p>

                                            </div>

                                        </div>

                                        <StatusBadge active={student.active} />

                                    </div>

                                    <div className="space-y-2 text-sm text-gray-600">

                                        <div className="flex items-center gap-2">
                                            <Mail size={15} className="shrink-0 text-gray-400" />
                                            <span className="break-all">
                                                {student.email}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Phone size={15} className="text-gray-400" />
                                            {student.mobileNumber}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <CalendarDays size={15} className="text-gray-400" />
                                            Joined {formatDate(student.createdAt)}
                                        </div>

                                    </div>

                                    <div className="flex gap-2 border-t border-gray-100 pt-3">

                                        <button
                                            onClick={() => setSelectedStudent(student)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </button>

                                        <button
                                            onClick={() => handleStatusChange(student)}
                                            disabled={updatingId === student.id}
                                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold disabled:opacity-50 ${
                                                student.active
                                                    ? "bg-red-50 text-red-600"
                                                    : "bg-green-50 text-green-600"
                                            }`}
                                        >

                                            {student.active
                                                ? <ShieldOff size={16} />
                                                : <ShieldCheck size={16} />
                                            }

                                            {student.active ? "Deactivate" : "Activate"}

                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </>

                )}

                {/* PAGINATION */}

                <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-gray-500">
                        Showing {totalElements === 0 ? 0 : page * pageSize + 1}
                        {" - "}
                        {Math.min((page + 1) * pageSize, totalElements)}
                        {" of "}
                        {totalElements} students
                    </p>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">

                        <button
                            onClick={() => setPage(previous => Math.max(0, previous - 1))}
                            disabled={page === 0 || loading}
                            className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 disabled:opacity-40"
                        >
                            <ChevronLeft size={16} />
                            Previous
                        </button>

                        <span className="text-sm font-medium text-gray-600">
                            {totalPages === 0 ? 0 : page + 1} / {totalPages}
                        </span>

                        <button
                            onClick={() => setPage(previous => Math.min(totalPages - 1, previous + 1))}
                            disabled={page >= totalPages - 1 || loading || totalPages === 0}
                            className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={16} />
                        </button>

                    </div>

                </div>

            </div>

            {/* STUDENT DETAILS MODAL */}

            {selectedStudent && (

                <StudentDetailsModal
                    student={selectedStudent}
                    onClose={() => setSelectedStudent(null)}
                    onStatusChange={handleStatusChange}
                    updating={updatingId === selectedStudent.id}
                />

            )}

        </div>

    );

}

function StatCard({ title, value, icon: Icon, color }) {

    const colors = {
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600",
        red: "bg-red-50 text-red-600"
    };

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-5">

            <div className="flex items-center justify-between">

                <div>
                    <p className="text-sm text-gray-500">{title}</p>

                    <h3 className="mt-2 text-2xl font-bold text-gray-900">
                        {value}
                    </h3>
                </div>

                <div className={`rounded-xl p-3 ${colors[color]}`}>
                    <Icon size={23} />
                </div>

            </div>

        </div>

    );

}

function Avatar({ name }) {

    const initials = (name || "Student")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();

    return (

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
            {initials}
        </div>

    );

}

function StatusBadge({ active }) {

    return (

        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
            active
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
        }`}>

            <span className={`h-1.5 w-1.5 rounded-full ${
                active ? "bg-green-500" : "bg-red-500"
            }`} />

            {active ? "Active" : "Inactive"}

        </span>

    );

}

function StudentDetailsModal({
    student,
    onClose,
    onStatusChange,
    updating
}) {

    const formatDate = (date) => {

        if (!date) return "—";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    };

    return (

        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
            onClick={onClose}
        >

            <div
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-6"
                onClick={event => event.stopPropagation()}
            >

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Student Details
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Student ID: #{student.id}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                    >
                        <X size={19} />
                    </button>

                </div>

                <div className="mb-6 flex items-center gap-4 rounded-2xl bg-gray-50 p-4">

                    <Avatar name={student.fullName} />

                    <div className="min-w-0">

                        <h3 className="truncate font-bold text-gray-900">
                            {student.fullName}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {student.role}
                        </p>

                        <div className="mt-2">
                            <StatusBadge active={student.active} />
                        </div>

                    </div>

                </div>

                <div className="space-y-4">

                    <DetailItem
                        icon={Mail}
                        label="Email Address"
                        value={student.email}
                    />

                    <DetailItem
                        icon={Phone}
                        label="Mobile Number"
                        value={student.mobileNumber}
                    />

                    <DetailItem
                        icon={Building2}
                        label="College"
                        value={student.collegeName}
                    />

                    <DetailItem
                        icon={GraduationCap}
                        label="Branch"
                        value={student.branch}
                    />

                    <DetailItem
                        icon={ShieldCheck}
                        label="Referral Code"
                        value={student.referralCode}
                    />

                    <DetailItem
                        icon={CalendarDays}
                        label="Registration Date"
                        value={formatDate(student.createdAt)}
                    />

                </div>

                <button
                    onClick={() => onStatusChange(student)}
                    disabled={updating}
                    className={`mt-7 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition disabled:opacity-50 ${
                        student.active
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-green-50 text-green-600 hover:bg-green-100"
                    }`}
                >

                    {student.active
                        ? <ShieldOff size={18} />
                        : <ShieldCheck size={18} />
                    }

                    {updating
                        ? "Updating..."
                        : student.active
                            ? "Deactivate Student"
                            : "Activate Student"
                    }

                </button>

            </div>

        </div>

    );

}

function DetailItem({ icon: Icon, label, value }) {

    return (

        <div className="flex items-start gap-3">

            <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
                <Icon size={17} />
            </div>

            <div className="min-w-0 flex-1">

                <p className="text-xs text-gray-500">
                    {label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                    {value || "—"}
                </p>

            </div>

        </div>

    );

}

export default Students;