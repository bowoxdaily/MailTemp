import UserProfile from "@/app/components/user-profile";
import type { Metadata } from "next";
import { getPageTitle } from "@/lib/branding-metadata";

export const metadata: Metadata = {
  title: getPageTitle("User Profile"),
};


const Notes = () => {

  return (
    <>
        <UserProfile/>
    </>
  );
};

export default Notes;
