import TicketsApp from "@/app/components/apps/tickets";
import BreadcrumbComp from "../../layout/shared/breadcrumb/BreadcrumbComp";
import type { Metadata } from "next";
import { getPageTitle } from "@/lib/branding-metadata";

export const metadata: Metadata = {
  title: getPageTitle("Ticket App"),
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
const Tickets = () => {
  return (
    <>
      <BreadcrumbComp title="Tickets App" items={BCrumb} />
      <TicketsApp />
    </>
  );
};

export default Tickets;
