import type { ServiceDetailContent } from '../../types/content'
import { webDevelopmentDetail } from './webDevelopment'

export const serviceDetails: Record<string, ServiceDetailContent> = {
  [webDevelopmentDetail.slug]: webDevelopmentDetail,
}

export function getServiceDetail(slug: string) {
  return serviceDetails[slug]
}
