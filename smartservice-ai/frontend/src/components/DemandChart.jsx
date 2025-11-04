import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts'

export default function DemandChart({ data }) {
  if (!data || !data.forecast) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="text-4xl mb-2">📊</div>
        <p>No forecast data available</p>
      </div>
    )
  }

  const chartData = data.forecast.map((value, i) => ({
    day: data.dates?.[i] 
      ? new Date(data.dates[i]).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      : `Day ${i + 1}`,
    demand: value,
    date: data.dates?.[i] || `Day ${i + 1}`
  }))

  const maxValue = Math.max(...data.forecast)
  const minValue = Math.min(...data.forecast)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-xl shadow-2xl border-2 border-cyan-300">
          <p className="font-bold text-gray-800 mb-1">{payload[0].payload.day}</p>
          <p className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent font-black text-lg">
            Demand: {payload[0].value} requests
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="w-full">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={chartData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284C7" stopOpacity={0.8}/>
                <stop offset="50%" stopColor="#06B6D4" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="day" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
            />
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
              label={{ value: 'Requests', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="demand" 
              stroke="#0284C7" 
              strokeWidth={3}
              fill="url(#demandGradient)"
              dot={{ fill: '#0284C7', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7, fill: '#06B6D4', stroke: '#0284C7', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Legend */}
      <div className="mt-4 flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-gray-600">Predicted Demand</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Range: {minValue} - {maxValue} requests/day</span>
        </div>
      </div>
    </div>
  )
}

