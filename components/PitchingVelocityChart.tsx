"use client"

import { useEffect, useState } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { fetchTopVelocity } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3 } from "lucide-react"

export function PitchingVelocityChart() {
    const [data, setData] = useState([])

    useEffect(() => {
        async function loadData() {
            const result = await fetchTopVelocity()
            // Transform for chart if needed, but API returns suitable format
            setData(result)
        }
        loadData()
    }, [])

    if (data.length === 0) {
        return (
            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
                <CardContent className="pt-6 text-slate-400">Loading live stats...</CardContent>
            </Card>
        )
    }

    // Get max velocity for the top displayed item
    const maxVelo = data.length > 0 ? data[0].velocity : 0
    const topPitcher = data.length > 0 ? data[0].pitcher : "Unknown"

    return (
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">Pitching Velocity (Live)</CardTitle>
                <BarChart3 className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold text-white">{maxVelo} mph</div>
                <p className="text-xs text-slate-400">{topPitcher}</p>

                <div className="h-[150px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.slice(0, 5)}>
                            <XAxis dataKey="pitcher" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={0} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Bar dataKey="velocity" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
