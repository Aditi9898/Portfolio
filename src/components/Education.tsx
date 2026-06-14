import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Trophy, BookOpen } from 'lucide-react';
import { education, certifications, achievements } from '../data/portfolioData';

export default function Education() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            <GraduationCap className="w-4 h-4" />
            Background
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education & Certifications
          </h2>
          <p className="text-gray-600 dark:text-dark-muted max-w-2xl mx-auto">
            Continuous learning and professional development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-primary-500" />
              Education
            </h3>
            {education.map((edu, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-dark-card rounded-2xl p-6 border border-gray-200 dark:border-dark-border hover:shadow-lg transition-all duration-500 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="text-primary-500 font-medium">{edu.school}</p>
                    <p className="text-sm text-gray-500 dark:text-dark-muted mt-1">
                      {edu.duration}
                    </p>
                    {edu.details && (
                      <p className="text-sm text-gray-600 dark:text-dark-muted mt-2">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications & Achievements */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Award className="w-6 h-6 text-primary-500" />
              Certifications
            </h3>
            <div className={`bg-white dark:bg-dark-card rounded-2xl p-6 border border-gray-200 dark:border-dark-border ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ transitionDelay: '300ms' }}>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700 dark:text-dark-muted">
                    <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mt-8">
              <Trophy className="w-6 h-6 text-primary-500" />
              Achievements
            </h3>
            <div className={`bg-white dark:bg-dark-card rounded-2xl p-6 border border-gray-200 dark:border-dark-border ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ transitionDelay: '450ms' }}>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700 dark:text-dark-muted">
                    <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
