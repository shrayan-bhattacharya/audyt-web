import { redirect } from "next/navigation";

// Login removed: the public demo needs no authentication.
export default function LoginPage() {
  redirect("/audit");
}
