import Link from "next/link"
import { Component } from "lucide-react"

export function Navbar() {
    return (
        <nav className="border-b border-white/10 bg-black/20 backdrop-blur-xl sticky top-0 z-50">
            <div className="container mx-auto flex h-16 items-center px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter text-blue-400">
                    <Component className="h-6 w-6" />
                    MLB Stats<span className="text-white">Ag</span>
                </Link>
                <div className="ml-auto flex items-center gap-6 text-sm font-medium text-slate-300">
                    <Link href="/games" className="hover:text-white transition-colors">Games</Link>
                    <Link href="/teams" className="hover:text-white transition-colors">Teams</Link>
                    <Link href="/players" className="hover:text-white transition-colors">Players</Link>
                </div>
            </div>
        </nav>
    )
}
