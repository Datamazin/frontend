"use client"

import { useEffect, useState } from "react"
import { fetchTopHomers } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, BarChart3, Table as TableIcon } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell, LabelList } from "recharts"
import { cn } from "@/lib/utils"

interface HRLeader {
    player: string;
    hrs: number;
}

export function BattingLeaderboard() {
    const [data, setData] = useState<HRLeader[]>([])
    const [view, setView] = useState<'table' | 'chart'>('table')

    useEffect(() => {
        async function loadData() {
            const result = await fetchTopHomers()
            setData(result)
        }
        loadData()
    }, [])

    if (data.length === 0) {
        return (
            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
                <CardContent className="pt-6 text-slate-400">Loading leaders...</CardContent>
            </Card>
        )
    }

    // Top leader
    const leader = data[0]

    return (
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium">HR Leaders</CardTitle>
                <div className="flex bg-slate-800 rounded-md p-0.5 border border-slate-700">
                    <button
                        onClick={() => setView('table')}
                        className={cn(
                            "p-1.5 rounded-sm transition-all",
                            view === 'table' ? "bg-slate-600 text-white" : "text-slate-400 hover:text-white"
                        )}
                    >
                        <TableIcon className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => setView('chart')}
                        className={cn(
                            "p-1.5 rounded-sm transition-all",
                            view === 'chart' ? "bg-slate-600 text-white" : "text-slate-400 hover:text-white"
                        )}
                    >
                        <BarChart3 className="h-4 w-4" />
                    </button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <div className="text-3xl font-bold text-white">{leader.hrs}</div>
                        <p className="text-xs text-slate-400">{leader.player}</p>
                    </div>
                    <div className="text-xs text-emerald-500 font-bold mb-1">
                        Top 5
                    </div>
                </div>

                {view === 'table' ? (
                    <div className="space-y-2">
                        {data.slice(0, 5).map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-500 w-3">{index + 1}</span>
                                    <span className="text-slate-200">{item.player}</span>
                                </div>
                                <span className="text-white font-bold">{item.hrs}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="h-[200px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.slice(0, 5)} layout="vertical" margin={{ left: 0, right: 30, top: 0, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="player"
                                    type="category"
                                    hide
                                    width={10}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-slate-900 border border-slate-700 p-2 rounded-lg shadow-xl">
                                                    <p className="text-slate-200 text-xs font-semibold">{payload[0].payload.player}</p>
                                                    <p className="text-emerald-500 text-lg font-bold">
                                                        {payload[0].value} HR
                                                    </p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Bar dataKey="hrs" radius={[0, 4, 4, 0]} barSize={24}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#334155'} />
                                    ))}
                                    <LabelList dataKey="player" position="insideLeft" style={{ fill: 'white', fontSize: '12px', fontWeight: 'bold', textShadow: '0px 1px 2px rgba(0,0,0,0.8)' }} />
                                    <LabelList dataKey="hrs" position="right" style={{ fill: '#94a3b8', fontSize: '12px', fontWeight: 'bold' }} />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
