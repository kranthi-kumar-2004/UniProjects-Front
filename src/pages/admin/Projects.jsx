import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function Projects() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Project Management"
            description="Manage ready-made and custom projects."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search projects..."
            columns={[
                { label: "Project ID", key: "id" },
                { label: "Project Name", key: "title" },
                { label: "Category", key: "category" },
                { label: "Technology", key: "technology" },
                { label: "Project Type", key: "type" },
                { label: "Status", key: "status" }
            ]}
            emptyMessage="Project records will appear here once connected to the API."
        />
    );
}

export default Projects;