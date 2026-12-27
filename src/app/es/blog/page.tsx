import { BlogIndex, blogMetadata } from "@/components/hidden-gems";

export const metadata = blogMetadata("es", "index");

export default function Page() {
  return <BlogIndex locale="es" />;
}
