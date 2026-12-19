import { Search } from "lucide-react";

function AdminPageShell({
    title,
    description,
    searchPlaceholder = "Search...",
    search,
    setSearch,
    actions,
    stats = [],
    columns = [],
    data = [],
    loading = false,
    emptyMessage = "No records found."
}) {
    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {title}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        {description}
                    </p>
                </div>

                {actions && (
                    <div className="flex flex-wrap gap-2">
                        {actions}
                    </div>
                )}

            </div>

            {/* Stats */}
            {stats.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-gray-200 bg-white p-5"
                        >
                            <p className="text-sm text-gray-500">
                                {stat.label}
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-gray-900">
                                {stat.value}
                            </h2>
                        </div>
                    ))}

                </div>
            )}

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

                {/* Search */}
                <div className="border-b border-gray-200 p-4">

                    <div className="relative max-w-sm">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            value={search || ""}
                            onChange={(e) => setSearch?.(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                        />

                    </div>

                </div>

                {/* Responsive Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[650px] text-left">

                        <thead className="bg-gray-50">

                            <tr>
                                {columns.map((column, index) => (
                                    <th
                                        key={index}
                                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500"
                                    >
                                        {column.label}
                                    </th>
                                ))}
                            </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (

                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="px-5 py-12 text-center text-gray-500"
                                    >
                                        Loading...
                                    </td>
                                </tr>

                            ) : data.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="px-5 py-12 text-center text-gray-500"
                                    >
                                        {emptyMessage}
                                    </td>
                                </tr>

                            ) : (

                                data.map((row, rowIndex) => (
                                    <tr key={rowIndex} className="hover:bg-gray-50">

                                        {columns.map((column, columnIndex) => (
                                            <td
                                                key={columnIndex}
                                                className="px-5 py-4 text-sm text-gray-700"
                                            >
                                                {column.render
                                                    ? column.render(row)
                                                    : row[column.key] ?? "-"}
                                            </td>
                                        ))}

                                    </tr>
                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AdminPageShell;