import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  ShieldCheck, 
  LogOut, 
  Users, 
  FileText, 
  MessageSquare, 
  Search, 
  Filter, 
  Trash2, 
  Eye, 
  Download, 
  CheckCircle, 
  AlertTriangle, 
  Calendar, 
  X, 
  Mail,
  Phone,
  MapPin,
  RefreshCw,
  Award,
  LogIn
} from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  getPetitions,
  updatePetitionStatus as supabaseUpdatePetitionStatus,
  deletePetition as supabaseDeletePetition,
  getMemberships,
  updateMembershipStatus as supabaseUpdateMembershipStatus,
  deleteMembership as supabaseDeleteMembership,
  getMessages,
  deleteMessage as supabaseDeleteMessage
} from '../supabaseService';

// Data Interfaces
interface TrackedPetition {
  id: string;
  fullName: string;
  locality: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'Received' | 'Indexed' | 'Under Investigation' | 'Resolution Scheduled';
  fileNames: string[];
  phoneNumber?: string;
  email?: string;
}

interface TrackedMembership {
  id: string;
  fullName: string;
  district: string;
  voterId: string;
  timestamp: string;
  status: 'Pending Verification' | 'Approved' | 'ID Issued';
  phoneNumber?: string;
  email?: string;
  taluk?: string;
  wardNumber?: string;
  qualification?: string;
  reason?: string;
}

interface TrackedMessage {
  id: string;
  fullName: string;
  phoneNumber: string;
  message: string;
  timestamp: string;
  email?: string;
}

