import { supabase } from './supabase-config.js'

// Sign Up
export async function signUp(email, password, userData) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    })
    
    if (error) throw error
    
    // Create profile record
    if (data.user) {
      await supabase.from('profiles').insert([
        {
          id: data.user.id,
          ...userData
        }
      ])
    }
    
    return { success: true, data }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Sign In
export async function signIn(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    
    if (error) throw error
    return { success: true, data }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Sign Out
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    window.location.href = '/'
  } catch (error) {
    console.error('Sign out error:', error)
  }
}

// Check Auth State
export async function checkAuth() {
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

// Auth State Listener
export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session)
  })
}