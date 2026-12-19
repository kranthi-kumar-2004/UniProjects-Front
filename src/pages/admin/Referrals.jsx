import { useState } from "react";
import AdminPageShell from "./AdminPageShell";

function Referrals() {

    const [search, setSearch] = useState("");

    return (
        <AdminPageShell
            title="Referral Management"
            description="Monitor student referral codes and referral activity."
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Search referral codes..."
            columns={[
                { label: "Referral ID", key: "id" },
                { label: "Student", key: "student" },
                { label: "Referral Code", key: "code" },
                { label: "Total Referrals", key: "totalReferrals" },
                { label: "Successful Referrals", key: "successfulReferrals" },
                { label: "Status", key: "status" }
            ]}
            emptyMessage="Referral records will appear here once connected to the API."
        />
    );
}

export default Referrals;