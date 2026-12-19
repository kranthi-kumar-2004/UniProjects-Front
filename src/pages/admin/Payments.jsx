import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function Payments() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Payments"
            description="Monitor payment transactions and revenue."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search transactions..."
            columns={[
                { label: "Payment ID", key: "id" },
                { label: "Student", key: "student" },
                { label: "Transaction ID", key: "transactionId" },
                { label: "Amount", key: "amount" },
                { label: "Payment Date", key: "date" },
                { label: "Status", key: "status" }
            ]}
            emptyMessage="Payment records will appear here once connected to the API."
        />
    );
}

export default Payments;