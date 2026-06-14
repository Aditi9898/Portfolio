import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-scroll';
import { MapPin, Mail, Phone, Linkedin, Github, ChevronDown, Download } from 'lucide-react';
import { RootState } from '../store';
import { personalInfo, stats } from '../data/portfolioData';

export default function Hero() {
  const isDark = useSelector((state: RootState) => state.theme.isDark);
  const [animatedStats, setAnimatedStats] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const eased = 1 - Math.pow(1 - progress, 3);

      setAnimatedStats(stats.map((stat) => Math.round(stat.value * eased)));

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedStats(stats.map((stat) => stat.value));
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-gray-900"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${isDark ? 'white' : 'black'} 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              
              

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
                {personalInfo.name.split(' ')[0]}
                <span className="block text-primary-500">{personalInfo.name.split(' ')[1]}</span>
              </h1>

              <p className="text-xl text-gray-600 dark:text-dark-muted font-medium">
                {personalInfo.title}
              </p>

              <p className="text-gray-500 dark:text-gray-400 max-w-lg">
                {personalInfo.subtitle}
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-dark-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-500" />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-500" />
                {personalInfo.email}
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-500" />
                {personalInfo.phone}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-dark-muted hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-dark-muted hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Get In Touch
              </Link>
             <a
  href="/Aditi_Choudhary_Resume.pdf"
  download
  className="px-8 py-3 border-2 border-gray-300 rounded-lg flex items-center gap-2"
>
  <Download className="w-4 h-4" />
  Download CV
</a>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-white dark:bg-dark-card shadow-lg dark:shadow-none border border-gray-100 dark:border-dark-border hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all group"
              >
                <div className="text-4xl font-bold text-primary-500 mb-2">
                  {animatedStats[index]}{stat.suffix}
                </div>
                <div className="text-sm text-gray-600 dark:text-dark-muted font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="mt-16 max-w-4xl">
          <div className="p-8 rounded-2xl bg-white/50 dark:bg-dark-card/50 backdrop-blur-sm border border-gray-200 dark:border-dark-border">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Summary
            </h2>
            <p className="text-gray-600 dark:text-dark-muted leading-relaxed">
              {personalInfo.summary}
            </p>
            {/* <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100
                text-blue-700 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        Available for Opportunities
                                      </div>
                                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        Open to Relocation
                                      </div>
                                      
                                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        Authorized to work in the United Kingdom
                                      </div> */}
                                      <div className="flex flex-wrap justify-center gap-6 mt-12"  >

            <span
              className="
                px-4 py-2
                rounded-full
                bg-blue-100
                text-blue-700
                font-semibold
                text-lg
              "
              // style={{ padding: "20px 50px" }}
            >
              Available for Opportunities
            </span>

            <span
              className="
                px-8 py-4
                rounded-full
                bg-green-100
                text-green-700
                font-semibold
                text-lg
              "
            >
              Open to Relocation
            </span>

            <span
              className="
                px-8 py-4
                rounded-full
                bg-purple-100
                text-purple-700
                font-semibold
                text-lg
              "
            >
              Authorized to Work in UK
            </span>

          </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Link
          to="experience"
          spy={true}
          smooth={true}
          offset={-80}
          duration={500}
          className="cursor-pointer"
        >
          <ChevronDown className="w-6 h-6 text-gray-400 dark:text-dark-muted" />
        </Link>
      </div>
    </section>
  );
}
