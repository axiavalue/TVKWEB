import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HeartHandshake, Briefcase, BookOpen, Landmark, Award, Activity, Wifi, ArrowRight, Users, Gift, Utensils, Flower, ShieldAlert, X } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Link } from '../components/Router';

interface ServiceDetailItem {
  id: string;
  title: string;
  desc: string;
  fullDesc: string;
  iconName: string;
  tag?: string;
  category: string;
}

export const Services: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<ServiceDetailItem | null>(null);

  const campaignList: ServiceDetailItem[] = [
    {
      id: "cmp-1",
      title: "Vijay Makkal (Fan Club) Member",
      tag: "SINCE 1995",
      iconName: "users",
      category: "Key Campaign",
      desc: "S.M.P.suresh has been an active member of the Vijay Makkal Fan Club since 1995, marking a dedicated association that spans more than three decades.",
      fullDesc: "S.M.P.suresh has been an active member of the Vijay Makkal Fan Club since 1995, marking a dedicated association that spans more than three decades. Throughout these years, he has consistently supported initiatives, participated in various fan club activities and programs, and contributed to community service and welfare activities conducted through the club. His long-term involvement has helped strengthen the fan club’s presence among the public and actively support events celebrating the achievements of Vijay. Over the years, Mr. Suresh has coordinated local charity events, youth rallies, and grassroots support for the movement, reinforcing the core principles of social responsibility and civic duty."
    },
    {
      id: "cmp-2",
      title: "Medical Camp — Vyasarpadi Fire Relief",
      tag: "MAY 2025",
      iconName: "healthcare",
      category: "Community Relief",
      desc: "During the fire accident that occurred in Vyasarpadi, immediate assistance was provided to the affected people in the evening hours.",
      fullDesc: "During the fire accident that occurred in Vyasarpadi, immediate assistance was provided to the affected people in the evening hours. The medical camp team responded quickly to the emergency situation, administering on-site first aid services and basic medical treatment. In May 2025, a devastating fire broke out in Vyasarpadi, leaving families displaced and in need of medical attention. S.M.P.suresh quickly mobilized a volunteer medical team to provide immediate evening relief. The team administered first aid, checked vitals, provided over-the-counter medication, and coordinated with larger municipal hospitals to ensure that those affected received the care they needed in a timely and structured manner."
    },
    {
      id: "cmp-3",
      title: "Fire Accident Relief Operations",
      tag: "JUNE 2025",
      iconName: "welfare",
      category: "Community Relief",
      desc: "Following the fire accident in June 2025, immediate support was provided. Essential relief measures were organized to assist those impacted.",
      fullDesc: "Following the fire accident in June 2025, immediate support was provided. Essential relief measures were organized to assist those impacted, distributing necessities like food, drinking water, clothing, and shelter. Immediately following the fire tragedy of June 2025, S.M.P.suresh and his team spearheaded on-the-ground relief operations. They set up emergency shelter tents, distributed hundreds of bottles of clean drinking water, prepared fresh nutritious food packages, and provided essential clothing items to the affected families. The team also assisted in the long-term process of cleaning up debris and securing permanent government housing support for the victims."
    },
    {
      id: "cmp-4",
      title: "Diwali Sweets & Gifts Distribution",
      tag: "ANNUAL",
      iconName: "gift",
      category: "Key Campaign",
      desc: "As part of Diwali celebrations, sweets and gifts are distributed free of cost every year to spread festive joy and happiness.",
      fullDesc: "As part of Diwali celebrations, sweets and gifts are distributed free of cost every year to spread festive joy and happiness. Families from different backgrounds benefit from the distribution program. Every year during the festival of lights, S.M.P.suresh organizes a grand sweets and gifts distribution camp. Designed to spread joy to the underserved families of the constituency, the program provides traditional sweets, snacks, and new clothing items. Hundreds of families gather annually, fostering a sense of community, harmony, and shared celebration."
    },
    {
      id: "cmp-5",
      title: "Temple Food Distribution Program",
      tag: "AUG / SEPT",
      iconName: "utensils",
      category: "Key Campaign",
      desc: "A food distribution program was organized at the temple during August or September for four to five days, serving hygienic meals.",
      fullDesc: "A food distribution program was organized at the temple during August or September for four to five days. Nutritious and hygienic meals were served each day, benefiting approximately 1,000 devotees. During the auspicious months of August and September, S.M.P.suresh funds and coordinates a multi-day temple food distribution campaign (Annadhanam). Over 1,000 devotees and local community members are served hot, nutritious, and hygienic vegetarian meals every single day. A dedicated team of volunteers ensures that the operations are orderly, clean, and welcoming to all attendees."
    },
    {
      id: "cmp-6",
      title: "SMP Flower Shop — Import & Export",
      tag: "30+ YEARS",
      iconName: "flower",
      category: "Enterprise Initiative",
      desc: "SMP Flower Shop has been engaged in the flower import and export business in Koyambedu for over 30 years, establishing a strong reputation.",
      fullDesc: "SMP Flower Shop has been engaged in the flower import and export business in Koyambedu for over 30 years, establishing a strong reputation in the trade. Operations at Flower Street are managed by a dedicated team of approximately 25 active members. For over three decades, S.M.P.suresh has run the Koyambedu flower trade business, employing and mentoring local youths. The operations serve as a major hub for flower distribution, connecting local growers with global export markets. Through this enterprise, he has consistently supported the livelihoods of over 40 market workers and florists, advocating for better workspace conditions and fair pricing structures in the wholesale market."
    }
  ];

  const serviceList: ServiceDetailItem[] = [
    {
      id: "srv-1",
      title: "Public Welfare Support",
      iconName: "welfare",
      category: "Welfare Scheme",
      desc: "Direct assistance for family welfare schemes, pension processing, and emergency aid for those in need in Chennai.",
      fullDesc: "We help local residents navigate state-sponsored welfare schemes, expedite delayed senior pension applications, and provide immediate financial support during emergencies (such as medical crises or natural events). Our ward office operates a daily walk-in desk to resolve immediate local grievances."
    },
    {
      id: "srv-2",
      title: "Youth Empowerment",
      iconName: "youth",
      category: "Ward Initiative",
      desc: "Skill development centers, career counseling, and job placement assistance for the younger generation.",
      fullDesc: "Creating local employment opportunities is one of our core pillars. We host periodic career fairs, offer resume-building seminars, and facilitate access to digital skill-development courses (such as basic coding, data entry, and graphic design) for local youth."
    },
    {
      id: "srv-3",
      title: "Education Development",
      iconName: "education",
      category: "Welfare Scheme",
      desc: "Supporting government schools with digital infrastructure upgrades, modern library sections, and scholarship endowments.",
      fullDesc: "We actively collaborate with government school headmasters to install smart boards, upgrade computer labs, and donate textbooks and study materials. Additionally, we run a scholarship program to fund college education for high-performing, underprivileged students."
    },
    {
      id: "srv-4",
      title: "Infrastructure Improvement",
      iconName: "infrastructure",
      category: "Ward Initiative",
      desc: "Advocating for better municipal roads, secure clean drinking water layouts, and efficient drainage systems.",
      fullDesc: "Our team conducts surveys of damaged roads, broken street lamps, and blocked sewage systems. We file petitions directly with the municipal corporation and track resolution times. Our goal is to ensure clean drinking water pipelines and flood-resistant drainage layouts in every block."
    },
    {
      id: "srv-5",
      title: "Women Empowerment",
      iconName: "women",
      category: "Welfare Scheme",
      desc: "Financial literacy programs, direct self-help group support, and vocational training channels, fostering self-reliance for women.",
      fullDesc: "We support women-led Self-Help Groups (SHGs) by assisting with bank loan facilitation and organizing vocational training (such as tailoring, handicraft making, and catering). We also run financial literacy workshops to teach savings, banking, and digital transactions."
    },
    {
      id: "srv-6",
      title: "Healthcare Initiatives",
      iconName: "healthcare",
      category: "Welfare Scheme",
      desc: "Regular free medical camps, visual eye-check setups, and facilitating seamless government insurance access.",
      fullDesc: "We host regular free health screenings, eye clinics with free glass distribution, and diabetic checkup camps in the ward. We also set up registration booths to help families enroll in the Chief Minister's Comprehensive Health Insurance Scheme."
    },
    {
      id: "srv-7",
      title: "Anti-Drugs Campaign",
      iconName: "antidrugs",
      category: "Ward Initiative",
      desc: "Engaging youth in sports, raising awareness against drug abuse, coordinating with law enforcement, and setting up support networks for rehabilitation.",
      fullDesc: "The Anti-Drugs Campaign is our top priority for youth protection. We organize anti-drug awareness rallies, set up anonymous counseling centers for affected youth, and coordinate closely with local law enforcement to monitor drug activity around schools and colleges. To channel youth energy positively, we host sports tournaments and support local athletic clubs."
    },
    {
      id: "srv-8",
      title: "Digital Connectivity",
      iconName: "digital",
      category: "Ward Initiative",
      desc: "Bringing high-speed internet hubs and digital literacy programs to rural and under-reached areas to bridge the technological divide.",
      fullDesc: "We work to bridge the digital divide by setting up free high-speed Wi-Fi zones in community centers and public parks. We also offer introductory computer classes for children and senior citizens, ensuring everyone is equipped to access online banking, e-governance services, and digital learning platforms."
    }
  ];

  const getIcon = (name: string) => {
    switch(name) {
      case 'welfare': return <HeartHandshake className="w-6 h-6" />;
      case 'youth': return <Briefcase className="w-6 h-6" />;
      case 'education': return <BookOpen className="w-6 h-6" />;
      case 'infrastructure': return <Landmark className="w-6 h-6" />;
      case 'women': return <Award className="w-6 h-6" />;
      case 'healthcare': return <Activity className="w-6 h-6" />;
      case 'antidrugs': return <ShieldAlert className="w-6 h-6" />;
      case 'digital': return <Wifi className="w-6 h-6" />;
      case 'users': return <Users className="w-6 h-6" />;
      case 'gift': return <Gift className="w-6 h-6" />;
      case 'utensils': return <Utensils className="w-6 h-6" />;
      case 'flower': return <Flower className="w-6 h-6" />;
      default: return <HeartHandshake className="w-6 h-6" />;
    }
  };

  return (
    <>
      <SEO 
        title="Services & Initiatives" 
        description="Explore the public welfare services, infrastructure campaigns, healthcare drives, and youth/women empowerment initiatives led by S.M.P Suresh in Chennai, Tamil Nadu."
        url="/services"
      />

      {/* Services Header */}
      <section className="pt-28 md:pt-32 pb-16 bg-gradient-to-t from-tvk-red/5 to-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-4">
          <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
            DAY-ONE ACTION
          </span>
          <h1 className="text-4.5xl md:text-5xl font-black tracking-tight text-tvk-dark">
            Services & Initiatives
          </h1>
          <p className="text-lg text-tvk-dark/70 leading-relaxed">
            Explore the public welfare services, infrastructure projects, and community initiatives engineered by <strong className="font-bold text-tvk-dark">S.M.P.suresh</strong> TVK to build an equitable, technologically progressive Chennai.
          </p>
          <p className="text-sm text-tvk-dark/50">
            Our commitment is to serve. Explore the various initiatives and support programs designed to improve the quality of life for every citizen in our constituency.
          </p>
        </div>
      </section>

      {/* Key Campaigns & Community Relief Bento Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Our Action Ledger</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Key Campaigns & Community Relief</h2>
            <p className="text-sm md:text-base text-tvk-dark/60">A structured record of direct field involvement, emergency response, and social welfare drives.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {campaignList.map((srv) => (
              <div 
                key={srv.id}
                onClick={() => setSelectedItem(srv)}
                className="p-8 bg-white border border-gray-150 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group hover:border-tvk-red/20 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-tvk-red/10 rounded-xl flex items-center justify-center text-tvk-red group-hover:bg-tvk-red group-hover:text-white transition-colors">
                      {getIcon(srv.iconName)}
                    </div>
                    {srv.tag && (
                      <span className="px-3 py-1 bg-tvk-yellow/10 border border-tvk-yellow/20 rounded-full text-tvk-red text-[10px] font-bold uppercase tracking-wider font-mono">
                        {srv.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-tvk-dark mb-4 group-hover:text-tvk-red transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-tvk-dark/70 leading-relaxed mb-6">
                    {srv.desc}
                  </p>
                </div>
                
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-tvk-red group-hover:text-tvk-dark transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
                
                <div className="mt-4 h-1 bg-tvk-red/5 w-full rounded-full overflow-hidden">
                  <div className="h-full bg-tvk-red w-1/4 group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-20 bg-gray-50 border-t border-gray-150">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Constituency Vision</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Future Vision Towards Society</h2>
            <p className="text-sm md:text-base text-tvk-dark/60">Structured developmental, welfare, and support initiatives designed to build a progressive, sustainable, and empowered society.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {serviceList.map((srv) => (
              <div 
                key={srv.id}
                onClick={() => setSelectedItem(srv)}
                className="p-8 bg-white border border-gray-150 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group hover:border-tvk-red/20 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-tvk-red/10 rounded-xl flex items-center justify-center text-tvk-red group-hover:bg-tvk-red group-hover:text-white transition-all duration-300">
                      {getIcon(srv.iconName)}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-tvk-dark mb-4 group-hover:text-tvk-red transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-tvk-dark/70 leading-relaxed mb-6">
                    {srv.desc}
                  </p>
                </div>
                
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-tvk-red group-hover:text-tvk-dark transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
                
                <div className="h-1 bg-tvk-red/5 w-full rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-tvk-red w-1/4 group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Center CTA Section */}
      <section className="py-20 bg-tvk-dark text-white relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-80 h-80 bg-tvk-red/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-tvk-yellow/5 rounded-full blur-[100px]" />
        
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8 relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Need Support or Have a Municipal Demand?</h2>
          <p className="text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
            Take direct control of your civic improvements. Submit a grievance petition or enroll in local welfare projects today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/petition" className="px-8 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white rounded-xl text-center font-bold shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Submit a Public Petition
              <ArrowRight className="w-5 h-5 text-tvk-yellow" />
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white/20 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Contact Us
              <ArrowRight className="w-5 h-5 text-white" />
            </Link>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-tvk-dark/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10 flex flex-col"
            >
              {/* Decorative top pattern */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-tvk-red via-tvk-yellow to-tvk-red" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 text-tvk-dark/40 hover:text-tvk-dark hover:bg-gray-100 rounded-full transition-colors z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 md:p-10 space-y-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-tvk-red/10 rounded-2xl flex items-center justify-center text-tvk-red shrink-0 animate-pulse">
                    {getIcon(selectedItem.iconName)}
                  </div>
                  
                  <div>
                    {/* Category & Tag */}
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 bg-tvk-red/10 text-tvk-red font-bold text-[10px] uppercase tracking-wider rounded-full font-mono">
                        {selectedItem.category}
                      </span>
                      {selectedItem.tag && (
                        <span className="px-2.5 py-0.5 bg-tvk-yellow/10 text-tvk-red font-bold text-[10px] uppercase tracking-wider rounded-full font-mono border border-tvk-yellow/20">
                          {selectedItem.tag}
                        </span>
                      )}
                    </div>
                    {/* Title */}
                    <h2 className="text-2xl font-black text-tvk-dark leading-tight">
                      {selectedItem.title}
                    </h2>
                  </div>
                </div>

                <div className="border-t border-gray-100 my-4" />

                {/* Extended Details */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-tvk-dark/45 font-mono">
                    Initiative Description & Impact
                  </h4>
                  <p className="text-sm md:text-base text-tvk-dark/85 leading-relaxed">
                    {selectedItem.fullDesc}
                  </p>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-6 py-2.5 bg-tvk-dark hover:bg-tvk-red text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Services;
