import { uniqueId } from 'lodash'

export interface ChildItem {
  id?: number | string
  name?: string
  icon?: any
  children?: ChildItem[]
  item?: any
  url?: any
  color?: string
  disabled?: boolean
  subtitle?: string
  badge?: boolean
  badgeType?: string
  isPro?: boolean
}

export interface MenuItem {
  heading?: string
  name?: string
  icon?: any
  id?: number
  to?: string
  items?: MenuItem[]
  children?: ChildItem[]
  url?: any
  disabled?: boolean
  subtitle?: string
  badgeType?: string
  badge?: boolean
  isPro?: boolean
}

const SidebarContent: MenuItem[] = [
  {
    heading: 'Dashboard',
    children: [
      {
        name: "Overview",
        icon: "solar:widget-add-line-duotone",
        id: uniqueId(),
        url: "/dashboard",
        isPro: false
      },
    ],
  },
  {
    heading: 'Email Management',
    children: [
      {
        id: uniqueId(),
        name: 'Active Emails',
        icon: 'solar:letter-linear',
        url: '/apps/emails/active',
        isPro: false,
      },
      {
        id: uniqueId(),
        name: 'Email History',
        icon: 'solar:history-linear',
        url: '/apps/emails/history',
        isPro: false,
      },
      {
        id: uniqueId(),
        name: 'Blocked Domains',
        icon: 'solar:shield-warning-outline',
        url: '/apps/emails/blocked',
        isPro: false,
      },
    ],
  },
  {
    heading: 'Users',
    children: [
      {
        id: uniqueId(),
        name: 'User List',
        icon: 'solar:users-group-rounded-outline',
        url: '/apps/users',
        isPro: false,
      },
      {
        id: uniqueId(),
        name: 'User Activity',
        icon: 'solar:chart-square-line-duotone',
        url: '/apps/users/activity',
        isPro: false,
      },
    ],
  },
  {
    heading: 'Settings',
    children: [
      {
        name: 'Branding Settings',
        icon: 'solar:palette-outline',
        id: uniqueId(),
        url: '/dashboard/settings/branding',
        isPro: false,
      },
      {
        name: 'System Settings',
        icon: 'solar:settings-linear',
        id: uniqueId(),
        url: '/dashboard/settings/system',
        isPro: true,
      },
      {
        name: 'Email Configuration',
        icon: 'solar:settings-minimalistic-linear',
        id: uniqueId(),
        url: '/dashboard/settings/email',
        isPro: false,
      },
      {
        id: uniqueId(),
        name: 'Admin Profile',
        icon: 'solar:user-circle-linear',
        url: '/dashboard/user-profile',
        isPro: false,
      },
    ],
  },
  {
    heading: 'Utilities',
    children: [
      {
        name: 'Typography',
        icon: 'solar:text-circle-outline',
        id: uniqueId(),
        url: '/dashboard/utilities/typography',
      },
      {
        name: 'Table',
        icon: 'solar:server-linear',
        id: uniqueId(),
        url: '/dashboard/utilities/table',
      },
      {
        name: 'Form',
        icon: 'solar:document-add-linear',
        id: uniqueId(),
        url: '/dashboard/utilities/form',
      },
      {
        name: "Shadow",
        icon: "solar:airbuds-case-charge-outline",
        id: uniqueId(),
        url: "/dashboard/utilities/shadow",
      },
    ],
  },
]

export default SidebarContent
