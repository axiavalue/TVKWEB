import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, CheckCircle, Send, MessageSquare, ArrowRight, HelpCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ContactFormData } from '../types';

interface TrackedMessage {
  id: string;
  fullName: string;
  phoneNumber: string;
  message: string;
  timestamp: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    message: ''
  });

  const [isSubmitSuccess, setIsSubmitSuccess] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Local communications ledger
  const [history, setHistory] = useState<TrackedMessage[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('tvk_submitted_messages');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to restore message history", e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName || !form.phoneNumber || !form.message) {
      setErrorMessage("Please fill all required fields marked with *.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // Simulate real SMS/Email message dispatch with loader
      await new Promise(resolve => setTimeout(resolve, 1200));

      const ticketId = `MSG-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newMessage: TrackedMessage = {
        id: ticketId,
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
        message: form.message,
        timestamp: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      const revisedHistory = [newMessage, ...history];
      setHistory(revisedHistory);
      localStorage.setItem('tvk_submitted_messages', JSON.stringify(revisedHistory));

      setIsSubmitSuccess(true);
      setForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        message: ''
      });
    } catch (err) {
      setErrorMessage("Failed to send your message. Please try again or call us directly.");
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
        title="Contact S.M.P Suresh TVK | Constituency Office" 
        description="Get in touch with S.M.P Suresh's constituency cell in Vyasarpadi, Chennai. Find helpline numbers, address details, and submit direct enquiries."
        url="/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "S.M.P Suresh TVK - Political Office",
          "description": "Constituency office of S.M.P Suresh TVK in Vyasarpadi, Chennai.",
          "url": "https://www.prasannatvk.com/contact",
          "telephone": "+91-8939631563, +91-86810576282",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Sathiya Moorthy Nagar, Vyasarpadi",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600039"
          }
        }}
      />

      <section className="pt-28 md:pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left Box Info cards */}
            <div className="w-full lg:w-1/3 space-y-8">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
                  GET IN TOUCH
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-tvk-dark leading-tight">
                  Contact <span className="text-tvk-red">Office</span>
                </h1>
                <p className="text-base text-tvk-dark/70 leading-relaxed font-sans">
                  Have questions, grievances or want to volunteer? Reach out to <strong className="font-bold text-tvk-dark">S.M.P.suresh</strong>'s headquarters office through any of the channels below.
                </p>
              </div>

              {/* Direct Card blocks */}
              <div className="space-y-6">
                {/* Main Office Card */}
                <a 
                  href="https://maps.app.goo.gl/vT4vh4KcB7Cc8U3h6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-tvk-red/20 transition-all group"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-tvk-red/10 rounded-xl flex items-center justify-center shrink-0 text-tvk-red group-hover:bg-tvk-red group-hover:text-white transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-tvk-dark mb-1 font-display">Main Office</h3>
                      <p className="text-sm text-tvk-dark/70 leading-relaxed font-sans mb-3">
                        Sathiya Moorthy Nagar, Vyasarpadi, Chennai, Tamil Nadu 600039
                      </p>
                      <span className="text-xs font-bold text-tvk-red inline-flex items-center gap-1 group-hover:underline">
                        Open in Google Maps
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* Helpline Call Card */}
                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-tvk-red/20 transition-all group space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-tvk-red/10 rounded-xl flex items-center justify-center shrink-0 text-tvk-red">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-tvk-dark mb-1 font-display">Helpline Numbers</h3>
                      <p className="text-xs text-tvk-dark/50 font-semibold uppercase">Click to call constituency cell</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2.5 pl-14">
                    <a 
                      href="tel:+918939631563"
                      className="text-lg font-black text-tvk-red hover:underline font-mono flex items-center gap-1.5 w-fit"
                    >
                      +91 89396 31563
                    </a>
                    <a 
                      href="tel:+9186810576282"
                      className="text-lg font-black text-tvk-red hover:underline font-mono flex items-center gap-1.5 w-fit"
                    >
                      +91 86810 576282
                    </a>
                  </div>
                </div>

                {/* Office Timings Card */}
                <div className="p-6 bg-tvk-red/5 rounded-2xl border border-tvk-red/10">
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-tvk-red/10 rounded-xl flex items-center justify-center shrink-0 text-tvk-red">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-tvk-dark mb-1 select-none font-display">Office Hours</h3>
                      <p className="text-sm text-tvk-dark/85 font-mono">
                        Monday - Saturday: 09:00 - 18:00
                      </p>
                      <p className="text-xs text-tvk-dark/50 font-semibold mt-1">Closed on Sundays and State Holidays</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form block */}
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
                      <h2 className="text-3xl font-extrabold text-tvk-dark">Message Sent!</h2>
                      <p className="text-base text-tvk-dark/70 leading-relaxed max-w-lg mx-auto">
                        We've received your message and will get back to you shortly. Feel free to reach out directly to our phone helpline if you need immediate urgency.
                      </p>
                    </div>
                    <div>
                      <button 
                        onClick={clearSubmissionState}
                        className="px-8 py-3.5 bg-tvk-red hover:bg-tvk-darkRed text-white font-bold rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="contact-form"
                    onSubmit={submitForm}
                    className="p-6 md:p-10 bg-white glass-card border border-tvk-red/10 space-y-6"
                  >
                    <h3 className="text-xl font-bold text-tvk-dark border-b border-gray-100 pb-4 font-display">Send a Quick Message</h3>
                    
                    {errorMessage && (
                      <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold border border-red-100">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-tvk-dark">Your Name <span className="text-tvk-red">*</span></label>
                        <input 
                          type="text"
                          name="fullName"
                          required
                          value={form.fullName}
                          onChange={handleInputChange}
                          placeholder="Your Name"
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
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">Email Address (Optional)</label>
                      <input 
                        type="email"
                        name="email"
                        value={form.email || ''}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-tvk-dark">How can we help you? / Message <span className="text-tvk-red">*</span></label>
                      <textarea 
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleInputChange}
                        placeholder="Type your message here..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-tvk-red/50 focus:ring-4 focus:ring-tvk-red/5 outline-none resize-none font-normal"
                      />
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex justify-end">
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-10 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white font-extrabold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Persistent messages tracking desk */}
          <div className="mt-20 border-t border-gray-100 pt-16">
            <div className="text-center md:text-left space-y-4 mb-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-tvk-dark flex items-center justify-center md:justify-start gap-2">
                <MessageSquare className="w-6 h-6 text-tvk-red animate-pulse" />
                Live Enquiries Log
              </h2>
              <p className="text-sm text-tvk-dark/60 leading-relaxed max-w-2xl">
                A summary of direct support tickets dispatched. Response teams usually process and contact applicants within two working business days.
              </p>
            </div>

            {history.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
                {history.map((msg) => (
                  <div key={msg.id} className="p-6 bg-white border border-tvk-red/5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                    <span className="absolute top-4 right-4 font-mono text-[9px] font-bold bg-tvk-red/10 text-tvk-red border border-tvk-red/20 px-2 py-0.5 rounded-full">
                      {msg.id}
                    </span>
                    <h4 className="font-extrabold text-tvk-dark text-sm mb-1">{msg.fullName}</h4>
                    <span className="text-[10px] font-mono text-tvk-dark/40 block mb-4">{msg.timestamp}</span>
                    <p className="text-xs text-tvk-dark/70 leading-relaxed bg-gray-50/50 border border-gray-100/50 p-4 rounded-xl italic">
                      "{msg.message}"
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-md mx-auto">
                <MessageSquare className="w-12 h-12 text-tvk-red/30 mx-auto mb-3" />
                <h4 className="font-bold text-tvk-dark mb-1 font-display">No Dispatch Logs Found</h4>
                <p className="text-xs text-tvk-dark/50 px-6 font-sans">Submit a message above, and the communication tracking channel will index its dispatch ticket here.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
export default Contact;
