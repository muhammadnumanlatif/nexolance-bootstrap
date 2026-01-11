'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { getAllCities } from '@/data/cities';
import OrganizationSchema from '@/components/seo/OrganizationSchema';
import SmartQuoteForm from '@/components/forms/SmartQuoteForm';
import GrowthSimulator from '@/components/calculator/GrowthSimulator';
import { ArrowRight, BarChart3, MapPin, Monitor } from 'lucide-react';
import { LOCATIONS } from '@/data/constants';

export default function Home() {
  const cities = getAllCities();

  const services = [
    {
      title: "SEO Dominance",
      description: "Rank #1 on Google for high-value keywords. We use advanced semantic strategies to outrank competitors.",
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      link: "/kansas/seo-services",
      color: "bg-blue-50 border-blue-100"
    },
    {
      title: "Local Map Pack",
      description: "Capture local customers searching right now. Optimize your Google Business Profile for maximum visibility.",
      icon: <MapPin className="w-8 h-8 text-green-600" />,
      link: "/kansas/local-services",
      color: "bg-green-50 border-green-100"
    },
    {
      title: "High-Convert Web Design",
      description: "Turn visitors into paying clients with a blazing fast, mobile-first website designed for conversions.",
      icon: <Monitor className="w-8 h-8 text-purple-600" />,
      link: "/kansas/web-design",
      color: "bg-purple-50 border-purple-100"
    }
  ];

  return (
    <>
      <OrganizationSchema />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-sm mb-6">
                🚀 Serving {LOCATIONS.length} Major Kansas Hubs
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Turn Your Website Into A <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">Revenue Machine</span>
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Stop losing customers to competitors. We combine data-driven SEO with high-performance design to help Kansas businesses dominate their market.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="#calculator" className="px-8 py-4 bg-primary hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2">
                  Calculate ROI <ArrowRight size={20} />
                </Link>
                <Link href="/kansas/services" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition-all">
                  Explore Services
                </Link>
              </div>
            </motion.div >

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/2 w-full max-w-lg"
            >
              <SmartQuoteForm />
            </motion.div>
          </div >
        </div >
      </section >

      {/* Services Grid */}
      < section className="py-24 bg-white" >
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Complete Digital Domination</h2>
            <p className="text-lg text-slate-600">Everything you need to scale your business online, all under one roof.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className={`p-8 rounded-2xl border transition-all duration-300 ${service.color} hover:shadow-xl`}
              >
                <div className="mb-6 bg-white p-4 rounded-xl inline-block shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <Link href={service.link} className="inline-flex items-center font-bold text-primary hover:text-blue-800">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section >

      {/* ROI Calculator Section */}
      < section id="calculator" className="py-24 bg-slate-50 border-y border-slate-200" >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">See What Optimization Can Do For You</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Most businesses underestimate the revenue impact of ranking #1. Use our growth simulator to see how much revenue you might be leaving on the table.
              </p>
              <ul className="space-y-4">
                {[
                  "Target high-intent keywords with 3x conversion rates",
                  "Decrease customer acquisition costs by up to 60%",
                  "Build a sustainable asset that pays dividends for years"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <GrowthSimulator />
            </div>
          </div>
        </div>
      </section >

      {/* Locations Section */}
      < section className="py-24 bg-white" >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Serving {LOCATIONS.length}+ Kansas Cities</h2>
              <p className="text-slate-600">Local expertise in your specific market.</p>
            </div>
            <Link href="/kansas" className="hidden md:inline-flex items-center px-6 py-3 border border-slate-200 rounded-lg text-slate-700 font-bold hover:bg-slate-50 transition-colors">
              View All Locations
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {cities.slice(0, 6).map((city) => (
              <Link key={city.slug} href={`/kansas/${city.slug}`} className="group">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center hover:bg-white hover:border-primary hover:shadow-md transition-all duration-300">
                  <h5 className="font-bold text-slate-700 group-hover:text-primary transition-colors">{city.name}</h5>
                  <span className="text-xs text-slate-400 group-hover:text-slate-500">View Strategy</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/kansas" className="inline-flex items-center px-6 py-3 border border-slate-200 rounded-lg text-slate-700 font-bold hover:bg-slate-50 transition-colors">
              View All Locations
            </Link>
          </div>
        </div>
      </section >
    </>
  );
}
