import { redirect } from "next/navigation"

export default function ProfileRedirect() {
    // In real app, check auth state and redirect to /u/[username]
    redirect("/u/Guest")
}
