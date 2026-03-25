import CreateTicketForm from "@/app/components/apps/tickets/CreateTicketForm";
import type { Metadata } from "next";
import { getPageTitle } from "@/lib/branding-metadata";
import BreadcrumbComp from "@/app/dashboard/layout/shared/breadcrumb/BreadcrumbComp";


export const metadata: Metadata = {
    title: getPageTitle("Create Ticket"),
};

const BCrumb = [
    {
        to: "/dashboard",
        title: "Home",
    },
    {
        title: "Tickets",
    },
];
const CreateTickets = () => {
    return (
        <>
            <BreadcrumbComp title="Tickets App" items={BCrumb} />
            <CreateTicketForm />

        </>
    );
};

export default CreateTickets;