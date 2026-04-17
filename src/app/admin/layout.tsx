import { getServerSession } from "next-auth/next"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect('/api/auth/signin')
    }

    return (
        <div className="admin-layout">
            <nav className="admin-nav">
                <h1>Admin Dashboard</h1>
                {/* Add admin navigation here */}
            </nav>
            <main className="admin-content">
                {children}
            </main>
        </div>
    )
}
