export type ProductStatus = 'pass' | 'fail' | 'gold' | 'nmr'
export type CertificationLevel = 'standard' | 'gold' | 'nmr'
export type BrandCertificationStatus = 'certified' | 'not_certified' | 'gold_certified'

export interface Brand {
  id: string
  name: string
  slug: string | null
  logo_url: string | null
  website_url: string | null
  certification_status: BrandCertificationStatus | null
}

export interface Product {
  id: string
  created_at: string
  name: string
  brand_id: string | null
  slug: string
  category: string | null
  batch_number: string | null
  test_date: string | null
  status: ProductStatus | null
  certification_level: CertificationLevel | null
  lab_name: string | null
  lab_report_url: string | null
  product_image_url: string | null
  purchase_link: string | null
  youtube_url: string | null
  is_published: boolean
  test_parameters: Record<string, unknown> | null
}

export interface ProductWithBrand extends Product {
  brand: Brand | null
}

export interface AdminUser {
  id: string
  email: string | null
  name: string | null
  role: string
}
