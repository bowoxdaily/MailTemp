
import BreadcrumbComp from "@/app/dashboard/layout/shared/breadcrumb/BreadcrumbComp";
import BlogPost from "@/app/components/apps/blog/BlogPost";
import { Metadata } from "next";
import { getPageTitle } from "@/lib/branding-metadata";

const BCrumb = [
  {
    to: "/dashboard",
    title: "Home",
  },
  {
    title: "Blog app",
  },
];
export const metadata: Metadata = {
  title: getPageTitle("Blog Post"),
};
const Blog = () => {
  return (
    <>
     <BreadcrumbComp title="Blog app" items={BCrumb} />
     <BlogPost/>
    </>
  );
};
export default Blog;
