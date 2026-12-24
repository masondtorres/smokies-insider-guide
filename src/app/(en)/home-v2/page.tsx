import { redirect } from "next/navigation";

// The old preview should lead visitors to the maintained homepage.
export default function HomeV2Page() {
  redirect("/");
}
