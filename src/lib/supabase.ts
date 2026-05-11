import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
) as string

const hasSupabaseConfig = Boolean(supabaseUrl && supabaseKey)

const createEmptyQuery = () => {
  const query: any = Promise.resolve({ data: null, error: null, count: null })

  query.select = () => query
  query.insert = () => query
  query.update = () => query
  query.delete = () => query
  query.eq = () => query
  query.order = () => query
  query.limit = () => query
  query.single = () => query
  query.maybeSingle = () => query

  return query
}

const createFallbackClient = () => ({
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    signInWithPassword: async () => ({
      data: { user: null, session: null },
      error: new Error('Supabase is not configured for this local environment.'),
    }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: (_callback: unknown) => ({
      data: { subscription: { unsubscribe: () => undefined } },
    }),
  },
  from: () => createEmptyQuery(),
  storage: {
    from: () => ({
      upload: async () => ({ data: null, error: new Error('Supabase is not configured for this local environment.') }),
      remove: async () => ({ data: null, error: new Error('Supabase is not configured for this local environment.') }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
})

export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl, supabaseKey)
  : createFallbackClient()

export const isSupabaseConfigured = hasSupabaseConfig
