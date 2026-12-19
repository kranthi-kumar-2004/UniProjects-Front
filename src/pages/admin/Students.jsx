import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function Students() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Students"
            description="Manage registered students on UniProjects."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search students..."
            columns={[
                { label: "Student ID", key: "id" },
                { label: "Student Name", key: "name" },
                { label: "Email", key: "email" },
                { label: "Mobile", key: "mobile" },
                { label: "Joined Date", key: "date" },
                { label: "Status", key: "status" }
            ]}
            emptyMessage="Student records will appear here once connected to the API."
        />
    );
}

export default Students;