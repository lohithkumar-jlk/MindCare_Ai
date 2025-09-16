import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Shield, 
  Brain, 
  Heart, 
  Globe,
  CheckCircle,
  Target,
  Eye,
  Zap,
  Lock,
  BookOpen
} from 'lucide-react';

const About: React.FC = () => {
  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Medical Officer',
      specialty: 'Clinical Psychology, AI Ethics',
      image: 'https://images.pexels.com/photos/5214329/pexels-photo-5214329.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      bio: 'Former Harvard Medical School professor with 15+ years in digital therapeutics.'
    },
    {
      name: 'Alex Rodriguez',
      role: 'Head of AI Engineering',
      specialty: 'Machine Learning, NLP',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      bio: 'PhD in Computer Science from Stanford, previously at Google DeepMind.'
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Director of Clinical Research',
      specialty: 'CBT, Mood Disorders',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      bio: 'Licensed therapist and researcher in evidence-based digital interventions.'
    },
    {
      name: 'Marcus Thompson',
      role: 'VP of Security & Compliance',
      specialty: 'Healthcare Privacy, HIPAA',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=400',
      bio: 'Former CISO at major healthcare systems, expert in medical data protection.'
    }
  ];

  const technologies = [
    {
      icon: Brain,
      name: 'Advanced NLP',
      description: 'State-of-the-art language models trained on therapeutic conversations'
    },
    {
      icon: Heart,
      name: 'Emotion Detection',
      description: 'Real-time sentiment analysis and emotion recognition from text'
    },
    {
      icon: BookOpen,
      name: 'CBT Integration',
      description: 'Evidence-based cognitive behavioral therapy techniques and exercises'
    },
    {
      icon: Lock,
      name: 'Security Stack',
      description: 'End-to-end encryption, zero-knowledge architecture, HIPAA compliance'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your conversations are encrypted and never shared. We believe mental health data is sacred.'
    },
    {
      icon: Heart,
      title: 'Compassionate AI',
      description: 'Our AI is trained to respond with empathy, understanding, and clinical best practices.'
    },
    {
      icon: Users,
      title: 'Human-Centered',
      description: 'Technology that augments human connection, not replaces it. AI as a bridge to better care.'
    },
    {
      icon: Globe,
      title: 'Accessible Care',
      description: 'Breaking down barriers to mental health support through 24/7 availability and multilingual support.'
    }
  ];

  const certifications = [
    { name: 'HIPAA Compliant', icon: Shield },
    { name: 'ISO 27001 Certified', icon: Award },
    { name: 'SOC 2 Type II', icon: CheckCircle },
    { name: 'GDPR Compliant', icon: Lock }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Revolutionizing Mental Health with
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {' '}Compassionate AI
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We're on a mission to make mental health support accessible, private, and effective 
              for everyone. Our AI-powered platform combines cutting-edge technology with 
              evidence-based therapeutic approaches.
            </p>
            <div className="flex justify-center space-x-8">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <cert.icon className="h-5 w-5 text-green-500" />
                  <span>{cert.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-3 rounded-lg w-fit mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                To democratize access to quality mental health support through AI technology 
                that understands, empathizes, and provides evidence-based interventions 24/7.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that everyone deserves access to mental health support, regardless 
                of location, time, or financial constraints. Our AI companion serves as a 
                bridge to professional care while providing immediate, compassionate support.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-lg w-fit mb-6">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                A world where mental health support is as accessible as checking the weather, 
                where AI enhances human connection rather than replacing it.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We envision a future where stigma around mental health is eliminated through 
                private, judgment-free AI support that helps people develop resilience and 
                seek appropriate care when needed.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide every decision we make and every line of code we write.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technology That Cares</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our cutting-edge AI platform combines multiple technologies to deliver 
              compassionate, effective mental health support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="flex items-start space-x-6"
              >
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-4 rounded-xl">
                  <tech.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{tech.name}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{tech.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              World-class experts in AI, psychology, and healthcare coming together 
              to revolutionize mental health support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600 mb-3">{member.specialty}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethical AI Commitment */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-white/10 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <Zap className="h-10 w-10 text-white" />
            </div>
            
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Commitment to Ethical AI
            </h2>
            
            <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto mb-8">
              We're committed to developing AI that serves humanity responsibly. Our systems 
              are designed with transparency, fairness, and human oversight at their core.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Transparent Operations</h3>
                <p className="text-blue-100 text-sm">
                  Regular audits, open research, and clear explanations of how our AI makes decisions.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Bias Prevention</h3>
                <p className="text-blue-100 text-sm">
                  Continuous testing and improvement to ensure fair treatment across all demographics.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Human Oversight</h3>
                <p className="text-blue-100 text-sm">
                  Licensed clinicians review our AI's responses and provide ongoing training.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;