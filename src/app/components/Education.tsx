import { GraduationCap, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';

export function Education() {
  const education = [
    {
      degree: 'BTech in Computer Science & Engineering',
      institution: 'Visakha Institute of Engineering and Technology (Autonomous)',
      period: '2024 - 2027',
      status: 'Currently Pursuing',
      color: 'bg-gradient-to-br from-blue-500 to-purple-500'
    },
    {
      degree: 'Diploma in Mechanical Engineering',
      institution: 'TVR Polytechnic College',
      period: '2021 - 2024',
      status: 'Completed',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Floating animated shapes */}
      <motion.div
        className="absolute top-10 right-20 w-16 h-16 bg-blue-300/30 rounded-full blur-lg"
        animate={{
          y: [0, -25, 0],
          x: [0, 15, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-20 h-20 bg-purple-300/30 rounded-full blur-lg"
        animate={{
          y: [0, 30, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-6xl mb-4 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-bold drop-shadow-lg">
            Education
          </h2>
          <p className="text-gray-400 text-lg">My academic journey</p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <Card className="hover:shadow-xl transition-shadow bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className={`${edu.color} p-3 rounded-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <GraduationCap className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 text-white">{edu.degree}</CardTitle>
                      <p className="text-base text-gray-300">{edu.institution}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Calendar className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-gray-400">{edu.period}</span>
                        <span className="ml-2 px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-400/30">
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}