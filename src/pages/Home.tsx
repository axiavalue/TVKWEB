import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, Users, ShieldAlert, HeartHandshake, Briefcase, Car, Trophy, Landmark, ArrowRight, Eye, Sparkles, AlertCircle } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Link } from '../components/Router';
import { StatItem, TimelineEvent } from '../types';

export const Home: React.FC = () => {
  const [processedImageSrc, setProcessedImageSrc] = useState<string>('');

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Color #eaeaea background removal with feathering for smooth boundaries
      const targetR = 234;
      const targetG = 234;
      const targetB = 234;
      
      const minTolerance = 30; // Fully transparent threshold
      const maxTolerance = 52; // Fully opaque threshold

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Euclidean color distance
        const dist = Math.sqrt(
          Math.pow(r - targetR, 2) +
          Math.pow(g - targetG, 2) +
          Math.pow(b - targetB, 2)
        );

        if (dist < minTolerance) {
          data[i + 3] = 0; // Fully transparent
        } else if (dist < maxTolerance) {
          // Smooth transition (alpha blending)
          const ratio = (dist - minTolerance) / (maxTolerance - minTolerance);
          data[i + 3] = Math.round(ratio * 255);
        }
        // If dist >= maxTolerance, it remains fully opaque (data[i+3] is unchanged)
      }

      ctx.putImageData(imgData, 0, 0);
      setProcessedImageSrc(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      img.onerror = null;
      img.src = '/tvk_drawing.jpg';
    };
    img.src = '/TVKWEB/tvk_drawing.jpg';
  }, []);

  const whyCommitted = [
    {
      icon: <Award className="w-6 h-6 text-tvk-red" />,
      title: "Committed Service",
      desc: "30+ years of trusted leadership in business and grassroots social involvement."
    },
    {
      icon: <Users className="w-6 h-6 text-tvk-red" />,
      title: "People Mobilization",
      desc: "Proven capability in organizing mass gatherings and membership drives for TVK."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-tvk-red" />,
      title: "Accountability",
      desc: "A firm belief that leadership must be action-driven, transparent, and people-centric."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-tvk-red" />,
      title: "Public Welfare",
      desc: "Dedicated to youth employment, infrastructure, and immediate grievance resolution."
    }
  ];

  const stats: StatItem[] = [
    { value: "30+", label: "Years in Business" },
    { value: "60+", label: "Members in SMP Petals Hub" },
    { value: "500+", label: "TVK Members Enrolled" },
    { value: "50+", label: "Welfare Programmes" }
  ];

  const agenda = [
    {
      icon: <Briefcase className="w-6 h-6 text-tvk-white" />,
      title: "Youth Employment",
      desc: "Creating local job opportunities and skilling programs for young people in Chennai."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-tvk-white" />,
      title: "Digital Access",
      desc: "Bridging the digital divide with free internet hubs and tech literacy drives."
    },
    {
      icon: <Landmark className="w-6 h-6 text-tvk-white" />,
      title: "Better Infrastructure",
      desc: "Faster roads, reliable water supply, and smart street lighting in every ward."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-tvk-white" />,
      title: "Healthcare for All",
      desc: "Free medical camps and government health scheme facilitation across the constituency."
    },
    {
      icon: <Users className="w-6 h-6 text-tvk-white" />,
      title: "Women Safety",
      desc: "Strict monitoring of women safety and empowerment through SHG support networks."
    },
    {
      icon: <Trophy className="w-6 h-6 text-tvk-white" />,
      title: "Senior Citizen Support",
      desc: "Expedited pension processing and dedicated helpdesks for senior citizens."
    }
  ];

  const initiatives: TimelineEvent[] = [
    {
      id: "init-1",
      category: "Welfare Initiatives",
      title: "Flood Relief Mission",
      description: "Mobilized immediate relief and provided food for over 600 people during the devastating flood crisis.",
      iconType: "flood"
    },
    {
      id: "init-2",
      category: "Welfare Initiatives",
      title: "Community Empowerment",
      description: "Donated 10 bicycles and 10 sewing machines on Anjalai Ammal Memorial Day to support local livelihoods.",
      iconType: "gift"
    },
    {
      id: "init-3",
      category: "Public Life",
      title: "Infrastructure & Welfare",
      description: "Installed drinking water supply systems in 13 different locations to ensure basic accessibility for all.",
      iconType: "water"
    },
    {
      id: "init-4",
      category: "Party Events",
      title: "TVK Membership Drive",
      description: "Led a massive outreach campaign, successfully enrolling 500+ new members into the TVK movement.",
      iconType: "enroll"
    }
  ];

  return (
    <>
      <SEO
        title="Home | S.M.P Suresh TVK"
        description="Official website of S.M.P Suresh TVK, Tamilaga Vettri Kazhagam (TVK) politician & founder of Autobourn Cars. Explore his vision of committed, responsible, and purposeful leadership for Velachery and Chennai."
        url="/"
      />

      {/* Hero Section */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-24 bg-gradient-to-t from-tvk-red/5 via-transparent to-transparent overflow-hidden">
        {/* Decorative background vectors */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tvk-red/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tvk-yellow/5 rounded-full blur-[100px] -z-10" />

        {/* TVK Drawing watermark behind words */}
        {processedImageSrc && (
          <motion.div 
            className="absolute left-0 bottom-0 md:bottom-4 lg:left-8 w-[280px] sm:w-[350px] md:w-[480px] lg:w-[500px] opacity-45 md:opacity-55 pointer-events-none -z-10 select-none"
            animate={{
              y: [0, -12, 0],
              rotate: [0, 1.5, -1.5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img 
              src={processedImageSrc} 
              alt="TVK Leader Flag Background" 
              className="w-full h-auto object-contain"
            />
          </motion.div>
        )}

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Content Column */}
            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-tvk-dark leading-[1.1]">
                Service with <span className="text-tvk-red">Commitment.</span><br />
                Leadership with <span className="text-tvk-red">Responsibility.</span><br />
                Politics with <span className="text-tvk-red">Purpose.</span>
              </h1>
              <p className="text-lg md:text-xl text-tvk-dark/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                S.M.P Suresh TVK is the Councillor Candidate for Ward 46, Perambur, committed to public welfare and community development. TVK member and founder of SMP Petals Hub, a trusted multi-branch brand serving the community with pride and dedication.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link to="/contact" className="px-8 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white rounded-xl text-center font-bold shadow-[0_10px_30px_rgba(145,9,5,0.25)] hover:shadow-[0_15px_40px_rgba(145,9,5,0.35)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/petition" className="px-8 py-4 bg-white hover:bg-gray-50 border border-gray-100 text-tvk-dark rounded-xl text-center font-bold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                  Submit a Petition
                  <Eye className="w-5 h-5 text-tvk-red" />
                </Link>
              </div>
            </div>

            {/* Right Graphics/Photo Column */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square md:aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-700 bg-white">
                {/* Profile Photo */}
                <img
                  src="/TVKWEB/profile.png"
                  alt="S.M.P Suresh TVK"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="-mt-10 relative z-20 container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-white border border-tvk-red/5 rounded-3xl shadow-[0_15px_45px_rgba(0,0,0,0.06)]">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-4 rounded-2xl bg-tvk-red/5 border border-tvk-red/5">
              <h4 className="text-3xl md:text-4xl font-black text-tvk-red leading-none mb-2">{stat.value}</h4>
              <p className="text-sm text-tvk-dark/60 font-semibold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Biography Highlights Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Box Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative p-4 md:p-8 bg-tvk-red/5 rounded-3xl border border-tvk-red/10 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-tvk-yellow/10 rounded-full blur-2xl" />
                <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                  A Leader Rooted in Grassroots Public Welfare
                </h2>
                <p className="text-tvk-dark/70 leading-relaxed mb-6">
                  Mr. S.M.P Suresh is a 30-year-old entrepreneur and TVK member from Perambur, Chennai. As the founder of <span className="font-bold text-tvk-red">SMP Petals Hub</span>, he has spent over 30 years building trust through service — first in business, now in public life.
                </p>
                <p className="text-tvk-dark/70 leading-relaxed mb-8">
                  His campaign is built on one belief: that genuine leadership means being present, being accountable, and delivering real change to every household in the constituency.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Grassroots campaigner with direct community ties",
                    "500+ TVK membership enrollments personally driven",
                    "Organised 50+ welfare and healthcare programmes",
                    "Committed to youth, women, and senior citizen welfare"
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <div className="w-2 h-2 rounded-full bg-tvk-red mt-2 shrink-0" />
                      <span className="text-sm font-medium text-tvk-dark/80">{item}</span>
                    </div>
                  ))}
                </div>

                <Link to="/biography" className="inline-flex items-center gap-2 text-tvk-red font-bold hover:text-tvk-darkRed transition-colors">
                  Read Full Biography
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Core Values (Why committed) */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Committed and Transparent</h3>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                  Excellence in Leadership
                </h2>
                <p className="text-lg text-tvk-dark/60 leading-relaxed">
                  We bridge the gap between promises and deliverables. Explore our core foundations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {whyCommitted.map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-tvk-red/10 rounded-xl flex items-center justify-center mb-4">
                      {item.icon}
                    </div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-tvk-dark/65 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Agenda Section */}
      <section className="py-20 md:py-32 bg-gray-50 text-tvk-dark relative overflow-hidden border-y border-gray-100">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-tvk-red/5 rounded-full blur-[140px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-tvk-yellow/5 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Constituency Vision</h3>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-tvk-dark">Our Agenda</h2>
            <p className="text-base text-tvk-dark/65 max-w-lg mx-auto leading-relaxed">
              Six areas where we will deliver measurable change from day one inside Velachery and the surrounding wards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agenda.map((item, i) => (
              <div key={i} className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-tvk-red/20 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-tvk-red rounded-xl flex items-center justify-center mb-6 shadow-md shadow-tvk-red/10">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-3 text-tvk-dark">{item.title}</h4>
                <p className="text-sm text-tvk-dark/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-tvk-red hover:text-tvk-darkRed font-bold transition-colors">
              Explore Our Public Welfare Services & Initiatives
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Captured Moments (Grids of Initiatives / Relief Works) */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">Action in the Field</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Captured Moments</h2>
            <p className="text-sm md:text-base text-tvk-dark/60 leading-relaxed">
              Real social impact, verified by grassroots local improvements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {initiatives.map((item, i) => (
              <div key={item.id} className="p-6 bg-white border border-tvk-red/5 rounded-2xl shadow-md hover:border-tvk-red/20 transition-all hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="px-2.5 py-1 bg-tvk-red/10 font-bold uppercase tracking-wider text-[10px] text-tvk-red rounded-full inline-block mb-4">
                    {item.category}
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-tvk-dark">{item.title}</h4>
                  <p className="text-sm text-tvk-dark/70 leading-relaxed mb-6">{item.description}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-tvk-dark/40">
                  <Landmark className="w-3.5 h-3.5" />
                  CHENNAI, LOCAL ACTS
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Quote Slider section - Voices of the Constituency */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <h3 className="text-tvk-red font-bold uppercase tracking-widest text-sm">What People Say</h3>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Voices of the Constituency</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: "During the floods, we had no drinking water or groceries. S.M.P Suresh and his team personally waded through sludge to coordinate relief for over 600 of us in Velachery.",
                author: "M. Elumalai",
                role: "Local Shop Owner, Velachery"
              },
              {
                text: "I received a livelihood support sewing machine on Anjalai Ammal Memorial Day. It has enabled me and my children to earn a stable livelihood with pride.",
                author: "S. Rani",
                role: "Self-Employed Tailor"
              },
              {
                text: "Our street lighting problems had been ignored for months. Following a campaign lead by S.M.P Suresh with active grievance petitioning, the municipal lines were re-laid within a week.",
                author: "K. Raghunathan",
                role: "Retired Postal Employee"
              }
            ].map((t, idx) => (
              <div key={idx} className="p-8 bg-white glass-card border-none hover:glass-card-hover text-tvk-dark flex flex-col justify-between relative">
                <div className="text-3xl text-tvk-red/20 font-black absolute top-4 left-4">“</div>
                <p className="text-sm text-tvk-dark/85 leading-relaxed italic z-10 pt-4 mb-6">{t.text}</p>
                <div>
                  <div className="h-px bg-tvk-red/5 w-full mb-4" />
                  <h4 className="font-bold text-tvk-dark">{t.author}</h4>
                  <p className="text-xs text-tvk-dark/50 font-semibold">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA section */}
      <section className="py-20 bg-gray-50 text-tvk-dark relative overflow-hidden border-t border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-tr from-tvk-red/5 via-transparent to-tvk-yellow/5 -z-10" />
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-tvk-dark">
            Be part of the Thamizhaga Vettri Kazhagam Movement!
          </h2>
          <p className="text-base text-tvk-dark/70 max-w-xl mx-auto leading-relaxed">
            Every voice counts, every effort transforms. Join hands with TVK member Mr. S.M.P Suresh to deliver rapid, structured, digitised welfare campaigns to your municipal wards.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="px-8 py-4 bg-tvk-red hover:bg-tvk-darkRed text-white font-extrabold rounded-xl shadow-lg transition-transform hover:-translate-y-0.5">
              Contact Us
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-white hover:bg-gray-50 text-tvk-dark border border-gray-200 font-extrabold rounded-xl transition-all shadow-sm">
              Contact Helpline
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
export default Home;
