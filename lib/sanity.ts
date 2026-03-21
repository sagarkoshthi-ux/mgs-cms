import { createClient } from 'next-sanity'

const projectId  = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? ''
const dataset    = process.env.NEXT_PUBLIC_SANITY_DATASET    ?? 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2024-01-01'

const isConfigured = /^[a-z0-9-]{4,}$/.test(projectId)

export const client = isConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false })
  : null

export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(query, params, { cache: 'no-store' })
  } catch (error) {
    console.warn(`Sanity fetch failed for query: ${query.substring(0, 30)}...`, error)
    return null
  }
}
