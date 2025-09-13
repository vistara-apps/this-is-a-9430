import React from 'react'
import { useApp } from '../context/AppContext'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { DollarSign, Users, Package, TrendingUp, Eye, Download } from 'lucide-react'

export default function Dashboard() {
  const { analytics, payments, products, subscriptions } = useApp()

  const recentPayments = payments.slice(0, 5)
  const recentProducts = products.slice(0, 3)

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${analytics.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      title: 'Active Subscriptions',
      value: analytics.activeSubscriptions.toString(),
      icon: Users,
      change: '+5.2%',
      changeType: 'positive',
    },
    {
      title: 'Total Products',
      value: analytics.totalProducts.toString(),
      icon: Package,
      change: '+3',
      changeType: 'neutral',
    },
    {
      title: 'Monthly Growth',
      value: `${analytics.monthlyGrowth}%`,
      icon: TrendingUp,
      change: '+2.1%',
      changeType: 'positive',
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-semibold text-text mb-2">Dashboard</h1>
        <p className="text-muted">Welcome back! Here's what's happening with your business.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted font-medium">{stat.title}</p>
                  <p className="text-2xl font-semibold text-text mt-1">{stat.value}</p>
                  <p className={`text-xs mt-1 ${
                    stat.changeType === 'positive' ? 'text-accent' : 
                    stat.changeType === 'negative' ? 'text-red-500' : 
                    'text-muted'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment) => (
                <div key={payment.paymentId} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-text">${payment.amount}</p>
                    <p className="text-sm text-muted">{payment.customerEmail}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {payment.status}
                    </span>
                    <p className="text-xs text-muted mt-1">
                      {payment.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProducts.map((product) => (
                <div key={product.productId} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-text">{product.name}</p>
                    <p className="text-sm text-muted">${product.price}</p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted">
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {product.sales * 12} views
                    </div>
                    <div className="flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      {product.sales} sales
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}