import { BlogIndex, blogMetadata } from "@/components/hidden-gems";

export const metadata = blogMetadata("en", "index");

export default function Page() {
  return <BlogIndex locale="en" />;
}
