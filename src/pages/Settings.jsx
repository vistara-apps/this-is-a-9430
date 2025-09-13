import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Input from '../components/ui/Input'
import { User, CreditCard, Bell, Shield, ExternalLink } from 'lucide-react'

export default function Settings() {
  const { user } = useApp()
  const [profileData, setProfileData] = useState({
    name: 'John Creator',
    email: user?.email || 'creator@example.com',
    businessName: 'Creator Studio',
    website: 'https://creatorstudio.com'
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailPayments: true,
    emailSubscriptions: true,
    emailMarketing: false,
    pushNotifications: true
  })

  const handleProfileSave = (e) => {
    e.preventDefault()
    // In a real app, this would save to backend
    alert('Profile updated successfully!')
  }

  const handleNotificationSave = () => {
    // In a real app, this would save to backend
    alert('Notification settings updated!')
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-4xl font-semibold text-text">Settings</h1>
        <p className="text-muted mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="h-5 w-5 mr-2" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                placeholder="Enter your full name"
              />
              
              <Input
                label="Email Address"
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Business Name"
                value={profileData.businessName}
                onChange={(e) => setProfileData({ ...profileData, businessName: e.target.value })}
                placeholder="Enter your business name"
              />
              
              <Input
                label="Website"
                type="url"
                value={profileData.website}
                onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                placeholder="https://yourwebsite.com"
              />
            </div>

            <div className="pt-4">
              <Button type="submit">
                Save Profile
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Payment Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Payment Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">Stripe Account</h4>
                <p className="text-sm text-muted">Connect your Stripe account to process payments</p>
              </div>
              <Button variant="outline" className="flex items-center">
                <ExternalLink className="h-4 w-4 mr-2" />
                Configure
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">Tax Settings</h4>
                <p className="text-sm text-muted">Configure tax rates and collection</p>
              </div>
              <Button variant="outline">
                Manage
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">Payout Schedule</h4>
                <p className="text-sm text-muted">Daily automatic payouts</p>
              </div>
              <Button variant="outline">
                Edit
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { key: 'emailPayments', label: 'Payment Notifications', description: 'Get notified when you receive payments' },
              { key: 'emailSubscriptions', label: 'Subscription Updates', description: 'Updates about subscription changes' },
              { key: 'emailMarketing', label: 'Marketing Emails', description: 'Tips and product updates' },
              { key: 'pushNotifications', label: 'Push Notifications', description: 'Real-time notifications in browser' }
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-text">{setting.label}</h4>
                  <p className="text-sm text-muted">{setting.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings[setting.key]}
                    onChange={(e) => setNotificationSettings({
                      ...notificationSettings,
                      [setting.key]: e.target.checked
                    })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}

            <div className="pt-4">
              <Button onClick={handleNotificationSave}>
                Save Preferences
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">Change Password</h4>
                <p className="text-sm text-muted">Update your account password</p>
              </div>
              <Button variant="outline">
                Change
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">Two-Factor Authentication</h4>
                <p className="text-sm text-muted">Add an extra layer of security</p>
              </div>
              <Button variant="outline">
                Enable
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h4 className="font-medium text-text">API Keys</h4>
                <p className="text-sm text-muted">Manage API access keys</p>
              </div>
              <Button variant="outline">
                Manage
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}