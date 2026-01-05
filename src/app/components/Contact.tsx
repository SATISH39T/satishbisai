import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form.');
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Floating envelopes and shapes */}
      <motion.div
        className="absolute top-10 right-10 text-5xl opacity-10"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ✉️
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-20 w-20 h-20 bg-blue-300/20 rounded-full blur-lg"
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/2 left-10 w-16 h-16 bg-purple-300/20 rounded-lg blur-lg"
        animate={{
          rotate: [0, 360],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 10,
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
            Get In Touch
          </h2>
          <p className="text-gray-400 text-lg">Feel free to reach out for collaborations or just a friendly chat</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'satish.bisai@example.com', color: 'bg-gradient-to-br from-blue-500 to-cyan-500' },
                  { icon: Phone, label: 'Phone', value: '+91 XXXXX XXXXX', color: 'bg-gradient-to-br from-green-500 to-emerald-500' },
                  { icon: MapPin, label: 'Location', value: 'Visakhapatnam, India', color: 'bg-gradient-to-br from-purple-500 to-pink-500' }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div 
                      key={i}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className={`${item.color} p-3 rounded-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{item.label}</p>
                        <p className="text-gray-200">{item.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Social Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: Github, label: 'GitHub', href: 'https://github.com' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={i}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-gray-200"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 5, scale: 1.02 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </motion.a>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-2 text-gray-300">Name</label>
                    <Input id="name" placeholder="Your name" required className="bg-white/5 border-white/20 text-white placeholder:text-gray-400" />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm mb-2 text-gray-300">Email</label>
                    <Input id="email" type="email" placeholder="your.email@example.com" required className="bg-white/5 border-white/20 text-white placeholder:text-gray-400" />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm mb-2 text-gray-300">Subject</label>
                    <Input id="subject" placeholder="Project inquiry" required className="bg-white/5 border-white/20 text-white placeholder:text-gray-400" />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm mb-2 text-gray-300">Message</label>
                    <Textarea 
                      id="message" 
                      placeholder="Your message here..." 
                      rows={5}
                      required
                      className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}