import { Trophy, Award, Star, Medal, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';

export function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Co-Founder & CMO',
      description: 'Successfully co-founded ZYX Solutions and leading marketing strategies',
      gradient: 'from-yellow-500 to-orange-500',
      year: '2024'
    },
    {
      icon: Award,
      title: 'Full Stack Developer',
      description: 'Mastered both frontend and backend technologies to build complete web applications',
      gradient: 'from-blue-500 to-cyan-500',
      year: '2023'
    },
    {
      icon: Star,
      title: 'VQUIZ Platform',
      description: 'Built and deployed a comprehensive MCQ application used by students',
      gradient: 'from-purple-500 to-pink-500',
      year: '2024'
    },
    {
      icon: Medal,
      title: 'LMS Development',
      description: 'Created a complete Learning Management System for educational institutions',
      gradient: 'from-green-500 to-emerald-500',
      year: '2024'
    },
    {
      icon: Target,
      title: 'BTech Student',
      description: 'Pursuing Computer Science & Engineering at VIET with excellent academic performance',
      gradient: 'from-indigo-500 to-blue-500',
      year: '2024-2027'
    },
    {
      icon: Zap,
      title: 'Innovation Leader',
      description: 'Leading technical innovation and business development at ZYX Solutions',
      gradient: 'from-red-500 to-pink-500',
      year: '2024'
    },
    {
      icon: Trophy,
      title: 'Multi-Platform Projects',
      description: 'Developed diverse applications including bike rentals and hotel booking systems',
      gradient: 'from-cyan-500 to-teal-500',
      year: '2023-2024'
    },
    {
      icon: Star,
      title: 'Tech Stack Mastery',
      description: 'Proficient in React, Node.js, MongoDB, TypeScript, and modern web technologies',
      gradient: 'from-violet-500 to-purple-500',
      year: '2023'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="achievements" className="py-20 px-4 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Floating animated elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-400 opacity-20 rounded-full"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-400 opacity-20 rounded-full"
        animate={{
          y: [0, 40, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/2 right-10 text-6xl text-yellow-400 opacity-10"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        🏆
      </motion.div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl mb-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-bold drop-shadow-lg">
            Achievements
          </h2>
          <p className="text-gray-400 text-lg">Milestones and accomplishments along my journey</p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-shadow h-full bg-white/10 backdrop-blur-lg border-white/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <motion.div 
                        className={`bg-gradient-to-br ${achievement.gradient} p-2.5 rounded-lg`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </motion.div>
                      <span className="text-xs text-gray-400 font-medium">{achievement.year}</span>
                    </div>
                    <CardTitle className="text-base text-white leading-tight">{achievement.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
