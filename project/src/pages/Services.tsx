import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Brain, 
  TrendingUp, 
  Activity, 
  Globe,
  Users,
  Calendar,
  Headphones,
  Play,
  CheckCircle,
  Star,
  Zap,
  Shield,
  Clock,
  Award
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: MessageCircle,
      title: 'AI Chat Therapy',
      subtitle: 'Wellness chat & crisis support',
      description: 'Engage in natural conversations with our AI trained on therapeutic techniques. Available 24/7 for both general wellness support and crisis intervention.',
      features: [
        'Real-time emotional analysis',
        'Crisis detection and escalation',
        'Personalized conversation style',
        'Multi-language support',
        'Session summaries and insights'
      ],
      pricing: 'Free tier available'
    },
    {
      icon: Brain,
      title: 'CBT Exercises',
      subtitle: 'Guided cognitive behavioral therapy',
      description: 'Evidence-based CBT exercises and techniques personalized to your specific challenges and goals.',
      features: [
        'Thought record exercises',
        'Behavioral activation plans',
        'Cognitive restructuring tools',
        'Homework assignments',
        'Progress tracking'
      ],
      pricing: '$19/month'
    },
    {
      icon: Headphones,
      title: 'Guided Meditation',
      subtitle: 'Mindfulness & relaxation',
      description: 'AI-curated meditation sessions tailored to your current emotional state and preferences.',
      features: [
        'Personalized meditation plans',
        'Breathing exercises',
        'Progressive muscle relaxation',
        'Sleep stories',
        'Ambient soundscapes'
      ],
      pricing: 'Included in all plans'
    },
    {
      icon: TrendingUp,
      title: 'Mood Tracking & Analytics',
      subtitle: 'Interactive insights & progress',
      description: 'Comprehensive mood tracking with AI-powered insights, visual analytics, and achievement systems.',
      features: [
        'Daily mood check-ins',
        'Trend visualization',
        'Trigger identification',
        'Streak tracking',
        'Achievement badges'
      ],
      pricing: '$9/month'
    },
    {
      icon: Activity,
      title: 'Wearables Integration',
      subtitle: 'Holistic health monitoring',
      description: 'Connect your fitness trackers and smartwatches for comprehensive mental and physical health insights.',
      features: [
        'Sleep pattern analysis',
        'Heart rate variability',
        'Activity correlation',
        'Stress detection',
        'Wellness recommendations'
      ],
      pricing: '$29/month'
    },
    {
      icon: Globe,
      title: 'API for Institutions',
      subtitle: 'Enterprise mental health solutions',
      description: 'Integrate MindCare AI into your healthcare system, educational institution, or workplace wellness program.',
      features: [
        'White-label solutions',
        'Custom integrations',
        'Analytics dashboard',
        'Multi-tenant architecture',
        'HIPAA-compliant infrastructure'
      ],
      pricing: 'Contact for pricing'
    }
  ];

  const plans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for getting started with AI mental health support',
      features: [
        '10 AI chat sessions per month',
        'Basic mood tracking',
        'Guided meditation library',
        'Crisis support access',
        'Mobile app access'
      ],
      cta: 'Start Free',
      popular: false
    },
    {
      name: 'Premium',
      price: '$19',
      period: '/month',
      description: 'Complete mental wellness toolkit with advanced features',
      features: [
        'Unlimited AI chat sessions',
        'Advanced mood analytics',
        'CBT exercise library',
        'Personalized meditation',
        'Wearables integration',
        'Priority support'
      ],
      cta: 'Start Premium',
      popular: true
    },
    {
      name: 'Professional',
      price: '$49',
      period: '/month',
      description: 'For healthcare professionals and organizations',
      features: [
        'Everything in Premium',
        'Client management dashboard',
        'Treatment planning tools',
        'Compliance reporting',
        'API access',
        'White-label options'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  const integrations = [
    { name: 'Apple Health', logo: '🍎' },
    { name: 'Google Fit', logo: '📱' },
    { name: 'Fitbit', logo: '⌚' },
    { name: 'Garmin', logo: '🏃' },
    { name: 'Oura Ring', logo: '💍' },
    { name: 'Samsung Health', logo: '📲' }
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
              Comprehensive Mental Health
              <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                {' '}Services & Solutions
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              From AI-powered chat therapy to advanced analytics, our platform provides 
              everything you need for better mental wellness.
            </p>
            
            <div className="flex justify-center items-center space-x-8 mb-8">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-blue-500" />
                <span className="text-sm text-gray-600">24/7 Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-amber-500" />
                <span className="text-sm text-gray-600">Clinically Validated</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive mental health support powered by AI and validated by clinical expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-3 rounded-xl group-hover:scale-110 transition-transform">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-blue-600 font-medium mb-4">{service.subtitle}</p>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-lg font-semibold text-blue-600">{service.pricing}</span>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm hover:underline">
                        Learn More →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible pricing options to fit your mental health journey and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative bg-white rounded-2xl p-8 ${
                  plan.popular 
                    ? 'border-2 border-blue-500 shadow-xl' 
                    : 'border border-gray-200 shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    {plan.period && <span className="text-gray-600">{plan.period}</span>}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Partners */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Seamless Integrations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect your favorite health and wellness apps for a complete picture of your wellbeing.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{integration.logo}</div>
                <h3 className="font-medium text-gray-900">{integration.name}</h3>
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
              Ready to Transform Your Mental Health Journey?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Start with our free plan today and experience the power of AI-driven mental health support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <Play className="inline-block mr-2 h-5 w-5" />
                Try Free Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
                Contact Sales
              </button>
            </div>

            <div className="text-blue-100 text-sm">
              No credit card required • Cancel anytime • HIPAA compliant
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;