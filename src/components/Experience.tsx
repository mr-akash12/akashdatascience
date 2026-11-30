import { motion } from 'framer-motion';
import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';

const experiences = [
  {
    role: 'Data Scientist',
    company: 'SSL Infotech',
    arrangement: 'Full-time',
    period: 'Aug 2025 — Present',
    location: 'Bengaluru, Karnataka, India · On-site',
    summary: 'Developing AI-powered solutions that use advanced machine learning techniques.',
    highlights: [
      'Work with LLMs, prompt engineering, and vector databases to create intelligent applications.',
      'Perform model evaluation to support reliable model performance.',
      'Use exploratory data analysis to strengthen data-driven decisions.',
    ],
    skills: ['LLMs', 'Prompt Engineering', 'Vector Databases', 'Model Evaluation', 'EDA'],
  },
  {
    role: 'Data Analyst Intern',
    company: 'Cognifyz Technologies',
    arrangement: 'Internship',
    period: 'Aug 2024 — Sep 2024',
    location: '',
    summary: 'Worked with Python, Pandas, SQL, and Power BI on data analysis and reporting.',
    highlights: [
      'Processed 64K+ records from 6 data sources into a unified, analysis-ready dataset.',
      'Developed 12+ business KPIs, improving budgeting accuracy by 25%.',
      'Automated data validation and DAX calculations, reducing reporting turnaround time by 18%.',
    ],
    skills: ['Python', 'Pandas', 'SQL', 'Power BI', 'DAX'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">
            Experience
          </h2>
          <p className="text-4xl md:text-5xl font-extrabold text-foreground">
            Professional Experience
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-5">
          {experiences.map((experience, index) => (
            <motion.article
              key={`${experience.company}-${experience.role}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 md:p-8 bg-card/60 backdrop-blur border-border hover:border-primary/60 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{experience.role}</h3>
                    <p className="text-lg text-primary font-medium">
                      {experience.company} <span className="text-muted-foreground">· {experience.arrangement}</span>
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:items-end">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-primary" aria-hidden="true" />
                      {experience.period}
                    </span>
                    {experience.location && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                        {experience.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-muted-foreground leading-relaxed">{experience.summary}</p>
                <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-primary text-muted-foreground">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="leading-relaxed">{highlight}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-medium text-muted-foreground border border-border bg-muted/40 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}