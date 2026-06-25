import React from 'react';
import { Shield, Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';

export const Biography: React.FC = () => {
  const statsBiography = [
    { value: "30+ Years", label: "Flower Trade Experience" },
    { value: "25+ Members", label: "Flower Street Team" },
    { value: "40+ Members", label: "Koyambedu Operations" }
  ];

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
                "streetAddress": "Sathiya Moorthy Nagar, Vyasarpadi",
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
            <div className="w-full lg:w-1/3 flex flex-col">
              {/* Profile Photo Container - 100% image visibility, brightened, and clean border */}
              <div className="relative aspect-[4/5] rounded-none overflow-hidden bg-white p-1 border-4 border-white shadow-md transition-all duration-500">
                <img 
                  src="/TVKWEB/read_book.jpg" 
                  alt="S.M.P Suresh TVK Reading" 
                  className="w-full h-full object-cover object-center transition-all duration-700 hover:scale-105 brightness-[1.18] saturate-[1.05] contrast-[1.02]"
                />
              </div>
            </div>

            {/* Biography Description */}
            <div className="w-full lg:w-2/3 space-y-6">
              <div className="flex flex-col gap-4 border-b border-gray-100 pb-6">
                <div>
                  <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
                    SMP FLOWER SHOP
                  </span>
                  <h1 className="text-3xl md:text-4xl font-black text-tvk-dark tracking-tight mt-3">
                    S.M.P.suresh
                  </h1>
                </div>
              </div>

              <p className="text-lg text-tvk-dark/80 leading-relaxed font-semibold">
                SMP Flower Shop has been engaged in the flower import and export business in Koyambedu for over 30 years, establishing a strong reputation through long-standing experience.
              </p>
              <div className="h-0.5 bg-tvk-red/10 w-full" />
              <p className="text-tvk-dark/70 leading-relaxed">
                The business operates with a dedicated team in the Flower Street market area to manage daily activities, where approximately 25 members are actively involved. In the broader Koyambedu market area, around 40 members are associated with the business operations to maintain quality, reliability, and customer satisfaction.
              </p>
              <p className="text-tvk-dark/70 leading-relaxed">
                Specializing in the sourcing, distribution, import, and export of various flowers, SMP Flower Shop caters to wholesalers, retailers, and customers across different regions, contributing significantly to the local flower market economy. Over the years, the business has grown into a trusted name in the flower industry.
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
    </>
  );
};
export default Biography;
