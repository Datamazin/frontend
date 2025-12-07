import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BarChart3, TrendingUp, Trophy } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl mb-6">
            MLB Analytics <br />
            <span className="text-blue-200">Reimagined.</span>
          </h1>
          <p className="text-lg text-blue-100 mb-8 max-w-lg">
            Deep dive into player performance, team trends, and advanced metrics.
            Powered by direct API integration and granule-level data.
          </p>
          <div className="flex gap-4">
            <Link
              href="/games"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors"
            >
              View Live Games
            </Link>
            <Link
              href="/players"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/20 backdrop-blur-sm transition-colors"
            >
              Find Players <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium">Top Batting Avg</CardTitle>
            <Trophy className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">.324</div>
            <p className="text-xs text-slate-400">Luis Arraez (MIA)</p>
            <div className="mt-4 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 w-[85%]"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium">Daily HR Leader</CardTitle>
            <TrendingUp className="h-5 w-5 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">48</div>
            <p className="text-xs text-slate-400">Shohei Ohtani (LAD)</p>
            <div className="mt-4 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[92%]"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium">Pitching Velocity</CardTitle>
            <BarChart3 className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">103.2 mph</div>
            <p className="text-xs text-slate-400">Jhoan Duran (MIN)</p>
            <div className="mt-4 h-1 w-full bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[95%]"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
