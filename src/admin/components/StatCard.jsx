function StatCard({
    title,
    value,
    icon: Icon,
    color = "indigo",
    subtitle
}) {

    const colors = {
        indigo: "bg-indigo-50 text-indigo-600",
        blue: "bg-blue-50 text-blue-600",
        green: "bg-green-50 text-green-600",
        orange: "bg-orange-50 text-orange-600",
        red: "bg-red-50 text-red-600",
        purple: "bg-purple-50 text-purple-600",
        emerald: "bg-emerald-50 text-emerald-600"
    };

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-start justify-between">

                <div>

                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                        {value ?? 0}
                    </h2>

                    {subtitle && (
                        <p className="mt-2 text-xs text-slate-400">
                            {subtitle}
                        </p>
                    )}

                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[color] || colors.indigo}`}>

                    {Icon && <Icon size={23} />}

                </div>

            </div>

        </div>
    );
}

export default StatCard;