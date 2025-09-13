import React from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { TrendingUp, TrendingDown, BarChart3, PieChart, Calendar } from 'lucide-react'

export default function Analytics() {
  const { payments, subscriptions, products, analytics } = useApp()

  // Calculate additional metrics
  const completedPayments = payments.filter(p => p.status === 'completed')
  const thisMonthPayments = completedPayments.filter(p => {
    const paymentDate = new Date(p.createdAt)
    const today = new Date()
    return paymentDate.getMonth() === today.getMonth() && paymentDate.getFullYear() === today.getFullYear()
  })

  const lastMonthPayments = completedPayments.filter(p => {
    const paymentDate = new Date(p.createdAt)
    const lastMonth = new Date()
    lastMonth.setMonth(lastMonth.getMonth() - 1)
    return paymentDate.getMonth() === lastMonth.getMonth() && paymentDate.getFullYear() === lastMonth.getFullYear()
  })

  const thisMonthRevenue = thisMonthPayments.reduce((sum, p) => sum + p.amount, 0)
  const lastMonthRevenue = lastMonthPayments.reduce((sum, p) => sum + p.amount, 0)
  const revenueGrowth = lastMonthRevenue > 0 ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1) : 0

  // Product performance
  const productPerformance = products.map(product => {
    const productPayments = completedPayments.filter(p => p.productName === product.name)
    return {
      ...product,
      revenue: productPayments.reduce((sum, p) => sum + p.amount, 0),
      customers: productPayments.length
    }
  }).sort((a, b) => b.revenue - a.revenue)

  // Recent activity
  const recentActivity = [
    ...payments.slice(-5).map(p => ({
      type: 'payment',
      description: `Payment received from ${p.customerEmail}`,
      amount: p.amount,
      date: p.createdAt
    })),
    ...subscriptions.slice(-3).map(s => ({
      type: 'subscription',
      description: `New subscription: ${s.productName}`,
      amount: s.amount,
      date: s.startDate
    }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8)

  const metrics = [
    {
      title: 'Total Revenue',
      value: `$${analytics.totalRevenue.toLocaleString()}`,
      change: `+${revenueGrowth}%`,
      changeType: parseFloat(revenueGrowth) >= 0 ? 'positive' : 'negative',
      icon: TrendingUp,
    },
    {
      title: 'This Month',
      value: `$${thisMonthRevenue.toLocaleString()}`,
      change: `${thisMonthPayments.length} payments`,
      changeType: 'neutral',
      icon: Calendar,
    },
    {
      title: 'Active Subscriptions',
      value: analytics.activeSubscriptions.toString(),
      change: '+2 this week',
      changeType: 'positive',
      icon: BarChart3,
    },
    {
      title: 'Conversion Rate',
      value: '68.4%',
      change: '+5.2%',
      changeType: 'positive',
      icon: PieChart,
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-semibold text-text">Analytics</h1>
        <p className="text-muted mt-1">Track your business performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted font-medium">{metric.title}</p>
                  <p className="text-2xl font-semibold text-text mt-1">{metric.value}</p>
                  <p className={`text-xs mt-1 flex items-center ${
                    metric.changeType === 'positive' ? 'text-accent' : 
                    metric.changeType === 'negative' ? 'text-red-500' : 
                    'text-muted'
                  }`}>
                    {metric.changeType === 'positive' && <TrendingUp className="h-3 w-3 mr-1" />}
                    {metric.changeType === 'negative' && <TrendingDown className="h-3 w-3 mr-1" />}
                    {metric.change}
                  </p>
                </div>
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <metric.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {productPerformance.map((product, index) => (
                <div key={product.productId} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-text">{product.name}</p>
                    <p className="text-sm text-muted">{product.customers} customers</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-text">${product.revenue.toLocaleString()}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ 
                          width: `${(product.revenue / Math.max(...productPerformance.map(p => p.revenue))) * 100}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text">{activity.description}</p>
                    <p className="text-xs text-muted mt-1">
                      {new Date(activity.date).toLocaleDateString()} at {new Date(activity.date).toLocaleTimeString()}
                    </p>
                  </div>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ml-2 ${
                    activity.type === 'payment' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    ${activity.amount}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <div className="text-center text-white">
              <BarChart3 className="h-12 w-12 mx-auto mb-4" />
              <p className="text-lg font-medium">Revenue Chart</p>
              <p className="text-sm opacity-80">Chart visualization would be implemented here</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}