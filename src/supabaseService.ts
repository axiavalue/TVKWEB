import { supabase, isSupabaseConfigured } from './supabaseClient';

// Types derived from types.ts and components
export interface SupabasePetition {
  id: string;
  full_name: string;
  phone_number: string;
  email?: string;
  locality: string;
  title: string;
  description: string;
  file_names?: string[];
  status?: 'Received' | 'Indexed' | 'Under Investigation' | 'Resolution Scheduled';
}

export interface SupabaseMembership {
  id: string;
  full_name: string;
  phone_number: string;
  email: string;
  district: string;
  taluk: string;
  ward_number: string;
  voter_id: string;
  qualification: string;
  reason: string;
  status?: 'Pending Verification' | 'Approved' | 'ID Issued';
}

export interface SupabaseMessage {
  id: string;
  full_name: string;
  phone_number: string;
  email?: string;
  message: string;
}

// ── LOCAL STORAGE FALLBACK HELPERS ──

function getLocalItem<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
    return [];
  }
}

function setLocalItem<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage`, e);
  }
}

// ── 1. PETITIONS OPERATIONS ──

/**
 * Inserts a new petition record into Supabase (falls back to localStorage if not configured)
 */
export async function submitPetition(petition: SupabasePetition) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('petitions')
      .insert([
        {
          id: petition.id,
          full_name: petition.full_name,
          phone_number: petition.phone_number,
          email: petition.email,
          locality: petition.locality,
          title: petition.title,
          description: petition.description,
          file_names: petition.file_names || [],
          status: petition.status || 'Received'
        }
      ]);
    
    if (error) throw error;
    return data;
  } else {
    const localPetitions = getLocalItem<any>('tvk_submitted_petitions');
    const newPetition = {
      id: petition.id,
      fullName: petition.full_name,
      phoneNumber: petition.phone_number,
      email: petition.email,
      locality: petition.locality,
      title: petition.title,
      description: petition.description,
      fileNames: petition.file_names || [],
      status: petition.status || 'Received',
      timestamp: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setLocalItem('tvk_submitted_petitions', [newPetition, ...localPetitions]);
    return [newPetition];
  }
}

/**
 * Fetches all petitions from Supabase (or localStorage fallback)
 */
export async function getPetitions() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('petitions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map((p: any) => ({
      id: p.id,
      fullName: p.full_name,
      phoneNumber: p.phone_number,
      email: p.email,
      locality: p.locality,
      title: p.title,
      description: p.description,
      fileNames: p.file_names || [],
      status: p.status,
      timestamp: p.created_at ? new Date(p.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }) : ''
    }));
  } else {
    return getLocalItem<any>('tvk_submitted_petitions');
  }
}

/**
 * Updates a petition's operational status
 */
export async function updatePetitionStatus(id: string, status: string) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('petitions')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
    return data;
  } else {
    const localPetitions = getLocalItem<any>('tvk_submitted_petitions');
    const updated = localPetitions.map((p: any) => p.id === id ? { ...p, status } : p);
    setLocalItem('tvk_submitted_petitions', updated);
    return updated;
  }
}

/**
 * Deletes a petition record
 */
export async function deletePetition(id: string) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('petitions')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return data;
  } else {
    const localPetitions = getLocalItem<any>('tvk_submitted_petitions');
    const updated = localPetitions.filter((p: any) => p.id !== id);
    setLocalItem('tvk_submitted_petitions', updated);
    return updated;
  }
}

// ── 2. MEMBERSHIPS OPERATIONS ──

/**
 * Inserts a new membership enrollment application into Supabase (or localStorage fallback)
 */
export async function enrollMembership(membership: SupabaseMembership) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('memberships')
      .insert([
        {
          id: membership.id,
          full_name: membership.full_name,
          phone_number: membership.phone_number,
          email: membership.email,
          district: membership.district,
          taluk: membership.taluk,
          ward_number: membership.ward_number,
          voter_id: membership.voter_id,
          qualification: membership.qualification,
          reason: membership.reason,
          status: membership.status || 'Pending Verification'
        }
      ]);

    if (error) throw error;
    return data;
  } else {
    const localMemberships = getLocalItem<any>('tvk_submitted_memberships');
    const newMembership = {
      id: membership.id,
      fullName: membership.full_name,
      phoneNumber: membership.phone_number,
      email: membership.email,
      district: membership.district,
      taluk: membership.taluk,
      wardNumber: membership.ward_number,
      voterId: membership.voter_id,
      qualification: membership.qualification,
      reason: membership.reason,
      status: membership.status || 'Pending Verification',
      timestamp: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };
    setLocalItem('tvk_submitted_memberships', [newMembership, ...localMemberships]);
    return [newMembership];
  }
}

/**
 * Fetches all enrolled memberships sorted by newest first
 */
export async function getMemberships() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('memberships')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map((m: any) => ({
      id: m.id,
      fullName: m.full_name,
      phoneNumber: m.phone_number,
      email: m.email,
      district: m.district,
      taluk: m.taluk,
      wardNumber: m.ward_number,
      voterId: m.voter_id,
      qualification: m.qualification,
      reason: m.reason,
      status: m.status,
      timestamp: m.created_at ? new Date(m.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) : ''
    }));
  } else {
    return getLocalItem<any>('tvk_submitted_memberships');
  }
}

/**
 * Updates a membership's verification status
 */
export async function updateMembershipStatus(id: string, status: string) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('memberships')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
    return data;
  } else {
    const localMemberships = getLocalItem<any>('tvk_submitted_memberships');
    const updated = localMemberships.map((m: any) => m.id === id ? { ...m, status } : m);
    setLocalItem('tvk_submitted_memberships', updated);
    return updated;
  }
}

/**
 * Deletes a membership enrollment application
 */
export async function deleteMembership(id: string) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('memberships')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return data;
  } else {
    const localMemberships = getLocalItem<any>('tvk_submitted_memberships');
    const updated = localMemberships.filter((m: any) => m.id !== id);
    setLocalItem('tvk_submitted_memberships', updated);
    return updated;
  }
}

// ── 3. DIRECT MESSAGES OPERATIONS ──

/**
 * Inserts a new contact enquiry message into Supabase (or localStorage fallback)
 */
export async function submitMessage(message: SupabaseMessage) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('messages')
      .insert([
        {
          id: message.id,
          full_name: message.full_name,
          phone_number: message.phone_number,
          email: message.email,
          message: message.message
        }
      ]);

    if (error) throw error;
    return data;
  } else {
    const localMessages = getLocalItem<any>('tvk_submitted_messages');
    const newMessage = {
      id: message.id,
      fullName: message.full_name,
      phoneNumber: message.phone_number,
      email: message.email,
      message: message.message,
      timestamp: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setLocalItem('tvk_submitted_messages', [newMessage, ...localMessages]);
    return [newMessage];
  }
}

/**
 * Fetches all message enquiries sorted by newest first
 */
export async function getMessages() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map((msg: any) => ({
      id: msg.id,
      fullName: msg.full_name,
      phoneNumber: msg.phone_number,
      email: msg.email,
      message: msg.message,
      timestamp: msg.created_at ? new Date(msg.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }) : ''
    }));
  } else {
    return getLocalItem<any>('tvk_submitted_messages');
  }
}

/**
 * Deletes an enquiry message record
 */
export async function deleteMessage(id: string) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return data;
  } else {
    const localMessages = getLocalItem<any>('tvk_submitted_messages');
    const updated = localMessages.filter((msg: any) => msg.id !== id);
    setLocalItem('tvk_submitted_messages', updated);
    return updated;
  }
}
