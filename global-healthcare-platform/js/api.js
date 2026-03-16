import { supabase } from './supabase-config.js'

// CME Tracker API
export const cmeAPI = {
  async getAll() {
    const { data, error } = await supabase
      .from('cme_records')
      .select('*')
      .order('expiry_date', { ascending: true })
    
    if (error) throw error
    return data
  },
  
  async add(cmeRecord) {
    const { data, error } = await supabase
      .from('cme_records')
      .insert([cmeRecord])
      .select()
    
    if (error) throw error
    return data[0]
  },
  
  async update(id, updates) {
    const { data, error } = await supabase
      .from('cme_records')
      .update(updates)
      .eq('id', id)
      .select()
    
    if (error) throw error
    return data[0]
  },
  
  async delete(id) {
    const { error } = await supabase
      .from('cme_records')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// License API
export const licenseAPI = {
  async getAll() {
    const { data, error } = await supabase
      .from('licenses')
      .select('*')
      .order('expiry_date')
    
    if (error) throw error
    return data
  },
  
  async add(license) {
    const { data, error } = await supabase
      .from('licenses')
      .insert([license])
      .select()
    
    if (error) throw error
    return data[0]
  }
}

// Jobs API
export const jobsAPI = {
  async getEmergencyJobs() {
    const { data, error } = await supabase
      .from('emergency_jobs')
      .select('*')
      .eq('status', 'active')
      .order('urgency', { ascending: false })
      .order('posted_at', { ascending: false })
    
    if (error) throw error
    return data
  },
  
  async applyForJob(jobId, userId) {
    const { data, error } = await supabase
      .from('job_applications')
      .insert([{ job_id: jobId, user_id: userId }])
      .select()
    
    if (error) throw error
    return data[0]
  }
}

// CV Builder API
export const cvAPI = {
  async getCurrentCV() {
    const { data, error } = await supabase
      .from('cvs')
      .select('*')
      .eq('is_primary', true)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error
    return data
  },
  
  async saveCV(cvData) {
    const { data, error } = await supabase
      .from('cvs')
      .upsert(cvData)
      .select()
    
    if (error) throw error
    return data[0]
  }
}