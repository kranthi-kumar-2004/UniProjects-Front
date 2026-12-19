import { useState } from "react";

function Settings() {

    const [notifications, setNotifications] = useState(true);
    const [maintenance, setMaintenance] = useState(false);

    const Toggle = ({ label, description, enabled, onChange }) => (

        <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">

            <div>
                <h3 className="font-medium text-gray-900">
                    {label}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    {description}
                </p>
            </div>

            <button
                type="button"
                onClick={() => onChange(!enabled)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    enabled ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-pressed={enabled}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        enabled ? "left-6" : "left-1"
                    }`}
                />
            </button>

        </div>
    );

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Settings
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Manage your admin preferences.
                </p>
            </div>

            {/* General Settings */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">

                <h2 className="text-lg font-semibold text-gray-900">
                    General Settings
                </h2>

                <div className="mt-4">

                    <Toggle
                        label="Admin Notifications"
                        description="Receive notifications about platform activity."
                        enabled={notifications}
                        onChange={setNotifications}
                    />

                    <Toggle
                        label="Maintenance Mode"
                        description="Toggle maintenance mode preference."
                        enabled={maintenance}
                        onChange={setMaintenance}
                    />

                </div>

            </div>

            {/* Account Settings */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">

                <h2 className="text-lg font-semibold text-gray-900">
                    Account Settings
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Admin profile and password management can be configured here.
                </p>

            </div>

            <p className="text-xs text-gray-400">
                These settings currently affect the local interface only.
                Backend persistence has not been implemented.
            </p>

        </div>
    );
}

export default Settings;