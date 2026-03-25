'use client'

import { useState } from 'react'
import { Icon } from '@iconify/react'
import BreadcrumbComp from '../../layout/shared/breadcrumb/BreadcrumbComp'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import CardBox from '@/app/components/shared/CardBox'
import Link from 'next/link'

interface SystemSettingItem {
  id: string
  icon: string
  title: string
  description: string
  value?: boolean
  type: 'toggle' | 'link'
  href?: string
  onChange?: (value: boolean) => void
}

const SystemSettings = () => {
  const [settings, setSettings] = useState<SystemSettingItem[]>([
    {
      id: 'maintenance',
      icon: 'solar:settings-linear',
      title: 'Maintenance Mode',
      description: 'Enable maintenance mode to restrict user access',
      value: false,
      type: 'toggle',
      onChange: (value) => {
        setSettings(prev => 
          prev.map(s => s.id === 'maintenance' ? {...s, value} : s)
        )
      }
    },
    {
      id: 'email-notifications',
      icon: 'solar:bell-linear',
      title: 'Email Notifications',
      description: 'Manage system email notification settings',
      value: true,
      type: 'toggle',
      onChange: (value) => {
        setSettings(prev => 
          prev.map(s => s.id === 'email-notifications' ? {...s, value} : s)
        )
      }
    },
    {
      id: 'api-settings',
      icon: 'solar:plug-linear',
      title: 'API Configuration',
      description: 'Configure API keys and endpoints',
      type: 'link',
      href: '/dashboard/settings/api'
    },
    {
      id: 'security',
      icon: 'solar:shield-linear',
      title: 'Security Settings',
      description: 'Manage security policies and requirements',
      type: 'link',
      href: '/dashboard/settings/security'
    },
    {
      id: 'backup',
      icon: 'solar:database-linear',
      title: 'Backup & Recovery',
      description: 'Configure automatic backups and recovery options',
      type: 'link',
      href: '/dashboard/settings/backup'
    },
    {
      id: 'logs',
      icon: 'solar:document-text-linear',
      title: 'System Logs',
      description: 'View and manage system activity logs',
      type: 'link',
      href: '/dashboard/settings/logs'
    },
  ])

  const BCrumb = [
    { to: '/dashboard', title: 'Home' },
    { title: 'System Settings' },
  ]

  const handleToggle = (id: string) => {
    const setting = settings.find(s => s.id === id)
    if (setting?.onChange) {
      setting.onChange(!setting.value)
    }
  }

  const SettingItem = ({ item }: { item: SystemSettingItem }) => {
    if (item.type === 'toggle') {
      return (
        <div className='flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors'>
          <div className='flex items-center gap-4 flex-1'>
            <Icon icon={item.icon} height={24} width={24} className='text-primary' />
            <div>
              <h3 className='font-semibold text-gray-900 dark:text-white'>{item.title}</h3>
              <p className='text-sm text-gray-600 dark:text-gray-400'>{item.description}</p>
            </div>
          </div>
          <Switch
            checked={item.value || false}
            onCheckedChange={() => handleToggle(item.id)}
          />
        </div>
      )
    }

    // Link type
    return (
      <Link href={item.href || '#'}>
        <div className='flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer group'>
          <div className='flex items-center gap-4 flex-1'>
            <Icon icon={item.icon} height={24} width={24} className='text-primary group-hover:scale-110 transition-transform' />
            <div>
              <h3 className='font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors'>{item.title}</h3>
              <p className='text-sm text-gray-600 dark:text-gray-400'>{item.description}</p>
            </div>
          </div>
          <Icon icon='solar:arrow-right-outline' height={20} width={20} className='text-gray-400 group-hover:text-primary transition-colors' />
        </div>
      </Link>
    )
  }

  return (
    <div>
      <BreadcrumbComp title="System Settings" items={BCrumb} />

      <div className='mt-6'>
        <CardBox>
          <div className='p-6'>
            <div className='mb-6'>
              <h2 className='text-xl font-bold text-gray-900 dark:text-white mb-2'>System Configuration</h2>
              <p className='text-gray-600 dark:text-gray-400'>Manage your system settings and preferences</p>
            </div>

            {/* Settings List */}
            <div className='space-y-3'>
              {settings.map((item) => (
                <SettingItem key={item.id} item={item} />
              ))}
            </div>

            {/* Footer Info */}
            <div className='mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg'>
              <p className='text-sm text-blue-900 dark:text-blue-200'>
                <strong>Tip:</strong> Some system settings may require administrator privileges. Contact your system administrator if you need help.
              </p>
            </div>
          </div>
        </CardBox>
      </div>
    </div>
  )
}

export default SystemSettings
