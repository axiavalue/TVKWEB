import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Shield, Briefcase, Award, X, ChevronLeft, ChevronRight, Calendar, Landmark, MapPin, Search } from 'lucide-react';
import { SEO } from '../components/SEO';
import { GalleryPhoto } from '../types';

export const Biography: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Events' | 'Community' | 'Welfare' | 'Infrastructure'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const statsBiography = [
    { value: "15+ Years", label: "Business Experience" },
    { value: "5000+", label: "Premium Vehicles Sold" },
    { value: "500+", label: "New Party Members" }
  ];

  const galleryItems: GalleryPhoto[] = [
    { id: "1", category: "Events", title: "Public Event — 1", imageUrl: "" },
    { id: "2", category: "Community", title: "Community Outreach — 2", imageUrl: "" },
    { id: "3", category: "Welfare", title: "Welfare Drive — 3", imageUrl: "" },
    { id: "4", category: "Events", title: "Public Event — 4", imageUrl: "" },
    { id: "5", category: "Infrastructure", title: "Infrastructure Work — 5", imageUrl: "" },
    { id: "6", category: "Community", title: "Community Meet — 6", imageUrl: "" },
    { id: "7", category: "Welfare", title: "Health Camp — 7", imageUrl: "" },
    { id: "8", category: "Events", title: "Party Event — 8", imageUrl: "" },
    { id: "9", category: "Community", title: "Community Programme — 9", imageUrl: "" },
    { id: "10", category: "Welfare", title: "Aid Distribution — 10", imageUrl: "" },
    { id: "11", category: "Infrastructure", title: "Development Work — 11", imageUrl: "" },
    { id: "12", category: "Events", title: "Public Gathering — 12", imageUrl: "" },
    { id: "13", category: "Community", title: "Outreach Day — 13", imageUrl: "" },
    { id: "14", category: "Welfare", title: "Medical Camp — 14", imageUrl: "" },
    { id: "15", category: "Infrastructure", title: "Road Project — 15", imageUrl: "" },
    { id: "16", category: "Events", title: "Inauguration — 16", imageUrl: "" },
    { id: "17", category: "Community", title: "Women Empowerment — 17", imageUrl: "" },
    { id: "18", category: "Welfare", title: "Scheme Distribution — 18", imageUrl: "" },
    { id: "19", category: "Events", title: "Campaign Event — 19", imageUrl: "" },
    { id: "20", category: "Community", title: "Youth Meet — 20", imageUrl: "" },
    { id: "21", category: "Infrastructure", title: "Civic Infrastructure — 21", imageUrl: "" },
  ];

  // Filtering based on tab selection (note that Welfare matches original tag mapping)
  const filteredGallery = activeTab === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => {
        if (activeTab === 'Welfare') return item.category === 'Welfare';
        return item.category === activeTab;
      });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevPhoto = useCallback(() => {
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return (prev - 1 + filteredGallery.length) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return (prev + 1) % filteredGallery.length;
    });
  }, [filteredGallery.length]);

  return (
    <>
      <SEO 
        title="Biography of S.M.P Suresh TVK" 
        description="Learn about S.M.P Suresh — Indian politician, Tamilaga Vettri Kazhagam (TVK) member, and founder of Autobourn Cars. Discover his personal details, family background, and values."
        url="/biography"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "https://www.prasannatvk.com/#smpsureshtvk",
              "name": "S.M.P Suresh TVK",
              "givenName": "Suresh",
              "familyName": "S.M.P",
              "alternateName": ["TVK Suresh", "S.M.P Suresh", "Suresh Autobourn"],
              "description": "S.M.P Suresh TVK is an Indian politician, TVK member, and founder of Autobourn Cars.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "No 27, 100 Feet Rd, Taramani Link Road, Velachery",
                "addressLocality": "Chennai",
                "addressRegion": "Tamil Nadu"
              }
            }
          ]
        }}
      />

      {/* Hero Header */}
      <section className="pt-28 md:pt-32 pb-16 bg-gradient-to-t from-tvk-red/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Visual Profile Container */}
            <div className="w-full lg:w-1/3">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-gradient-to-br from-tvk-dark to-tvk-red/90 p-1">
                <div className="w-full h-full flex flex-col justify-between p-8 relative z-10 text-white">
                  <div className="space-y-2">
                    <span className="px-3 py-1 bg-white/10 text-tvk-yellow border border-white/25 rounded-full text-xs font-semibold tracking-wider uppercase inline-block font-mono">
                      CIVIC PROFILE
                    </span>
                    <h1 className="text-3xl font-extrabold tracking-tight">S.M.P Suresh</h1>
                    <p className="text-sm text-white/80">Velachery Constituency Member</p>
                  </div>

                  <div className="space-y-3 bg-black/30 p-5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <div className="flex justify-between text-xs border-b border-white/10 pb-2">
                      <span className="opacity-70">Father's Name:</span>
                      <span className="font-bold">Mr. L. Sekar</span>
                    </div>
                    <div className="flex justify-between text-xs border-b border-white/10 pb-2">
                      <span className="opacity-70">Age:</span>
                      <span className="font-bold">35 Years</span>
                    </div>
                    <div className="flex justify-between text-xs pb-1">
                      <span className="opacity-70">Based In:</span>
                      <span className="font-bold">Velachery, Chennai</span>
                    </div>
                  </div>
                </div>
                {/* Embedded dynamic geometric design overlay */}
                <div className="absolute inset-0 bg-gradient-to-bl from-tvk-red/20 via-transparent to-black/60 z-0" />
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-tvk-yellow/10 rounded-full blur-3xl" />
              </div>
            </div>

            {/* Biography Description */}
            <div className="w-full lg:w-2/3 space-y-6">
              <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
                A LEADER FOR ALL
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-tvk-dark tracking-tight leading-tight">
                About S.M.P Suresh TVK
              </h2>
              <p className="text-lg text-tvk-dark/80 leading-relaxed font-semibold">
                Mr. S.M.P Suresh is a dynamic 35-year-old entrepreneur and committed TVK activist from Velachery, Chennai, dedicated to public service and community excellence.
              </p>
              <div className="h-0.5 bg-tvk-red/10 w-full" />
              <p className="text-tvk-dark/70 leading-relaxed">
                As the founder of <span className="font-bold text-tvk-red">AUTO BOURN</span>, an established premium automobile dealership in Velachery, Mr. S.M.P Suresh has spent over 15 years building a reputation for absolute trust, transparency, and service excellence. Under his active leadership, Autobourn has served over 5000 satisfied families, delivering stellar operations.
              </p>
              <p className="text-tvk-dark/70 leading-relaxed">
                His professional achievements have powered a transition to intensive social engagement and reform. Embracing the progressive values of TVK (Thamizhaga Vettri Kazhagam), S.M.P Suresh has successfully run rapid outreach drives—personally facilitating over 500 new TVK member enrollments and organizing more than 50 critical grassroots welfare camps.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {statsBiography.map((stat, i) => (
                  <div key={i} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm text-center">
                    <h5 className="text-2xl font-extrabold text-tvk-red">{stat.value}</h5>
                    <p className="text-xs text-tvk-dark/50 font-bold uppercase tracking-wider mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Vision Panel */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Vision for Tamil Nadu</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Our Pillars of Public Empowerment</h2>
            <p className="text-sm md:text-base text-tvk-dark/60">A consistent record of grassroots development, welfare distribution, and public engagement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-white glass-card">
              <div className="w-12 h-12 bg-tvk-red/10 rounded-xl flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-tvk-red" />
              </div>
              <h4 className="text-xl font-bold mb-3">Economic Action & Grassroots Jobs</h4>
              <p className="text-sm text-tvk-dark/70 leading-relaxed">
                Creating active youth employment opportunities by supporting micro and small enterprises. Establishing skill acquisition centers and digital learning pipelines is essential to build a self-reliant and progressive society.
              </p>
            </div>

            <div className="p-8 bg-white glass-card">
              <div className="w-12 h-12 bg-tvk-red/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-tvk-red" />
              </div>
              <h4 className="text-xl font-bold mb-3">Civic Welfare & Accountability</h4>
              <p className="text-sm text-tvk-dark/70 leading-relaxed">
                Action-driven resolution of daily public bottlenecks is our top priority. From constructing local drinking water hubs, to reinforcing smart lighting, and securing expedited relief, leadership means direct execution.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center max-w-2xl mx-auto bg-tvk-red/5 p-6 rounded-2xl border border-tvk-red/10">
            <p className="text-lg italic font-semibold text-tvk-red">
              "Our strength lies in our field-level participation and our ability to mobilize for the common good. We lead through action and accountability."
            </p>
          </div>
        </div>
      </section>

      {/* Life in Pictures Gallery Section */}
      <section id="life-in-pictures" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Our Work in Fields</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Life in Pictures</h2>
            <p className="text-sm md:text-base text-tvk-dark/60">
              From grassroots campaigns to part events — an intimate visual record of Mr. S.M.P Suresh's public life and leadership.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2.5 justify-center mb-10 border-b border-gray-100 pb-6">
            {(['All', 'Events', 'Community', 'Welfare', 'Infrastructure'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-tvk-red text-white shadow-md' 
                    : 'bg-gray-100 text-tvk-dark hover:bg-tvk-red/15'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredGallery.map((item, index) => (
              <div 
                key={item.id} 
                onClick={() => openLightbox(index)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer break-inside-avoid border border-tvk-red/5 hover:border-tvk-red/20 transition-all shadow-md bg-gradient-to-br from-tvk-dark to-tvk-red/90 aspect-video flex flex-col justify-between p-6 text-white"
              >
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 bg-white/10 text-tvk-yellow border border-white/20 text-[9px] font-bold uppercase tracking-wider rounded-full">
                    {item.category}
                  </span>
                  <Search className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold tracking-tight text-lg mb-1 group-hover:text-tvk-yellow transition-colors">{item.title}</h4>
                  <p className="text-[10px] font-mono opacity-60">TOUCH TO EXPAND</p>
                </div>
              </div>
            ))}
          </div>

          {filteredGallery.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-2xl">
              <p className="text-tvk-dark/50 font-medium">No photos in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4"
          >
            {/* Header */}
            <div className="w-full flex justify-between items-center py-4 px-6 text-white text-sm">
              <div>
                <span className="font-bold text-tvk-yellow uppercase tracking-widest text-xs">{filteredGallery[lightboxIndex].category}</span>
                <span className="opacity-45 mx-2">|</span>
                <span>{filteredGallery[lightboxIndex].title}</span>
              </div>
              <button 
                onClick={closeLightbox}
                className="p-3 bg-white/5 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Content Screen */}
            <div className="flex-grow w-full max-w-5xl flex items-center justify-between gap-4">
              <button 
                onClick={prevPhoto}
                className="p-4 bg-white/5 hover:bg-white/15 rounded-full text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="flex-grow flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl aspect-video max-h-[70vh] max-w-3xl relative overflow-hidden">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-tvk-red/20 rounded-full flex items-center justify-center border border-tvk-red/30">
                    <Award className="w-8 h-8 text-tvk-yellow" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">{filteredGallery[lightboxIndex].title}</h3>
                  <p className="text-xs text-white/60 font-mono tracking-widest">IMAGE ARCHIVE · CHENNAI DISTRICT</p>
                </div>
                {/* Visual geometry effect in modal */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-tvk-yellow/5 rounded-full blur-[40px] pointer-events-none" />
              </div>

              <button 
                onClick={nextPhoto}
                className="p-4 bg-white/5 hover:bg-white/15 rounded-full text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer shrink-0"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Footer indicators */}
            <div className="py-4 text-xs font-mono text-white/40">
              MOMENT {lightboxIndex + 1} OF {filteredGallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Biography;
