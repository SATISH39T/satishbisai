import { ExternalLink, Code } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import vquizImg from '../../assets/images/Screenshot 2026-01-02 192550.png';
import lmsImg from '../../assets/images/Screenshot 2026-01-02 192913.png';

export function Projects() {
  const projects = [
    {
      title: 'VQUIZ - MCQ Application',
      description: 'A comprehensive multiple-choice question application designed for educational purposes. Features include quiz creation, timed assessments, score tracking, and detailed performance analytics.',
      technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      image: vquizImg,
      highlights: [
        'Interactive quiz interface',
        'Real-time score calculation',
        'Admin dashboard for quiz management',
        'Student performance analytics'
      ],
      gradient: 'from-blue-500 to-cyan-500',
      link: 'https://vquiz.vercel.app/auth'
    },
    {
      title: 'LMS - Learning Management System',
      description: 'A complete Learning Management System built for educational institutions. Enables course management, student enrollment, progress tracking, and content delivery for enhanced learning experiences.',
      technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'SQL'],
      image: lmsImg,
      highlights: [
        'Course creation and management',
        'Student enrollment system',
        'Progress tracking and reporting',
        'Assignment submission and grading'
      ],
      gradient: 'from-purple-500 to-pink-500',
      link: null
    },
    {
      title: 'Bike Rentals Application',
      description: 'A modern bike rental platform that connects users with available bikes in their area. Features real-time availability, booking management, and secure payment processing.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1765009433415-189820e65352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwcmVudGFsJTIwc2VydmljZXxlbnwxfHx8fDE3NjczNjI4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: [
        'Real-time bike availability',
        'Easy booking system',
        'Payment integration',
        'User reviews and ratings'
      ],
      gradient: 'from-green-500 to-emerald-500',
      link: null
    },
    {
      title: 'Hotel Booking Application',
      description: 'A comprehensive hotel booking platform with room management, reservation system, and customer service features. Provides seamless experience for travelers.',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1729717949782-f40c4a07e3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGx1eHVyeSUyMHJlc29ydHxlbnwxfHx8fDE3NjczNDM2NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      highlights: [
        'Room search and filtering',
        'Online booking and payment',
        'Reservation management',
        'Customer support chat'
      ],
      gradient: 'from-orange-500 to-red-500',
      link: null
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
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Animated floating elements */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 opacity-20 rounded-2xl"
        animate={{
          rotate: [0, 180, 360],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 opacity-20 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-16 h-16 border-4 border-green-300/30 rounded-lg"
        animate={{
          rotate: [0, -180, -360],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear"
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
            Projects
          </h2>
          <p className="text-gray-400 text-lg">Some of my recent work</p>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow h-full bg-white/10 backdrop-blur-lg border-white/20">
                <motion.div 
                  className="aspect-video overflow-hidden bg-gray-800/50 relative cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => project.link && window.open(project.link, '_blank')}
                >
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 hover:opacity-20 transition-opacity`} />
                </motion.div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">{project.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed text-gray-300">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <h4 className="mb-1 text-xs text-gray-300">Key Features:</h4>
                    <ul className="space-y-0.5 text-xs text-gray-400">
                      {project.highlights.map((highlight, i) => (
                        <motion.li 
                          key={i} 
                          className="flex items-start gap-2"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <span className="text-blue-400 mt-0.5">•</span>
                          <span>{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="mb-1 text-xs text-gray-300">Technologies:</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          className={`px-2 py-0.5 bg-gradient-to-r ${project.gradient} text-white rounded-full text-xs`}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false }}
                          transition={{ delay: i * 0.05 }}
                          whileHover={{ scale: 1.1, rotate: 3 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <Button 
                      variant="default" 
                      className="w-full text-xs py-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                      onClick={() => project.link && window.open(project.link, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-2" />
                      View Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}