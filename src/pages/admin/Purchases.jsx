import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function Purchases() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Purchases"
            description="Track student project purchases and order status."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search purchases..."
            columns={[
                { label: "Order ID", key: "id" },
                { label: "Student", key: "student" },
                { label: "Project", key: "project" },
                { label: "Purchase Date", key: "date" },
                { label: "Payment Status", key: "paymentStatus" },
                { label: "Project Status", key: "projectStatus" }
            ]}
            emptyMessage="Purchase records will appear here once connected to the API."
        />
    );
}

export default Purchases;