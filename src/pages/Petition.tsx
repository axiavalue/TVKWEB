import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, LineChart, Users, Upload, FileText, CheckCircle, Trash2, HelpCircle, Inbox, Clock, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PetitionFormData } from '../types';

interface TrackedPetition {
  id: string;
  fullName: string;
  locality: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'Received' | 'Indexed' | 'Under Investigation' | 'Resolution Scheduled';
  fileNames: string[];
}

export const Petition: React.FC = () => {
  const [form, setForm] = useState<PetitionFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    area: '',
    title: '',
    description: '',
    mediaFiles: []
  });

  const [isSubmitSuccess, setIsSubmitSuccess] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  
  // Local tracked petitions history database
  const [history, setHistory] = useState<TrackedPetition[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('tvk_submitted_petitions');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to restore petition history", e);
      }
    }
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processUploadedFiles = (files: FileList) => {
    const maxFiles = 3;
    const maxSizeMB = 5;
    const currentFiles = [...form.mediaFiles];

    if (currentFiles.length + files.length > maxFiles) {
      setErrorMessage(`You can attach a maximum of ${maxFiles} files.`);
      return;
    }

    const acceptedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > maxSizeMB * 1024 * 1024) {
        setErrorMessage(`"${file.name}" exceeds the ${maxSizeMB} MB limit.`);
        return;
      }
      currentFiles.push(file);
    }

    setForm(prev => ({ ...prev, mediaFiles: currentFiles }));
    setErrorMessage(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files) {
      processUploadedFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processUploadedFiles(e.target.files);
    }
  };

  const removeFile = (index: number) => {
    const currentFiles = [...form.mediaFiles];
    currentFiles.splice(index, 1);
    setForm(prev => ({ ...prev, mediaFiles: currentFiles }));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.fullName || !form.phoneNumber || !form.area || !form.title || !form.description) {
      setErrorMessage("Please fill all required fields marked with *.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    // Simulate reliable EmailJS submit or backend dispatch
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const petitionId = `PET-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const fileNames = form.mediaFiles.map(f => f.name);

      const newPetition: TrackedPetition = {
        id: petitionId,
        fullName: form.fullName,
        locality: form.area,
        title: form.title,
        description: form.description,
        timestamp: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Received',
        fileNames
      };

      const revisedHistory = [newPetition, ...history];
      setHistory(revisedHistory);
      localStorage.setItem('tvk_submitted_petitions', JSON.stringify(revisedHistory));

      setIsSubmitSuccess(true);
      setForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        area: '',
        title: '',
        description: '',
        mediaFiles: []
      });
    } catch (err: any) {
      setErrorMessage("There was an error submitting your petition. Please try again later.");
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
        title="Submit a Petition | Action Center" 
        description="Voice your concerns and submit petitions directly to TVK member S.M.P Suresh for community infrastructure improvements and grievance resolution."
        url="/petition"
      />

      <section className="pt-28 md:pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left information sidebar */}
            <div className="w-full lg:w-1/3 space-y-10">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
                  ACTION CENTER
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-tvk-dark leading-tight">
                  Submit a <span className="text-tvk-red">Petition</span>
                </h1>
                <p className="text-base text-tvk-dark/70 leading-relaxed">
                  Your concerns are our priority. Use this platform to voice your demands, report local issues, or propose initiatives for our community's development.
                </p>
              </div>

              {/* Core Benefits */}
              <div className="space-y-6">
                <div className="flex gap-4 p-5 bg-tvk-red/5 rounded-2xl border border-tvk-red/10">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <ShieldCheck className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1">Secure & Confidential</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Your personal information is protected and handled with utmost care.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-tvk-red/5 rounded-2xl border border-tvk-red/10">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <LineChart className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1">Trackable Progress</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Every petition is indexed and tracked for resolution by our team.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-tvk-red/5 rounded-2xl border border-tvk-red/10">
                  <div className="w-10 h-10 bg-tvk-red/10 rounded-lg flex items-center justify-center shrink-0 mt-1">
                    <Users className="w-5 h-5 text-tvk-red" />
                  </div>
                  <div>
                    <h3 className="font-bold text-tvk-dark mb-1">Collective Impact</h3>
                    <p className="text-sm text-tvk-dark/60 leading-relaxed">Shared concerns help us prioritize issues that affect the most people in Velachery.</p>
                  </div>
                </div>
              </div>

              {/* Common Topics Box */}
              <div className="p-8 bg-tvk-yellow/10 rounded-2xl border-2 border-dashed border-tvk-yellow/30 space-y-4">
                <h3 className="font-bold text-tvk-dark">Common Petition Topics:</h3>
                <ul className="text-sm text-tvk-dark/75 space-y-2.5 list-disc pl-4 font-medium">
                  <li>Local Road Repair & Maintenance</li>
                  <li>Water Supply & Sanitation Issues</li>
                  <li>Youth Sports Infrastructure Demands</li>
                  <li>Women's Safety & Lighting Concerns</li>
                  <li>Digital Literacy Center Proposals</li>
                </ul>
              </div>
            </div>

            {/* Right form block */}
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
                      <h2 className="text-3xl font-extrabold text-tvk-dark">Petition Submitted Successfully!</h2>
                      <p className="text-base text-tvk-dark/70 leading-relaxed max-w-lg mx-auto">
                        Thank you for raising your voice. We have received your petition and will review it shortly. You'll receive a confirmation email soon.
                      </p>
                    </div>
                    <div>
                      <button 
                        onClick={clearSubmissionState}
                        className="px-8 py-3.5 bg-tvk-red hover:bg-tvk-darkRed text-white font-bold rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
                      >
                        Submit another petition
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="petition-form"
                    onSubmit={submitForm}
                    className="p-6 md:p-10 bg-white glass-card border border-tvk-red/10 space-y-6"
                  >
                    <h3 className="text-xl font-bold text-tvk-dark border-b border-gray-100 pb-4">Petition Registration Form</h3>
                    
                    {errorMessage && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold flex items-center gap-2 border border-red-100">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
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
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all"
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
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Email Address (Optional)</label>
                        <input 
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Area / Locality <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="area"
                          required
                          value={form.area}
                          onChange={handleInputChange}
                          placeholder="Which area are you from?"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">Petition Title <span className="text-tvk-red">*</span></label>
                      <input 
                        type="text"
                        name="title"
                        required
                        value={form.title}
                        onChange={handleInputChange}
                        placeholder="Brief title for your petition"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">Petition Description <span className="text-tvk-red">*</span></label>
                      <textarea 
                        name="description"
                        required
                        rows={5}
                        value={form.description}
                        onChange={handleInputChange}
                        placeholder="Describe your concern or demand in detail..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none transition-all resize-none font-normal"
                      />
                    </div>

                    {/* Drag and drop supporting media */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark flex justify-between">
                        <span>Supporting Media <span className="text-xs font-normal opacity-50 text-tvk-dark leading-relaxed">(optional · up to 3 files, 5MB limit)</span></span>
                      </label>
                      
                      <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
                          isDragOver 
                            ? 'border-tvk-red bg-tvk-red/5' 
                            : 'border-gray-200 hover:border-tvk-red/30 hover:bg-tvk-red/5'
                        }`}
                      >
                        <input 
                          type="file"
                          ref={fileInputRef}
                          multiple
                          onChange={handleFileSelect}
                          className="hidden"
                          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                        />
                        <Upload className="w-8 h-8 text-tvk-red/50 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                        <h5 className="font-bold text-sm text-tvk-dark">Click or drag & drop files here</h5>
                        <p className="text-xs text-tvk-dark/50 mt-1">Images, videos, PDFs & documents accepted</p>
                      </div>

                      {/* Display Selected Files List */}
                      {form.mediaFiles.length > 0 && (
                        <div className="pt-2 space-y-2">
                          {form.mediaFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-100 rounded-xl text-xs">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-tvk-red" />
                                <span className="font-bold text-tvk-dark truncate max-w-xs">{file.name}</span>
                                <span className="opacity-40 text-[10px]">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                              </div>
                              <button 
                                type="button"
                                onClick={() => removeFile(index)}
                                className="p-1 hover:bg-gray-100 rounded-md text-red-500 hover:text-red-700 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <p className="text-xs text-tvk-dark/50 italic text-center sm:text-left leading-relaxed">
                        By submitting, you agree to being contacted by our constituency office regarding this petition.
                      </p>
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-10 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white font-extrabold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 cursor-pointer text-center"
                      >
                        {isSubmitting ? "Submitting..." : "Submit Petition"}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Persistent Tracking Panel (Unique addition to deliver the Promised "Trackable Progress") */}
          <div className="mt-20 border-t border-gray-100 pt-16">
            <div className="text-center md:text-left space-y-4 mb-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-tvk-dark flex items-center justify-center md:justify-start gap-2">
                <Inbox className="w-6 h-6 text-tvk-red animate-pulse" />
                Track Your Submissions
              </h2>
              <p className="text-sm text-tvk-dark/60 leading-relaxed max-w-2xl">
                Every grievance filed with S.M.P Suresh's constituency cell is immediately allocated a Tracking Index. Below is your local browser session cache of active requests.
              </p>
            </div>

            {history.length > 0 ? (
              <div className="bg-white border border-tvk-red/5 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm text-tvk-dark">
                    <thead className="bg-tvk-red/5 font-bold border-b border-tvk-red/10 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="p-4">Petition ID</th>
                        <th className="p-4">Submitted On</th>
                        <th className="p-4">Locality</th>
                        <th className="p-4">Title</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Attached Documents</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-xs">
                      {history.map((pet) => (
                        <tr key={pet.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="p-4 font-mono font-bold text-tvk-red">{pet.id}</td>
                          <td className="p-4 text-tvk-dark/50 font-semibold">{pet.timestamp}</td>
                          <td className="p-4 text-tvk-dark">{pet.locality}</td>
                          <td className="p-4 text-tvk-dark font-semibold">{pet.title}</td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-tvk-yellow/10 text-tvk-yellow border border-tvk-yellow/20 font-bold uppercase text-[9px] tracking-wider rounded-full">
                              <Clock className="w-3 h-3" />
                              {pet.status}
                            </span>
                          </td>
                          <td className="p-4 text-tvk-dark/50">
                            {pet.fileNames.length > 0 ? (
                              <span className="font-mono text-[10px] bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md inline-block">
                                {pet.fileNames.length} Files Attached
                              </span>
                            ) : (
                              <span className="opacity-40">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-md mx-auto">
                <Inbox className="w-12 h-12 text-tvk-red/30 mx-auto mb-3" />
                <h4 className="font-bold text-tvk-dark mb-1">No file history found in this explorer</h4>
                <p className="text-xs text-tvk-dark/50 px-6">Submit a petition above, and the database tracking engine will render its live index status here.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
export default Petition;
