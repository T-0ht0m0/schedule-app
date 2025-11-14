import Link from 'next/link'

export default function Navigation() {
    return (
        <nav className="bg-blue-600 text-white p-4 shadow-md">
            <div className="container mx-auto flex gap-6">
                <Link
                    href="/"
                    className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    ホーム
                </Link>
                <Link
                    href="/add"
                    className="px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                    新規追加
                </Link>
            </div>
        </nav>
    )
}
