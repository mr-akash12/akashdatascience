import { motion } from 'framer-motion';
import { GraduationCap, CalendarDays } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase mb-2">
            Education
          </h2>
          <p className="text-4xl md:text-5xl font-extrabold text-foreground">
            Education Background
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-6 md:p-8 bg-card/60 backdrop-blur border-border hover:border-primary/60 transition-colors duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-14 h-14 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <GraduationCap className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-foreground">
                  Bachelor of Technology (B.Tech)
                </h3>
                <p className="mt-1 text-lg text-muted-foreground">Computer Science</p>
                <p className="mt-2 text-foreground">Gandhi Engineering College · Bhubaneswar</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground sm:ml-auto">
                <CalendarDays className="w-4 h-4 text-primary" aria-hidden="true" />
                Graduated 2025
              </span>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}