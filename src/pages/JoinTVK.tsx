import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, UserCheck, Sparkles, MapPin, Award, CheckCircle, Trophy, Globe, Activity, Landmark } from 'lucide-react';
import { SEO } from '../components/SEO';
import { MembershipFormData } from '../types';

interface TrackedMembership {
  id: string;
  fullName: string;
  district: string;
  voterId: string;
  timestamp: string;
  status: 'Pending Verification' | 'Approved' | 'ID Issued';
}

export const JoinTVK: React.FC = () => {
  const [form, setForm] = useState<MembershipFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    district: '',
    taluk: '',
    wardNumber: '',
    voterId: '',
    qualification: '',
    reason: ''
  });

  const [isSubmitSuccess, setIsSubmitSuccess] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Local tracked enrollments
  const [history, setHistory] = useState<TrackedMembership[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('tvk_submitted_memberships');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to restore membership history", e);
      }
    }
  }, []);

  const districtsOfTamilNadu = [
    "Chennai", "Chengalpattu", "Kanchipuram", "Tiruvallur", "Madurai", 
    "Coimbatore", "Tiruchirappalli", "Salem", "Tirunelveli", "Vellore", 
    "Thanjavur", "Erode", "Dindigul", "Theni", "Kanyakumari"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName || !form.phoneNumber || !form.email || !form.district || !form.taluk || !form.wardNumber || !form.voterId || !form.qualification || !form.reason) {
      setErrorMessage("Please fill all required fields marked with *.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // Simulate real membership processing with loading state
      await new Promise(resolve => setTimeout(resolve, 1500));

      const memberId = `TVK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      
      const newMembership: TrackedMembership = {
        id: memberId,
        fullName: form.fullName,
        district: form.district,
        voterId: form.voterId,
        timestamp: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }),
        status: 'Pending Verification'
      };

      const revisedHistory = [newMembership, ...history];
      setHistory(revisedHistory);
      localStorage.setItem('tvk_submitted_memberships', JSON.stringify(revisedHistory));

      setIsSubmitSuccess(true);
      setForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        district: '',
        taluk: '',
        wardNumber: '',
        voterId: '',
        qualification: '',
        reason: ''
      });
    } catch (err) {
      setErrorMessage("There was an error submitting your application. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearSubmissionState = () => {
    setIsSubmitSuccess(false);
  };

  return (
    <>
      <SEO 
        title="Join TVK Membership | S.M.P Suresh" 
        description="Become a member of Thamizhaga Vettri Kazhagam (TVK). Join the movement for a better Tamil Nadu by registering your details here."
        url="/join-tvk"
      />

      <section className="pt-40 md:pt-48 pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left information list */}
            <div className="w-full lg:w-1/3 space-y-10">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
                  REGISTRATION
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-tvk-dark leading-tight">
                  Join the <span className="text-tvk-red">Movement</span>
                </h1>
                <p className="text-base text-tvk-dark/70 leading-relaxed">
                  Thamizhaga Vettri Kazhagam is not just a party; it's a collective voice for change. Join us in our journey to build a prosperous and equitable future for Tamil Nadu.
                </p>
              </div>

              {/* Benefits details block */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <Trophy className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1 font-display">Collective Strength</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Your participation strengthens our mission to serve the people.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <UserCheck className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1 font-display">People First</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed font-sans">Our policies and actions are always centered around social welfare.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <Landmark className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1 font-display">Dynamic Leadership</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Be part of a vision that embraces modern solutions for age-old issues.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <Globe className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1 font-display">Statewide Impact</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Work with us at the grassroots level to bring real change to every corner.</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-tvk-red/5 rounded-2xl border border-tvk-red/10 space-y-4">
                <h3 className="font-bold text-tvk-dark mb-2">Membership Benefits:</h3>
                <ul className="text-sm text-tvk-dark/75 space-y-2.5 list-disc pl-4 font-medium">
                  <li>Direct participation in local initiatives</li>
                  <li>Access to party meetings and conventions</li>
                  <li>Regular updates on party activities and policies</li>
                  <li>Opportunity to contribute to policy discussions</li>
                  <li>Connect with like-minded individuals across the state</li>
                </ul>
              </div>
            </div>

            {/* Right Form Container */}
            <div className="w-full lg:w-2/3">
              <AnimatePresence mode="wait">
                {isSubmitSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-8 md:p-12 bg-white glass-card border border-tvk-red/10 text-center space-y-6"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-3xl font-extrabold text-tvk-dark">Welcome to the Movement!</h2>
                      <p className="text-base text-tvk-dark/70 leading-relaxed max-w-lg mx-auto">
                        Your application has been submitted successfully. We are excited to have you onboard. Our team will contact you soon with the next steps.
                      </p>
                    </div>
                    <div>
                      <button 
                        onClick={clearSubmissionState}
                        className="px-8 py-3.5 bg-tvk-red hover:bg-tvk-darkRed text-white font-bold rounded-xl shadow-md transition-all transform hover:-translate-y-0.5"
                      >
                        Submit another application
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="join-form"
                    onSubmit={submitForm}
                    className="p-6 md:p-10 bg-white glass-card border border-tvk-red/10 space-y-6"
                  >
                    <h3 className="text-xl font-bold text-tvk-dark border-b border-gray-100 pb-4">Membership Application Form</h3>
                    
                    {errorMessage && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold border border-red-100">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Full Name <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="fullName"
                          required
                          value={form.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Phone Number <span className="text-tvk-red">*</span></label>
                        <input 
                          type="tel"
                          name="phoneNumber"
                          required
                          value={form.phoneNumber}
                          onChange={handleInputChange}
                          placeholder="Enter your contact number"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">Email Address <span className="text-tvk-red">*</span></label>
                      <input 
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Select District <span className="text-tvk-red">*</span></label>
                        <select 
                          name="district"
                          required
                          value={form.district}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none text-tvk-dark font-medium"
                        >
                          <option value="">Select District</option>
                          {districtsOfTamilNadu.map((dist, i) => (
                            <option key={i} value={dist}>{dist}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Your Taluk <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="taluk"
                          required
                          value={form.taluk}
                          onChange={handleInputChange}
                          placeholder="Your Taluk"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Ward Number <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="wardNumber"
                          required
                          value={form.wardNumber}
                          onChange={handleInputChange}
                          placeholder="Enter Ward Number"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Voter ID Number <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="voterId"
                          required
                          value={form.voterId}
                          onChange={handleInputChange}
                          placeholder="Enter Voter ID"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Educational Qualification <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="qualification"
                          required
                          value={form.qualification}
                          onChange={handleInputChange}
                          placeholder="Your highest qualification"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">Why do you want to join TVK? <span className="text-tvk-red">*</span></label>
                      <textarea 
                        name="reason"
                        required
                        rows={4}
                        value={form.reason}
                        onChange={handleInputChange}
                        placeholder="Write your brief personal motivation or vision..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none resize-none font-normal"
                      />
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <p className="text-xs text-tvk-dark/50 italic text-center sm:text-left leading-relaxed">
                        By enrolling, you attest that all credentials aligned represent truthful declarations.
                      </p>
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-10 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white font-extrabold rounded-xl shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {isSubmitting ? "Enrolling..." : "Enroll Membership"}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Persistent Membership Tracking */}
          <div className="mt-20 border-t border-gray-100 pt-16">
            <div className="text-center md:text-left space-y-4 mb-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-tvk-dark flex items-center justify-center md:justify-start gap-2">
                <Sparkles className="w-6 h-6 text-tvk-red animate-pulse" />
                Active Enrollment Ledger
              </h2>
              <p className="text-sm text-tvk-dark/60 max-w-2xl leading-relaxed">
                Track your registration and digital identity progress. Applications are indexed and dispatched for verifying eligibility markers based on Voter IDs.
              </p>
            </div>

            {history.length > 0 ? (
              <div className="bg-white border border-tvk-red/5 rounded-2xl overflow-hidden shadow-sm max-w-3xl">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm text-tvk-dark">
                    <thead className="bg-tvk-red/5 font-bold border-b border-tvk-red/10 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="p-4">Membership Code</th>
                        <th className="p-4">Applicant</th>
                        <th className="p-4">District</th>
                        <th className="p-4">Voter ID Hash</th>
                        <th className="p-4">Enrolled On</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs font-semibold">
                      {history.map((member) => (
                        <tr key={member.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="p-4 font-mono font-bold text-tvk-red">{member.id}</td>
                          <td className="p-4 text-tvk-dark font-extrabold">{member.fullName}</td>
                          <td className="p-4 text-tvk-dark/70 font-bold">{member.district}</td>
                          <td className="p-4 font-mono text-tvk-dark/50">{member.voterId.substring(0, 4)}XXXX</td>
                          <td className="p-4 text-tvk-dark/50">{member.timestamp}</td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100/10 text-green-500 border border-green-500/20 font-bold uppercase text-[9px] tracking-wider rounded-full">
                              <ShieldCheck className="w-3 h-3" />
                              {member.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-md mx-auto">
                <UserCheck className="w-12 h-12 text-tvk-red/30 mx-auto mb-3" />
                <h4 className="font-bold text-tvk-dark mb-1 font-display">No Active Memberships Found</h4>
                <p className="text-xs text-tvk-dark/50 px-6">Submit the movement enrollment form above, and the ledger database will map your tracked registration state here.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
export default JoinTVK;
