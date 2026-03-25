
import NotesApp from "@/app/components/apps/notes";
import BreadcrumbComp from "../../layout/shared/breadcrumb/BreadcrumbComp";
import type { Metadata } from "next";
import { getPageTitle } from "@/lib/branding-metadata";

export const metadata: Metadata = {
  title: getPageTitle("Notes App"),
};

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Notes",
  },
];
const Notes = () => {

  return (
    <>
     
        <BreadcrumbComp title="Notes app" items={BCrumb} />
        <NotesApp/>
    </>
  );
};

export default Notes;