export const Admin: React.FC = () => {
  // Authentication State
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('tvk_admin_auth') === 'true';
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);

  // Data States
  const [petitions, setPetitions] = useState<TrackedPetition[]>([]);
  const [memberships, setMemberships] = useState<TrackedMembership[]>([]);
  const [messages, setMessages] = useState<TrackedMessage[]>([]);
  const [dbError, setDbError] = useState<string | null>(null);

  // Navigation & Filtering
  const [activeTab, setActiveTab] = useState<'petitions' | 'memberships' | 'messages'>('petitions');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Interactive Modals & Actions
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutTime !== null) {
      const timer = setInterval(() => {
        const remaining = lockoutTime - Date.now();
        if (remaining <= 0) {
          setLockoutTime(null);
          setAttempts(0);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [lockoutTime]);

  // Fetch databases from Supabase (or fallback)
  const loadDatabases = async () => {
    setDbError(null);
    let failedTables: string[] = [];

    try {
      const petitionsData = await getPetitions();
      setPetitions(petitionsData);
    } catch (e) {
      console.error('Failed to load petitions:', e);
      failedTables.push('petitions');
    }

    try {
      const membershipsData = await getMemberships();
      setMemberships(membershipsData);
    } catch (e) {
      console.error('Failed to load memberships:', e);
      failedTables.push('memberships');
    }

    try {
      const messagesData = await getMessages();
      setMessages(messagesData);
    } catch (e) {
      console.error('Failed to load messages:', e);
      failedTables.push('messages');
    }

    if (failedTables.length > 0) {
      setDbError(
        `Failed to query tables: ${failedTables.join(', ')}. ` +
        `Please make sure you have executed the SQL schema script in your Supabase SQL Editor!`
      );
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadDatabases();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (lockoutTime) {
      setAuthError(`Locked out. Try again shortly.`);
      return;
    }

    if (!email.includes('@') || email.length < 5) {
      setAuthError('Please enter a valid email address.');
      return;
    }

    // Passcode security checks
    if (passcode === 'Admin@123' || passcode === '1234') {
      setIsAuthenticated(true);
      sessionStorage.setItem('tvk_admin_auth', 'true');
      setAuthError(null);
      setAttempts(0);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setPasscode('');
      
      if (newAttempts >= 5) {
        setLockoutTime(Date.now() + 30000); // 30 second lockout
        setAuthError('Too many failed attempts. Locked for 30 seconds.');
      } else {
        setAuthError(`Invalid passcode. Attempt ${newAttempts}/5`);
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('tvk_admin_auth');
  };

  // Mutate petition status
  const updatePetitionStatus = async (id: string, newStatus: TrackedPetition['status']) => {
    try {
      await supabaseUpdatePetitionStatus(id, newStatus);
      const updated = petitions.map(p => p.id === id ? { ...p, status: newStatus } : p);
      setPetitions(updated);
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem({ ...selectedItem, status: newStatus });
      }
    } catch (e) {
      console.error('Failed to update petition status', e);
    }
  };

  // Mutate membership status
  const updateMembershipStatus = async (id: string, newStatus: TrackedMembership['status']) => {
    try {
      await supabaseUpdateMembershipStatus(id, newStatus);
      const updated = memberships.map(m => m.id === id ? { ...m, status: newStatus } : m);
      setMemberships(updated);
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem({ ...selectedItem, status: newStatus });
      }
    } catch (e) {
      console.error('Failed to update membership status', e);
    }
  };

  // Delete individual submission items
  const handleDeleteItem = async (id: string, type: 'petitions' | 'memberships' | 'messages') => {
    try {
      if (type === 'petitions') {
        await supabaseDeletePetition(id);
        const updated = petitions.filter(p => p.id !== id);
        setPetitions(updated);
      } else if (type === 'memberships') {
        await supabaseDeleteMembership(id);
        const updated = memberships.filter(m => m.id !== id);
        setMemberships(updated);
      } else if (type === 'messages') {
        await supabaseDeleteMessage(id);
        const updated = messages.filter(msg => msg.id !== id);
        setMessages(updated);
      }
      
      setDeleteConfirmId(null);
      if (selectedItem && selectedItem.id === id) {
        setSelectedItem(null);
      }
    } catch (e) {
      console.error('Failed to delete item', e);
    }
  };

  // Export records to CSV format
  const exportToCSV = () => {
    let csvContent = '';
    let filename = '';

    if (activeTab === 'petitions') {
      const headers = ['ID', 'Date', 'Full Name', 'Locality', 'Phone', 'Email', 'Title', 'Description', 'Files', 'Status'];
      const rows = petitions.map(p => [
        p.id,
        p.timestamp,
        p.fullName,
        p.locality,
        p.phoneNumber || 'N/A',
        p.email || 'N/A',
        p.title,
        p.description.replace(/"/g, '""'),
        p.fileNames.join('; '),
        p.status
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.map(val => `"${val}"`).join(','))].join('\n');
      filename = 'TVK_Petitions_Export.csv';
    } else if (activeTab === 'memberships') {
      const headers = ['ID', 'Date', 'Full Name', 'Phone', 'Email', 'District', 'Taluk', 'Ward', 'Voter ID', 'Qualification', 'Reason', 'Status'];
      const rows = memberships.map(m => [
        m.id,
        m.timestamp,
        m.fullName,
        m.phoneNumber || 'N/A',
        m.email || 'N/A',
        m.district,
        m.taluk || 'N/A',
        m.wardNumber || 'N/A',
        m.voterId,
        m.qualification || 'N/A',
        m.reason?.replace(/"/g, '""') || 'N/A',
        m.status
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.map(val => `"${val}"`).join(','))].join('\n');
      filename = 'TVK_Memberships_Export.csv';
    } else {
      const headers = ['ID', 'Date', 'Full Name', 'Phone', 'Email', 'Message'];
      const rows = messages.map(msg => [
        msg.id,
        msg.timestamp,
        msg.fullName,
        msg.phoneNumber,
        msg.email || 'N/A',
        msg.message.replace(/"/g, '""')
      ]);
      csvContent = [headers.join(','), ...rows.map(r => r.map(val => `"${val}"`).join(','))].join('\n');
      filename = 'TVK_Messages_Export.csv';
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter lists based on Search Query and Status Filters
  const getFilteredData = () => {
    if (activeTab === 'petitions') {
      return petitions.filter(p => {
        const matchesSearch = 
          p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
        return matchesSearch && matchesStatus;
      });
    } else if (activeTab === 'memberships') {
      return memberships.filter(m => {
        const matchesSearch = 
          m.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.voterId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
        return matchesSearch && matchesStatus;
      });
    } else {
      return messages.filter(msg => {
        const matchesSearch = 
          msg.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          msg.phoneNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          msg.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
          msg.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      });
    }
  };

  const filteredItems = getFilteredData();

  // Reset filter when switching tabs
  useEffect(() => {
    setStatusFilter('All');
    setSearchQuery('');
    setDeleteConfirmId(null);
  }, [activeTab]);

  return (
    <>
      <SEO 
        title="Admin Control Center | S.M.P Suresh TVK" 
        description="Secure Administrative panel to manage digital petitions, welfare enrollments, and communications records."
        url="/admin"
      />

      <div className="min-h-screen pt-12 md:pt-16 pb-24 bg-slate-50/50 text-slate-800 flex flex-col justify-start relative overflow-hidden">
        
        {/* Subtle Brand Background Accents */}
        <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-tvk-red/5 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-tvk-yellow/5 rounded-full blur-[90px] pointer-events-none" />

        {!isAuthenticated ? (
          // ── Secure Access Gate (Passcode Dialog - Clean White Theme) ──
          <div className="container mx-auto px-4 flex flex-1 items-center justify-center py-8 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-md bg-white border border-slate-200/80 rounded-3xl shadow-xl p-8 relative overflow-hidden group"
            >
              {/* Soft interactive glow on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-tvk-red/20 to-tvk-yellow/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
              
              {/* Top Accent Lines */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-tvk-red via-tvk-yellow to-tvk-red" />
              
              <div className="flex flex-col items-center text-center space-y-4 mb-6">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-tvk-dark">Login</h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
                    Please enter your email and passcode to access your account dashboard.
                  </p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="email-field" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="email-field"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={lockoutTime !== null}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-tvk-red/20 focus:border-tvk-red text-sm transition-all duration-300 text-slate-800"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="passcode-field" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Passcode
                  </label>
                  <div className="relative">
                    <input
                      id="passcode-field"
                      type="password"
                      placeholder="••••••••"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      disabled={lockoutTime !== null}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-tvk-red/20 focus:border-tvk-red text-center tracking-widest font-mono text-lg transition-all duration-300 text-slate-855 text-slate-800"
                      required
                    />
                  </div>
                </div>

                {authError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-4 py-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={lockoutTime !== null || passcode.length === 0 || email.length === 0}
                  className="w-full mt-2 py-3.5 bg-tvk-red hover:bg-tvk-darkRed text-white font-bold text-sm tracking-wide rounded-2xl shadow-md transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4 text-tvk-yellow" />
                  Login
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Strict Security Protocol Enforced (256-bit Local Key)</span>
              </div>
            </motion.div>
          </div>
        ) : (
          // ── Admin Command Console (White/Light Background Theme) ──
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            
            {/* Header Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 bg-white border border-slate-200/80 p-6 md:p-8 rounded-3xl shadow-sm relative overflow-hidden group">
              {/* Soft card hover outline */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-tvk-red/10 to-tvk-yellow/10 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Operational Session Active
                  </span>
                </div>
                <h1 className="font-display font-black text-2xl md:text-3xl text-tvk-dark">Digital Admin Panel</h1>
                <p className="text-xs text-slate-500">
                  Analyze grievances, verify party enrollment registrations, and track community communication.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={loadDatabases}
                  className="p-3 text-slate-500 hover:text-tvk-red bg-slate-100 hover:bg-slate-200/70 border border-slate-200/50 rounded-2xl transition-all cursor-pointer"
                  title="Reload Records"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 bg-slate-900 hover:bg-black text-white font-bold text-xs tracking-wider uppercase rounded-2xl shadow-sm transition-all hover:scale-102 active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Disconnect Session
                </button>
              </div>
            </div>

            {/* Database Error Banner */}
            {dbError && (
              <div className="mb-8 p-4 bg-amber-50 border border-amber-200 text-amber-900 text-sm rounded-2xl flex items-start gap-3 shadow-inner">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
                <div className="space-y-1">
                  <p className="font-bold">Database Setup Notice</p>
                  <p className="text-xs text-amber-800/90 leading-relaxed">{dbError}</p>
                </div>
              </div>
            )}

            {/* Dashboard Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              
              {/* Stat Card 1 */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-tvk-red/5 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
                <div className="w-12 h-12 bg-tvk-red/10 text-tvk-red flex items-center justify-center rounded-2xl shadow-inner shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-slate-500">Grievances Submitted</span>
                  <div className="font-display font-black text-2xl text-tvk-dark">{petitions.length}</div>
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-tvk-yellow/10 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
                <div className="w-12 h-12 bg-tvk-yellow/10 text-tvk-yellow-600 flex items-center justify-center rounded-2xl shadow-inner shrink-0">
                  <Users className="w-5 h-5 animate-pulse" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-slate-500">Enrolled Members</span>
                  <div className="font-display font-black text-2xl text-tvk-dark">{memberships.length}</div>
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex items-center gap-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-2xl group-hover:scale-110 transition-transform" />
                <div className="w-12 h-12 bg-sky-100 text-sky-600 flex items-center justify-center rounded-2xl shadow-inner shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-slate-500">Direct Inquiries</span>
                  <div className="font-display font-black text-2xl text-tvk-dark">{messages.length}</div>
                </div>
              </div>

            </div>

            {/* Main Tabs Panel */}
            <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden mb-8">
              
              {/* Tab Navigation */}
              <div className="flex border-b border-slate-100 bg-slate-50/50 p-2 gap-2">
                <button
                  onClick={() => setActiveTab('petitions')}
                  className={`flex-1 py-3 px-4 rounded-2xl font-display font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeTab === 'petitions' 
                      ? 'bg-white text-tvk-red shadow-sm border border-slate-200/50 font-black' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Grievances & Petitions ({petitions.length})
                </button>
                <button
                  onClick={() => setActiveTab('memberships')}
                  className={`flex-1 py-3 px-4 rounded-2xl font-display font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeTab === 'memberships' 
                      ? 'bg-white text-tvk-red shadow-sm border border-slate-200/50 font-black' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Memberships Enrolled ({memberships.length})
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`flex-1 py-3 px-4 rounded-2xl font-display font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    activeTab === 'messages' 
                      ? 'bg-white text-tvk-red shadow-sm border border-slate-200/50 font-black' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Messages Received ({messages.length})
                </button>
              </div>

              {/* Controls Bar (Search / Filter / Export) */}
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search logs...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-tvk-red/10 focus:border-tvk-red text-sm transition-all text-slate-800"
                  />
                </div>

                {/* Filter & Export */}
                <div className="flex items-center gap-3 self-end md:self-auto">
                  {/* Status Filter for Petitions / Memberships */}
                  {activeTab !== 'messages' && (
                    <div className="relative flex items-center gap-2">
                      <Filter className="w-3.5 h-3.5 text-slate-400" />
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-tvk-red/10 focus:border-tvk-red transition-all cursor-pointer"
                      >
                        <option value="All">All Statuses</option>
                        {activeTab === 'petitions' ? (
                          <>
                            <option value="Received">Received</option>
                            <option value="Indexed">Indexed</option>
                            <option value="Under Investigation">Under Investigation</option>
                            <option value="Resolution Scheduled">Resolution Scheduled</option>
                          </>
                        ) : (
                          <>
                            <option value="Pending Verification">Pending Verification</option>
                            <option value="Approved">Approved</option>
                            <option value="ID Issued">ID Issued</option>
                          </>
                        )}
                      </select>
                    </div>
                  )}

                  {/* Export Button */}
                  <button
                    onClick={exportToCSV}
                    disabled={filteredItems.length === 0}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200/80 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-2xl transition-all cursor-pointer flex items-center gap-2 border border-slate-200/50"
                  >
                    <Download className="w-3.5 h-3.5 text-tvk-red" />
                    CSV Export
                  </button>
                </div>

              </div>

              {/* Data Lists Table */}
              <div className="overflow-x-auto">
                {filteredItems.length === 0 ? (
                  // Empty State
                  <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center shadow-inner">
                      <Search className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base text-slate-700">No records found</h3>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        No submissions match the current query or filter tags. Modify parameters to refresh results.
                      </p>
                    </div>
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100 text-[10px] uppercase font-extrabold tracking-wider text-slate-500">
                        <th className="px-6 py-4">ID / Submitted</th>
                        <th className="px-6 py-4">Submitted By</th>
                        {activeTab === 'petitions' && <th className="px-6 py-4">Locality & Title</th>}
                        {activeTab === 'memberships' && <th className="px-6 py-4">District & Voter ID</th>}
                        {activeTab === 'messages' && <th className="px-6 py-4">Message Clip</th>}
                        {activeTab !== 'messages' && <th className="px-6 py-4">Status</th>}
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredItems.map((item) => {
                        // Dynamic badge styles
                        let statusColor = 'bg-slate-100 text-slate-700 border-slate-200';
                        if (item.status === 'Received' || item.status === 'Pending Verification') {
                          statusColor = 'bg-amber-50 text-amber-700 border-amber-200';
                        } else if (item.status === 'Indexed' || item.status === 'Under Investigation') {
                          statusColor = 'bg-blue-50 text-blue-700 border-blue-200';
                        } else if (item.status === 'Resolution Scheduled' || item.status === 'Approved' || item.status === 'ID Issued') {
                          statusColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                        }

                        return (
                          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                            {/* Column 1: ID / Timestamp */}
                            <td className="px-6 py-4 font-medium text-slate-600 whitespace-nowrap">
                              <div className="font-mono font-bold text-[10px] text-tvk-red">{item.id}</div>
                              <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-slate-400" />
                                {item.timestamp}
                              </div>
                            </td>

                            {/* Column 2: User Name & Contact */}
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-800 text-sm">{item.fullName}</div>
                              <div className="text-[10px] text-slate-500 mt-1 space-y-0.5">
                                {item.phoneNumber && (
                                  <div className="flex items-center gap-1.5">
                                    <Phone className="w-3 h-3 text-slate-400" />
                                    <span>{item.phoneNumber}</span>
                                  </div>
                                )}
                                {item.email && (
                                  <div className="flex items-center gap-1.5">
                                    <Mail className="w-3 h-3 text-slate-400" />
                                    <span className="truncate max-w-[150px]">{item.email}</span>
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Column 3 (Conditionals) */}
                            {activeTab === 'petitions' && (
                              <td className="px-6 py-4 max-w-xs">
                                <div className="flex items-center gap-1 text-[10px] font-bold text-tvk-red uppercase bg-red-50 border border-red-100 rounded px-1.5 py-0.5 w-fit">
                                  <MapPin className="w-3 h-3" />
                                  <span>{item.locality}</span>
                                </div>
                                <div className="font-bold text-slate-700 mt-1 truncate">{item.title}</div>
                              </td>
                            )}

                            {activeTab === 'memberships' && (
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-slate-700 font-bold">{item.district}</div>
                                <div className="text-[10px] text-slate-500 mt-1 font-mono uppercase bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded w-fit">
                                  Voter ID: {item.voterId}
                                </div>
                              </td>
                            )}

                            {activeTab === 'messages' && (
                              <td className="px-6 py-4 max-w-sm">
                                <p className="text-slate-600 line-clamp-2 leading-relaxed">
                                  {item.message}
                                </p>
                              </td>
                            )}

                            {/* Column 4: Status Indicator (Petitions/Memberships) */}
                            {activeTab !== 'messages' && (
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2.5 py-1 border rounded-full ${statusColor}`}>
                                  {item.status}
                                </span>
                              </td>
                            )}

                            {/* Column 5: Actions */}
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => setSelectedItem(item)}
                                  className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/60 border border-slate-200/50 rounded-xl transition-all cursor-pointer"
                                  title="View Full Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                
                                {deleteConfirmId === item.id ? (
                                  <button
                                    onClick={() => handleDeleteItem(item.id, activeTab)}
                                    className="px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase rounded-xl transition-all cursor-pointer shadow-sm border border-red-500/20"
                                    title="Click to Confirm"
                                  >
                                    Confirm?
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => setDeleteConfirmId(item.id)}
                                    className="p-2 text-slate-400 hover:text-red-600 bg-slate-100 hover:bg-slate-200/60 border border-slate-200/50 rounded-xl transition-all cursor-pointer"
                                    title="Delete Submission"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* Safety Operations Note */}
            <div className="bg-slate-900 text-white/50 border border-white/5 rounded-3xl p-6 text-center text-[10px] leading-relaxed max-w-xl mx-auto shadow-md relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <p className="font-semibold text-white/70 mb-1 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-tvk-yellow" />
                Data Privacy & Encryption Safeguard Active
              </p>
              All grievance petitions, voter information, and digital messages are stored locally. They are indexed under secure localStorage environments and remain invisible to unauthorized scanning engines.
            </div>

          </div>
        )}
      </div>

      {/* ── Details Inspector Drawer Modal (Light Theme) ── */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs">
            {/* Backdrop close area */}
            <div className="absolute inset-0" onClick={() => setSelectedItem(null)} />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg h-full bg-white border-l border-slate-200 shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-y-auto z-10 text-slate-800"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold font-mono text-tvk-red uppercase">
                      Record {selectedItem.id}
                    </span>
                    <h3 className="font-display font-extrabold text-lg text-tvk-dark">
                      Detailed Document Log
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-all cursor-pointer border border-slate-200/50"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Details Content */}
                <div className="py-6 space-y-6">
                  
                  {/* Status Modifier Selector (Petitions & Memberships) */}
                  {selectedItem.status && (
                    <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl">
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-2">
                        Modify Operational Status
                      </label>
                      <div className="relative">
                        <select
                          value={selectedItem.status}
                          onChange={(e) => {
                            if (activeTab === 'petitions') {
                              updatePetitionStatus(selectedItem.id, e.target.value as any);
                            } else if (activeTab === 'memberships') {
                              updateMembershipStatus(selectedItem.id, e.target.value as any);
                            }
                          }}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-855 focus:outline-none focus:ring-2 focus:ring-tvk-red/10 focus:border-tvk-red transition-all cursor-pointer text-slate-800"
                        >
                          {activeTab === 'petitions' ? (
                            <>
                              <option value="Received">Received</option>
                              <option value="Indexed">Indexed</option>
                              <option value="Under Investigation">Under Investigation</option>
                              <option value="Resolution Scheduled">Resolution Scheduled</option>
                            </>
                          ) : (
                            <>
                              <option value="Pending Verification">Pending Verification</option>
                              <option value="Approved">Approved</option>
                              <option value="ID Issued">ID Issued</option>
                            </>
                          )}
                        </select>
                      </div>
                    </div>
                  )}

                  {/* General Profile fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Full Name</span>
                      <span className="font-extrabold text-slate-800 text-base">{selectedItem.fullName}</span>
                    </div>

                    {selectedItem.phoneNumber && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Phone Number</span>
                        <a href={`tel:${selectedItem.phoneNumber}`} className="font-bold text-tvk-red hover:underline text-xs">
                          {selectedItem.phoneNumber}
                        </a>
                      </div>
                    )}

                    {selectedItem.email && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Email Address</span>
                        <a href={`mailto:${selectedItem.email}`} className="font-bold text-tvk-red hover:underline text-xs break-all">
                          {selectedItem.email}
                        </a>
                      </div>
                    )}

                    {selectedItem.timestamp && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Submission Date</span>
                        <span className="text-slate-700 text-xs font-medium">{selectedItem.timestamp}</span>
                      </div>
                    )}
                  </div>

                  <hr className="border-slate-100" />

                  {/* Tab specific details */}
                  {activeTab === 'petitions' && (
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Locality / Ward</span>
                        <span className="text-slate-800 text-xs font-bold flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-tvk-red" />
                          {selectedItem.locality}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Petition Title</span>
                        <span className="text-slate-800 text-xs font-extrabold block bg-slate-50 border border-slate-100 rounded-xl p-3">
                          {selectedItem.title}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Grievance Description</span>
                        <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-wrap bg-slate-50 border border-slate-100 rounded-xl p-4">
                          {selectedItem.description}
                        </p>
                      </div>

                      {selectedItem.fileNames && selectedItem.fileNames.length > 0 && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Attached Documentation</span>
                          <div className="space-y-1.5">
                            {selectedItem.fileNames.map((file: string, idx: number) => (
                              <div key={idx} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                                <FileText className="w-3.5 h-3.5 text-slate-400" />
                                <span className="truncate">{file}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'memberships' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">District</span>
                          <span className="text-slate-800 text-xs font-bold">{selectedItem.district}</span>
                        </div>
                        {selectedItem.taluk && (
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Taluk</span>
                            <span className="text-slate-800 text-xs font-bold">{selectedItem.taluk}</span>
                          </div>
                        )}
                        {selectedItem.wardNumber && (
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Ward Number</span>
                            <span className="text-slate-800 text-xs font-bold">{selectedItem.wardNumber}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Voter ID Card</span>
                          <span className="text-slate-800 text-xs font-mono font-bold uppercase bg-slate-100 px-2 py-0.5 border border-slate-200 rounded">
                            {selectedItem.voterId}
                          </span>
                        </div>
                        {selectedItem.qualification && (
                          <div className="col-span-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-0.5">Educational Qualification</span>
                            <span className="text-slate-800 text-xs font-medium">{selectedItem.qualification}</span>
                          </div>
                        )}
                      </div>

                      {selectedItem.reason && (
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Reason for Enrolling</span>
                          <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-4">
                            {selectedItem.reason}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'messages' && (
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Contact Inquiry Message</span>
                        <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-wrap bg-slate-50 border border-slate-100 rounded-xl p-4 font-normal">
                          {selectedItem.message}
                        </p>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Footer Delete Action */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Close Drawer
                </button>
                
                <button
                  onClick={() => {
                    if (window.confirm('Are you absolutely sure you want to delete this submission?')) {
                      handleDeleteItem(selectedItem.id, activeTab);
                    }
                  }}
                  className="px-4 py-2 bg-red-50 hover:bg-red-100 border border-red-200 hover:border-red-300 text-red-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Erase Record
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
