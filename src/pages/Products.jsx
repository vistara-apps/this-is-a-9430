import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { Plus, Package, Edit, Trash2, ExternalLink } from 'lucide-react'

export default function Products() {
  const { products, addProduct } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    type: 'digital'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    addProduct({
      ...formData,
      price: parseFloat(formData.price)
    })
    setFormData({ name: '', description: '', price: '', type: 'digital' })
    setIsModalOpen(false)
  }

  const generatePaymentLink = (product) => {
    return `https://creatorflow.com/pay/${product.productId}`
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-semibold text-text">Products</h1>
          <p className="text-muted mt-1">Manage your digital products and services</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <Card key={product.productId} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <Package className="h-5 w-5 text-primary mr-2" />
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  product.type === 'digital' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                }`}>
                  {product.type}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted text-sm mb-4">{product.description}</p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold text-text">${product.price}</span>
                  <span className="text-sm text-muted">{product.sales} sales</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Button 
                    variant="outline" 
                    size="small" 
                    className="flex items-center justify-center flex-1"
                    onClick={() => navigator.clipboard.writeText(generatePaymentLink(product))}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Copy Link
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="small" className="p-2">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="small" className="p-2 text-red-600 hover:text-red-700">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <div className="text-xs text-muted">
                  Created {product.createdAt.toLocaleDateString()}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Product"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Product Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter product name"
            required
          />

          <div>
            <label className="block text-sm font-medium text-text mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter product description"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              rows={3}
              required
            />
          </div>

          <Input
            label="Price"
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            placeholder="0.00"
            required
          />

          <div>
            <label className="block text-sm font-medium text-text mb-1">
              Product Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="digital">Digital Product</option>
              <option value="service">Service</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Add Product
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