import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Shield, 
  Clock, 
  Users, 
  Globe, 
  Heart,
  ArrowRight,
  Star,
  CheckCircle,
  Play,
  TrendingUp,
  Award,
  Zap
} from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI Insights',
      description: 'Advanced AI analyzes your conversations to provide personalized insights and recommendations.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Get immediate support whenever you need it, day or night. Your mental health never waits.'
    },
    {
      icon: Shield,
      title: 'Enhanced Privacy',
      description: 'End-to-end encryption and HIPAA compliance ensure your conversations remain completely private.'
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      description: 'AI learns your patterns and preferences to provide increasingly personalized support.'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in over 50 languages, making mental health support accessible globally.'
    },
    {
      icon: Users,
      title: 'Expert Backed',
      description: 'Developed with licensed therapists and validated by mental health professionals.'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Users Supported' },
    { number: '1M+', label: 'Conversations' },
    { number: '95%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Availability' }
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Marketing Professional',
      content: 'MindCare AI has been a game-changer for managing my anxiety. The AI truly understands and provides practical strategies.',
      rating: 5
    },
    {
      name: 'David K.',
      role: 'Student',
      content: 'Having support available 24/7 during finals week was incredible. The mood tracking helped me understand my patterns.',
      rating: 5
    },
    {
      name: 'Maria L.',
      role: 'Healthcare Worker',
      content: 'As someone in healthcare, I appreciate the clinical backing and privacy measures. It\'s professional-grade support.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Your AI-Powered
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    {' '}Mental Health{' '}
                  </span>
                  Companion
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  AI-powered support that's private, personalized, and available 24/7. 
                  Start your journey to better mental wellness with compassionate AI technology.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/chat"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white text-lg font-semibold rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Try Chat Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 text-lg font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Learn More
                </Link>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-blue-500" />
                  <span>Clinically Validated</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-amber-500" />
                  <span>Instant Response</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative bg-white rounded-2xl shadow-2xl p-8">
                <div className="absolute -top-4 -left-4 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full p-3">
                  <Brain className="h-8 w-8 text-white" />
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-600 text-sm">You</p>
                    <p className="text-gray-900 mt-1">I've been feeling overwhelmed with work lately...</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-4">
                    <p className="text-blue-600 text-sm font-medium">MindCare AI</p>
                    <p className="text-gray-900 mt-1">I understand that work stress can feel overwhelming. Let's explore some strategies together. What aspect of work is creating the most pressure for you right now?</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Mood detected: Stressed</span>
                    <span>Confidence: 94%</span>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -z-10 top-10 -right-10 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full w-32 h-32 opacity-10"></div>
              <div className="absolute -z-10 -bottom-10 -left-10 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full w-24 h-24 opacity-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose MindCare AI?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience mental health support that combines cutting-edge AI technology 
              with evidence-based therapeutic approaches.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-blue-600 to-teal-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-gray-600">
              See how MindCare AI is helping people improve their mental wellness
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-50 p-8 rounded-xl"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join thousands of people who have found support, guidance, and hope through MindCare AI. 
              Your first conversation is just one click away.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/chat"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Start Chat Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Create Account
              </Link>
            </div>

            <div className="text-blue-100 text-sm">
              Free to try • No commitment required • Private and secure
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;