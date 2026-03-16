// Initialize Supabase client
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://sspruywktrnvyccsbadk.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNzcHJ1eXdrdHJudnljY3NiYWRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0Mzk1MjMsImV4cCI6MjA4ODAxNTUyM30.zqXBks-EIcONnzU-NxhqliOy3c6t0IGIckn5wFQ43AU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper function to handle errors
export const handleError = (error) => {
  console.error('Supabase error:', error)
  return { error: error.message }
}