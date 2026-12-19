import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function CustomRequests() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Custom Project Requests"
            description="Review and manage custom project requests submitted by students."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search custom requests..."
            columns={[
                { label: "Request ID", key: "id" },
                { label: "Student", key: "studentName" },
                { label: "Project Title", key: "projectTitle" },
                { label: "Technologies", key: "technologies" },
                { label: "Budget", key: "budget" },
                { label: "Status", key: "status" },
                { label: "Created Date", key: "date" }
            ]}
            emptyMessage="Custom project requests will appear here once connected to the API."
        />
    );
}

export default CustomRequests;