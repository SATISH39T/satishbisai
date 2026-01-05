import { User, Code2, Briefcase, Award, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Floating animated shapes */}
      <motion.div
        className="absolute top-10 right-20 w-16 h-16 bg-blue-400/20 rounded-full blur-lg"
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
        className="absolute bottom-10 left-10 w-20 h-20 bg-purple-400/20 rounded-full blur-lg"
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
            About Me
          </h2>
          <p className="text-gray-400 text-lg">Get to know me better</p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Main About Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -5, scale: 1.01 }}
          >
            <Card className="hover:shadow-xl transition-shadow border-2 border-white/20 bg-white/10 backdrop-blur-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="bg-gradient-to-br from-blue-500 to-purple-500 p-3 rounded-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <User className="w-6 h-6 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">
                      <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Satish Bisai
                      </span>
                    </CardTitle>
                    <p className="text-lg text-gray-300 font-semibold">Full Stack Web Developer</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-gray-300 leading-relaxed text-lg">
                    I am a <span className="text-blue-400 font-semibold">passionate Full Stack Web Developer</span> with expertise in 
                    building modern, scalable, and user-friendly web applications. My journey in technology is driven by 
                    curiosity and a commitment to creating impactful digital solutions.
                  </p>
                  
                  <p className="text-gray-300 leading-relaxed text-lg">
                    Currently, I'm pursuing my <span className="text-purple-400 font-semibold">BTech in Computer Science & Engineering</span> at 
                    Visakha Institute of Engineering and Technology, where I continue to expand my technical knowledge 
                    and stay updated with the latest industry trends.
                  </p>
                </motion.div>

                {/* Role at ZYX Solutions */}
                <motion.div
                  className="p-5 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl border-2 border-blue-400/30 backdrop-blur-sm"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Briefcase className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Chief Marketing Officer (CMO)
                      </h3>
                      <p className="text-lg font-semibold text-gray-300 mb-2">ZYX Solutions</p>
                      <p className="text-gray-300 leading-relaxed">
                        As the <span className="text-blue-400 font-semibold">CMO and Co-Founder</span> of ZYX Solutions, 
                        I lead strategic marketing initiatives while contributing to full-stack development projects. 
                        I bridge the gap between technical excellence and business growth, ensuring our solutions 
                        not only meet technical standards but also create real value for our clients.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Skills & Passion */}
                <motion.div
                  className="grid md:grid-cols-2 gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg border border-blue-400/30 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Code2 className="w-5 h-5 text-blue-400" />
                      <h4 className="font-semibold text-gray-200">Technical Expertise</h4>
                    </div>
                    <p className="text-sm text-gray-400">
                      Proficient in both frontend and backend technologies, creating end-to-end 
                      web solutions with modern frameworks and best practices.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg border border-purple-400/30 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Heart className="w-5 h-5 text-purple-400" />
                      <h4 className="font-semibold text-gray-200">What Drives Me</h4>
                    </div>
                    <p className="text-sm text-gray-400">
                      Passionate about solving real-world problems through technology and 
                      building products that make a meaningful difference in people's lives.
                    </p>
                  </div>
                </motion.div>

                {/* Achievements */}
                <motion.div 
                  className="flex items-start gap-3 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg border border-yellow-400/30 backdrop-blur-sm"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Award className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-200 mb-1">Co-Founder & Inventor</p>
                    <p className="text-sm text-gray-400">
                      One of the key persons who invented and established ZYX Solutions, 
                      contributing to both technical innovation and business strategy.
                    </p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}