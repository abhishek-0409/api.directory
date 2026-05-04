export interface Api {
  id: string
  name: string
  description: string
  category: string
  auth: 'None' | 'API Key' | 'OAuth'
  hasFreeTier: boolean
  url: string
  cors: boolean
}

export type AuthType = Api['auth']

export interface FilterOptions {
  search: string
  category: string
  noAuthOnly: boolean
}
