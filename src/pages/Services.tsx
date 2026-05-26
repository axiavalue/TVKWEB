import React from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, Briefcase, BookOpen, Landmark, Award, Activity, Sparkles, Wifi, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Link } from '../components/Router';
import { ServiceItem } from '../types';

export const Services: React.FC = () => {
  const serviceList: ServiceItem[] = [
    {
      id: "srv-1",
      title: "Public Welfare Support",
      desc: "Direct assistance for family welfare schemes, pension processing, and emergency aid for those in need in Chennai.",
      iconName: "welfare"
    },
    {
      id: "srv-2",
      title: "Youth Empowerment",
      desc: "Skill development centers, career counseling, and job placement assistance for the younger generation to secure reliable careers.",
      iconName: "youth"
    },
    {
      id: "srv-3",
      title: "Education Development",
      desc: "Supporting government schools with digital infrastructure upgrades, modern library sections, and scholarship endowments.",
      iconName: "education"
    },
    {
      id: "srv-4",
      title: "Infrastructure Improvement",
      desc: "Advocating for better municipal roads, secure clean drinking water layouts, and efficient drainage systems in our area.",
      iconName: "infrastructure"
    },
    {
      id: "srv-5",
      title: "Women Empowerment",
      desc: "Financial literacy programs, direct self-help group support, and vocational training channels, fostering self-reliance for women.",
      iconName: "women"
    },
    {
      id: "srv-6",
      title: "Healthcare Initiatives",
      desc: "Regular free medical camps, visual eye-check setups, and facilitating seamless government insurance access for all households.",
      iconName: "healthcare"
    },
    {
      id: "srv-7",
      title: "Rural Development",
      desc: "Smart street lighting, solid sustainable waste management setups, and comprehensive agricultural support pipelines.",
      iconName: "rural"
    },
    {
      id: "srv-8",
      title: "Digital Connectivity",
      desc: "Bringing high-speed internet hubs and digital literacy programs to rural and under-reached areas to bridge the technological divide.",
      iconName: "digital"
    }
  ];

  const getIcon = (name: string) => {
    switch(name) {
      case 'welfare': return <HeartHandshake className="w-6 h-6 text-white" />;
      case 'youth': return <Briefcase className="w-6 h-6 text-white" />;
      case 'education': return <BookOpen className="w-6 h-6 text-white" />;
      case 'infrastructure': return <Landmark className="w-6 h-6 text-white" />;
      case 'women': return <Award className="w-6 h-6 text-white" />;
      case 'healthcare': return <Activity className="w-6 h-6 text-white" />;
      case 'rural': return <Sparkles className="w-6 h-6 text-white" />;
      case 'digital': return <Wifi className="w-6 h-6 text-white" />;
      default: return <HeartHandshake className="w-6 h-6 text-white" />;
    }
  };

  return (
    <>
      <SEO 
        title="Services & Initiatives" 
        description="Explore the public welfare services, infrastructure campaigns, healthcare drives, and youth/women empowerment initiatives led by S. Prasanna in Chennai, Tamil Nadu."
        url="/services"
      />

      {/* Services Header */}
      <section className="pt-40 md:pt-48 pb-16 bg-gradient-to-t from-tvk-red/5 to-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-4">
          <span className="px-3 py-1 bg-tvk-red/10 border border-tvk-red/20 rounded-full text-tvk-red text-sm font-bold uppercase tracking-wider font-mono inline-block">
            DAY-ONE ACTION
          </span>
          <h1 className="text-4.5xl md:text-5xl font-black tracking-tight text-tvk-dark">
            Services & Initiatives
          </h1>
          <p className="text-lg text-tvk-dark/70 leading-relaxed">
            Explore the public welfare services, infrastructure projects, and community initiatives engineered by Prasanna TVK to build an equitable, technologically progressive Chennai.
          </p>
          <p className="text-sm text-tvk-dark/50">
            Our commitment is to serve. Explore the various initiatives and support programs designed to improve the quality of life for every citizen in our constituency.
          </p>
        </div>
      </section>

      {/* Services Cards Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceList.map((srv, idx) => (
              <div 
                key={srv.id}
                className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group hover:border-tvk-red/20 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-tvk-red hover:bg-tvk-darkRed rounded-xl flex items-center justify-center mb-6 shadow-md shadow-tvk-red/25 group-hover:scale-105 transition-transform">
                    {getIcon(srv.iconName)}
                  </div>
                  <h3 className="text-xl font-bold text-tvk-dark mb-3 group-hover:text-tvk-red transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-tvk-dark/65 leading-relaxed mb-6">
                    {srv.desc}
                  </p>
                </div>
                
                <div className="h-1 bg-tvk-red/5 w-full rounded-full overflow-hidden">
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
            <Link to="/join-tvk" className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white/20 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              Join TVK Membership
              <ArrowRight className="w-5 h-5 text-white" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
export default Services;
