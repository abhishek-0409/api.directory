import type { Api, FilterOptions } from '@/types/api'

export function filterApis(apis: Api[], options: FilterOptions): Api[] {
  const { search, category, noAuthOnly } = options
  const query = search.toLowerCase().trim()

  return apis.filter((api) => {
    if (
      query &&
      !api.name.toLowerCase().includes(query) &&
      !api.description.toLowerCase().includes(query)
    ) {
      return false
    }
    if (category !== 'All' && api.category !== category) {
      return false
    }
    if (noAuthOnly && api.auth !== 'None') {
      return false
    }
    return true
  })
}

export function getCategories(apis: Api[]): string[] {
  return ['All', ...Array.from(new Set(apis.map((a) => a.category))).sort()]
}
