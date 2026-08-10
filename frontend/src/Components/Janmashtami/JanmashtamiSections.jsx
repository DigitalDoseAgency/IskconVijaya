import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Music,
  Flame,
  Utensils,
  Clock,
  ChevronRight,
  HeartHandshake,
  Building2,
  Crown,
} from "lucide-react";

const JanmashtamiSections = () => {
  const eventPillars = [
    {
      icon: Music,
      title: "Hari Nama Kirtan",
      desc: "Continuous, soul-stirring congregational chanting of the Hare Krishna Maha-Mantra throughout the day.",
      badge: "Continuous",
    },
    {
      icon: Flame,
      title: "Maha Abhishekam",
      desc: "Grand bathing ceremony of Sri Sri Radha Shyamasundar with sacred juices, milk, and fragrant oils.",
      badge: "Midnight Puja",
    },
    {
      icon: Crown,
      title: "Cultural Performances",
      desc: "Devotional music recital, classical dance, and inspiring drama enactments depicting Krishna Lila.",
      badge: "Grand Stage",
    },
    {
      icon: Utensils,
      title: "Midnight Mahaprasadam",
      desc: "Free sanctified feast distribution to hundreds of thousands of devotees visiting the temple.",
      badge: "Free Distribution",
    },
  ];

  const templeVenues = [
    {
      id: "undavalli",
      name: "Undavalli Main Temple",
      tagline: "Main Festival Grounds & Grand Abhishekam",
      address:
        "ISKCON Sri Jagannath Mandir, Skew Bridge, Undavalli / Ramalingeswara Nagar, Vijayawada",
      timings: "4:30 AM – 1:00 AM (Midnight)",
      highlights: [
        "Grand Midnight Maha Abhishekam",
        "Large Cultural Stage & Kirtan Hall",
        "Massive Annadaan Feast Arena",
        "Spacious Parking & Devotee Facilities",
      ],
      badge: "Main Shrine",
      accent: "from-amber-500/20 to-orange-500/10",
      border: "border-amber-500/30",
    },
    {
      id: "krishna-lanka",
      name: "Krishna Lanka City Temple",
      tagline: "Heart of the City Festival Hub",
      address: "ISKCON City Center Temple, Krishna Lanka, Vijayawada",
      timings: "5:00 AM – 12:30 AM",
      highlights: [
        "Special Arati & Divine Darshan",
        "Continuous Prasadam Counters",
        "Book Distribution & Seva Counters",
        "Convenient City Center Access",
      ],
      badge: "City Center",
      accent: "from-orange-500/20 to-yellow-500/10",
      border: "border-orange-500/30",
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8 space-y-20 overflow-hidden font-sans">
      {/* SECTION 1: HERO / FESTIVAL OVERVIEW INTRO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto relative"
      >
        {/* Ambient Glowing Orbs */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 bg-gradient-to-b from-slate-900/90 to-slate-900/50 border border-amber-500/20 rounded-3xl p-8 sm:p-12 md:p-16 backdrop-blur-xl shadow-2xl shadow-amber-950/20 text-center sm:text-left">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-orange-500/15 to-yellow-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Festival of the Year • Sri Krishna Janmashtami 2026</span>
          </div>

          {/* H1 Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Sri Krishna Janmashtami 2026 <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-orange-400 to-yellow-200">
              at ISKCON Vijayawada
            </span>
          </h1>

          {/* Paragraph Content */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-4xl font-normal mb-10">
            Join us at ISKCON Vijayawada for the grandest event of the year—
            <span className="text-amber-300 font-semibold">
              Sri Krishna Janmashtami
            </span>
            ! Experience a day filled with continuous{" "}
            <span className="italic text-amber-200 font-medium">
              Hari Nama Kirtan
            </span>
            , grand{" "}
            <span className="italic text-amber-200 font-medium">
              Maha Abhishekam
            </span>
            , cultural performances, and midnight{" "}
            <span className="italic text-amber-200 font-medium">
              Mahaprasadam
            </span>{" "}
            distribution across both our{" "}
            <span className="font-semibold text-white">
              Undavalli Main Temple
            </span>{" "}
            and{" "}
            <span className="font-semibold text-white">
              Krishna Lanka City Temple
            </span>
            .
          </p>

          {/* Key Feature Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
            {eventPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900/70 border border-slate-800 hover:border-amber-500/30 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/5 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-100 mb-1">
                    {item.title}
                  </h3>
                  <span className="text-xs text-amber-400/80 font-medium">
                    {item.badge}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a
              href="/QuickDonate"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-bold text-base shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <HeartHandshake className="w-5 h-5" />
              <span>Sponsor Janmashtami Seva</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <a
              href="#temple-venues"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-amber-500/40 text-slate-200 font-semibold text-base hover:bg-slate-800/80 hover:text-white transition-all duration-200"
            >
              <MapPin className="w-5 h-5 text-amber-400" />
              <span>Explore Venues &amp; Timings</span>
            </a>
          </div>
        </div>
      </motion.section>

      {/* SECTION 2: DUAL TEMPLE VENUES & FESTIVAL EXPERIENCE */}
      <motion.section
        id="temple-venues"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto relative"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>Dual Celebration Venues</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Two Sacred Venues, One Grand Festival
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Experience the divine celebrations across both ISKCON Vijayawada locations.
          </p>
        </div>

        {/* Venues Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {templeVenues.map((venue) => (
            <motion.div
              key={venue.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className={`bg-gradient-to-b ${venue.accent} bg-slate-900/80 border ${venue.border} rounded-3xl p-8 backdrop-blur-md relative overflow-hidden flex flex-col justify-between shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                    {venue.badge}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>{venue.timings}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1">
                  {venue.name}
                </h3>
                <p className="text-amber-400/90 text-sm font-medium mb-4">
                  {venue.tagline}
                </p>

                <div className="flex items-start gap-2 text-slate-300 text-xs sm:text-sm mb-6 bg-slate-950/50 p-3 rounded-xl border border-slate-800">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{venue.address}</span>
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5 mb-8">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Venue Highlights
                  </h4>
                  {venue.highlights.map((hl, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-sm text-slate-200"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <a
                  href="/HowToReach"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  <span>Get Directions</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="/QuickDonate"
                  className="px-4 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition-colors"
                >
                  Sponsor Seva
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
};

export default JanmashtamiSections;
