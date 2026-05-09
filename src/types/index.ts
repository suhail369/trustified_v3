export type TestStatus = 'pass' | 'fail'

export interface Product {
  brand: string
  name: string
  category: string
  status: TestStatus
  date: string
  slug: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Step {
  num: string
  icon: React.ReactNode
  title: string
  description: string
}

export interface StatItem {
  value: string
  suffix?: string
  label: string
}

export interface TabContent {
  label: string
  headline: string
  body: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  card: {
    eyebrow: string
    title: string
    body: string
    link: { label: string; href: string }
  }
}
