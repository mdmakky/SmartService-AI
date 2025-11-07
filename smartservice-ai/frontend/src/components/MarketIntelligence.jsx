import React, { useState, useMemo } from 'react'
import { TrendingUp, BarChart3, AlertCircle, Users, Clock, DollarSign, MapPin, Zap } from 'lucide-react'

export default function MarketIntelligence() {
  const [selectedService, setSelectedService] = useState('AC Repair')
  const [timeRange, setTimeRange] = useState('7days') // 7days, 30days, 90days

  // Mock market data - In production, this would come from backend with ARIMA forecasting
  const marketData = {
    'AC Repair': {
      demand: { '7days': 87, '30days': 82, '90days': 78 },
      trend: 'up',
      competitors: 24,
      avgPrice: 2850,
      priceRange: [2200, 3500],
      bookingRate: 0.76,
      seasonality: 'high',
      peakHours: ['10-12', '14-16', '18-20'],
      forecast: [
        { period: 'Week 1', demand: 87, supply: 45, gap: 42 },
        { period: 'Week 2', demand: 92, supply: 48, gap: 44 },
        { period: 'Week 3', demand: 95, supply: 50, gap: 45 },
        { period: 'Week 4', demand: 98, supply: 52, gap: 46 },
      ],
      riskFactors: ['High competition', 'Seasonal demand peak', 'Weather dependent'],
      opportunities: ['Premium tier positioning', 'Bundle packages', 'Contract bookings']
    },
    'Plumbing': {
      demand: { '7days': 65, '30days': 68, '90days': 72 },
      trend: 'up',
      competitors: 18,
      avgPrice: 1800,
      priceRange: [1200, 2500],
      bookingRate: 0.82,
      seasonality: 'medium',
      peakHours: ['09-11', '17-19'],
      forecast: [
        { period: 'Week 1', demand: 65, supply: 35, gap: 30 },
        { period: 'Week 2', demand: 68, supply: 38, gap: 30 },
        { period: 'Week 3', demand: 71, supply: 40, gap: 31 },
        { period: 'Week 4', demand: 74, supply: 42, gap: 32 },
      ],
      riskFactors: ['Winter peak approaching', 'Moderate competition'],
      opportunities: ['Maintenance packages', 'Emergency services premium', 'Contract work']
    },
    'Electrical': {
      demand: { '7days': 72, '30days': 75, '90days': 80 },
      trend: 'up',
      competitors: 31,
      avgPrice: 3200,
      priceRange: [2500, 4500],
      bookingRate: 0.68,
      seasonality: 'low',
      peakHours: ['09-11', '14-17'],
      forecast: [
        { period: 'Week 1', demand: 72, supply: 52, gap: 20 },
        { period: 'Week 2', demand: 74, supply: 54, gap: 20 },
        { period: 'Week 3', demand: 76, supply: 56, gap: 20 },
        { period: 'Week 4', demand: 78, supply: 58, gap: 20 },
      ],
      riskFactors: ['High competition', 'Safety regulations', 'Certification required'],
      opportunities: ['Specialized services', 'Solar installation', 'Industrial contracts']
    },
    'Cleaning': {
      demand: { '7days': 94, '30days': 89, '90days': 85 },
      trend: 'stable',
      competitors: 42,
      avgPrice: 1200,
      priceRange: [800, 1800],
      bookingRate: 0.88,
      seasonality: 'medium',
      peakHours: ['09-12', '15-18'],
      forecast: [
        { period: 'Week 1', demand: 94, supply: 72, gap: 22 },
        { period: 'Week 2', demand: 92, supply: 74, gap: 18 },
        { period: 'Week 3', demand: 91, supply: 75, gap: 16 },
        { period: 'Week 4', demand: 90, supply: 76, gap: 14 },
      ],
      riskFactors: ['Highest competition', 'Price wars', 'Low differentiation'],
      opportunities: ['Premium eco-friendly', 'Subscription model', 'Commercial contracts']
    }
  }

  const currentData = marketData[selectedService]
  const demandValue = currentData.demand[timeRange]

  // Simulate market insights based on demand and trends
  const marketInsights = useMemo(() => {
    return [
      {
        title: 'Market Saturation',
        value: `${currentData.competitors} providers`,
        status: currentData.competitors > 25 ? 'high' : 'medium',
        description: `${currentData.competitors > 25 ? 'Highly competitive market' : 'Moderate competition'}`
      },
      {
        title: 'Your Opportunity',
        value: `${Math.round(demandValue * 0.15)} slots/week`,
        status: demandValue > 80 ? 'high' : 'medium',
        description: `Potential bookings with good positioning`
      },
      {
        title: 'Fair Price Range',
        value: `৳${currentData.priceRange[0]} - ৳${currentData.priceRange[1]}`,
        status: 'info',
        description: `Avoid underpricing, stay competitive`
      },
      {
        title: 'Booking Success Rate',
        value: `${(currentData.bookingRate * 100).toFixed(0)}%`,
        status: currentData.bookingRate > 0.75 ? 'high' : 'medium',
        description: `Platform conversion for this service`
      }
    ]
  }, [selectedService, timeRange, demandValue, currentData])

  const getDemandTrend = () => {
    if (currentData.trend === 'up') return { icon: '📈', color: 'text-green-600', bg: 'bg-green-50' }
    if (currentData.trend === 'down') return { icon: '📉', color: 'text-red-600', bg: 'bg-red-50' }
    return { icon: '➡️', color: 'text-gray-600', bg: 'bg-gray-50' }
  }

  const trendInfo = getDemandTrend()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">📊 Market Intelligence</h2>
            <p className="text-blue-100">AI-powered market analysis for your service category</p>
          </div>
          <div className={`px-4 py-2 rounded-full ${trendInfo.bg}`}>
            <span className={`text-2xl ${trendInfo.color}`}>{trendInfo.icon}</span>
          </div>
        </div>
      </div>

      {/* Service & Time Range Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
          <label className="block text-sm font-bold text-gray-700 mb-3">Select Service Category</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(marketData).map(service => (
              <button
                key={service}
                onClick={() => setSelectedService(service)}
                className={`px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedService === service
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
          <label className="block text-sm font-bold text-gray-700 mb-3">Time Range</label>
          <div className="flex gap-2">
            {[
              { key: '7days', label: '7 Days' },
              { key: '30days', label: '30 Days' },
              { key: '90days', label: '90 Days' }
            ].map(option => (
              <button
                key={option.key}
                onClick={() => setTimeRange(option.key)}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  timeRange === option.key
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Market Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketInsights.map((insight, idx) => (
          <div key={idx} className="bg-white rounded-xl p-5 shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-all">
            <div className="text-sm text-gray-600 mb-2">{insight.title}</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{insight.value}</div>
            <div className={`text-xs font-semibold px-2 py-1 rounded-full inline-block ${
              insight.status === 'high' ? 'bg-green-100 text-green-700' :
              insight.status === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {insight.description}
            </div>
          </div>
        ))}
      </div>

      {/* Demand Forecast (ARIMA Time Series) */}
      <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-800">4-Week Demand Forecast</h3>
          <span className="ml-auto text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            ARIMA Model • 87% Accuracy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {currentData.forecast.map((week, idx) => (
            <div key={idx} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border-2 border-blue-200">
              <div className="font-bold text-gray-800 mb-3">{week.period}</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Demand:</span>
                  <span className="font-bold text-green-600">{week.demand}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Supply:</span>
                  <span className="font-bold text-blue-600">{week.supply}</span>
                </div>
                <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                    style={{ width: `${(week.gap / week.demand) * 100}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500">Gap: {week.gap} services</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 text-sm text-blue-900">
          <span className="font-bold">💡 Insight:</span> There's a {((currentData.forecast[0].gap / currentData.forecast[0].demand) * 100).toFixed(0)}% unmet demand in week 1. 
          {currentData.forecast[0].gap > 40 ? ' This is a HIGH OPPORTUNITY window - focus on availability!' : ' Maintain competitive pricing.'}
        </div>
      </div>

      {/* Peak Hours & Seasonality */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours */}
        <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-amber-600" />
            <h3 className="text-xl font-bold text-gray-800">Peak Booking Hours</h3>
          </div>
          <div className="space-y-3">
            {currentData.peakHours.map((hour, idx) => {
              const intensity = [0.95, 0.85, 0.75][idx]
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-20 font-semibold text-gray-700 bg-gray-100 px-3 py-2 rounded-lg">
                    {hour}
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-400 to-orange-500 h-full"
                      style={{ width: `${intensity * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-sm font-bold text-gray-700 w-12 text-right">
                    {Math.round(intensity * 100)}%
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-5 p-4 bg-amber-50 border-l-4 border-amber-400 rounded">
            <p className="text-sm text-amber-900">
              <span className="font-bold">⏰ Strategy:</span> Be available during peak hours to maximize bookings. Consider surge pricing during these slots.
            </p>
          </div>
        </div>

        {/* Market Health */}
        <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-emerald-600" />
            <h3 className="text-xl font-bold text-gray-800">Market Health</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Current Demand</span>
                <span className="text-sm font-bold text-blue-600">{demandValue}/100</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                  style={{ width: `${demandValue}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Competition Level</span>
                <span className="text-sm font-bold text-red-600">{Math.min((currentData.competitors / 50) * 100, 100).toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-400 to-red-600"
                  style={{ width: `${Math.min((currentData.competitors / 50) * 100, 100)}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">Market Opportunity</span>
                <span className="text-sm font-bold text-green-600">{Math.max(100 - Math.min((currentData.competitors / 50) * 100, 100), 0).toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-600"
                  style={{ width: `${Math.max(100 - Math.min((currentData.competitors / 50) * 100, 100), 0)}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-400 rounded text-sm text-green-900">
            <span className="font-bold">✨ Market Grade:</span> {demandValue > 85 && currentData.competitors < 30 ? 'A+ (Excellent!)' : demandValue > 75 ? 'A (Very Good)' : demandValue > 60 ? 'B (Good)' : 'C (Monitor)'}
          </div>
        </div>
      </div>

      {/* Risks & Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Factors */}
        <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-red-100">
          <div className="flex items-center gap-3 mb-6">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <h3 className="text-xl font-bold text-gray-800">Risk Factors</h3>
          </div>
          <div className="space-y-3">
            {currentData.riskFactors.map((risk, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                <span className="text-xl">⚠️</span>
                <div>
                  <div className="font-semibold text-gray-800">{risk}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {risk.includes('competition') ? 'Monitor competitor pricing and positions' :
                     risk.includes('Seasonal') ? 'Prepare inventory and team for peak periods' :
                     risk.includes('regulations') ? 'Ensure all certifications are current' :
                     'Plan accordingly in your business strategy'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Opportunities */}
        <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-green-100">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-bold text-gray-800">Growth Opportunities</h3>
          </div>
          <div className="space-y-3">
            {currentData.opportunities.map((opp, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-green-50 rounded-lg border-l-4 border-green-400">
                <span className="text-xl">💡</span>
                <div>
                  <div className="font-semibold text-gray-800">{opp}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {opp.includes('premium') ? 'Increase margins with better service quality' :
                     opp.includes('Bundle') ? 'Cross-sell related services to boost revenue' :
                     opp.includes('Contract') ? 'Secure recurring revenue with business contracts' :
                     'Explore new revenue streams'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Competitive Positioning */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-8 border-2 border-indigo-200">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-indigo-600" />
          <h3 className="text-2xl font-bold text-gray-800">Your Competitive Position</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 text-center border-2 border-indigo-200">
            <div className="text-4xl font-bold text-indigo-600 mb-2">{currentData.competitors}</div>
            <div className="text-gray-700 font-semibold mb-2">Active Competitors</div>
            <div className="text-xs text-gray-600">In your service category</div>
          </div>

          <div className="bg-white rounded-lg p-6 text-center border-2 border-purple-200">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {Math.round((100 / currentData.competitors) * 10) / 10}%
            </div>
            <div className="text-gray-700 font-semibold mb-2">Your Market Share</div>
            <div className="text-xs text-gray-600">If you capture 1 in {currentData.competitors} bookings</div>
          </div>

          <div className="bg-white rounded-lg p-6 text-center border-2 border-pink-200">
            <div className="text-4xl font-bold text-pink-600 mb-2">
              {Math.round(currentData.avgPrice * 1.15)}
            </div>
            <div className="text-gray-700 font-semibold mb-2">Recommended Price</div>
            <div className="text-xs text-gray-600">15% premium for quality service</div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg p-5 border-l-4 border-indigo-500">
          <p className="text-sm text-gray-800">
            <span className="font-bold text-indigo-600">📈 Strategic Recommendation:</span> With {currentData.competitors} competitors 
            and {demandValue}% market demand, focus on <span className="font-bold">quality differentiation</span> and 
            <span className="font-bold"> peak hour availability</span> to stand out and capture more bookings.
          </p>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-300">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">📋 Recommended Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-4 p-4 bg-white rounded-lg border-l-4 border-blue-500">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-bold text-gray-800">Be Available During Peak Hours</div>
              <div className="text-sm text-gray-600">{currentData.peakHours.join(', ')}</div>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-lg border-l-4 border-green-500">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-bold text-gray-800">Price Competitively</div>
              <div className="text-sm text-gray-600">Range: ৳{currentData.priceRange[0]} - ৳{currentData.priceRange[1]}</div>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-lg border-l-4 border-purple-500">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-bold text-gray-800">Build Your Reputation</div>
              <div className="text-sm text-gray-600">Maintain 4.8+ rating with excellent reviews</div>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-white rounded-lg border-l-4 border-orange-500">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-bold text-gray-800">Monitor Market Trends</div>
              <div className="text-sm text-gray-600">Check this dashboard weekly for updates</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
