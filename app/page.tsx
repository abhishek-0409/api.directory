import apisData from '@/data/apis.json'
import { getCategories } from '@/lib/filterApis'
import HomeClient from '@/components/HomeClient'
import type { Api } from '@/types/api'

export default function HomePage() {
  const apis = apisData as Api[]
  const categories = getCategories(apis)

  return <HomeClient apis={apis} categories={categories} />
}
