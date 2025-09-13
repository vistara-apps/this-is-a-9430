import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { Plus, RefreshCw, Calendar, Users, DollarSign } from 'lucide-react'

export default function Subscriptions() {
  const { subscriptions, addSubscription, products } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    customerEmail: '',
    productName: '',
    amount: '',
    billingInterval: 'monthly'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextBillingDate = new Date()
    nextBillingDate.setMonth(nextBillingDate.getMonth() + (formData.billingInterval === 'monthly' ? 1 : 12))
    
    addSubscription({
      ...formData,
      amount: parseFloat(formData.amount),
      status: 'active',
      nextBillingDate
    })
    setFormData({ customerEmail: '', productName: '', amount: '', billingInterval: 'monthly' })
    setIsModalOpen(false)
  }

  const activeSubscriptions = subscriptions.filter(s => s.status === 'active')
  const monthlyRevenue = activeSubscriptions
    .filter(s => s.billingInterval === 'monthly')
    .reduce((sum, s) => sum + s.amount, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-semibold text-text">Subscriptions</h1>
          <p className="text-muted mt-1">Manage recurring billing and subscriptions</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Subscription
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Active Subscriptions</p>
                <p className="text-2xl font-semibold text-text">{activeSubscriptions.length}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Monthly Revenue</p>
                <p className="text-2xl font-semibold text-text">${monthlyRevenue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Avg. Subscription</p>
                <p className="text-2xl font-semibold text-text">
                  ${activeSubscriptions.length > 0 ? (monthlyRevenue / activeSubscriptions.length).toFixed(2) : '0.00'}
                </p>
              </div>
              <RefreshCw className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscriptions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {subscriptions.map((subscription, index) => (
          <Card key={subscription.subscriptionId} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="flex items-center">
                  <RefreshCw className="h-5 w-5 text-primary mr-2" />
                  {subscription.productName}
                </CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  subscription.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {subscription.status}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted">Customer</span>
                  <span className="font-medium text-text">{subscription.customerEmail}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-muted">Amount</span>
                  <span className="text-xl font-semibold text-text">${subscription.amount}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted">Billing</span>
                  <span className="text-text capitalize">{subscription.billingInterval}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted">Next Billing</span>
                  <div className="flex items-center text-text">
                    <Calendar className="h-4 w-4 mr-1" />
                    {subscription.nextBillingDate.toLocaleDateString()}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <div className="flex gap-2">
                    <Button variant="outline" size="small" className="flex-1">
                      View Details
                    </Button>
                    <Button variant="outline" size="small" className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Subscription"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Customer Email"
            type="email"
            value={formData.customerEmail}
            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
            placeholder="customer@example.com"
            required
          />

          <div>
            <label className="block text-sm font-medium text-text mb-1">
              Product/Service
            </label>
            <select
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              required
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product.productId} value={product.name}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Amount"
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="0.00"
            required
          />

          <div>
            <label className="block text-sm font-medium text-text mb-1">
              Billing Interval
            </label>
            <select
              value={formData.billingInterval}
              onChange={(e) => setFormData({ ...formData, billingInterval: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Create Subscription
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}