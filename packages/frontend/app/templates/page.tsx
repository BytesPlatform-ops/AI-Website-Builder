'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { 
  Sparkles, 
  Check, 
  ArrowRight, 
  Palette, 
  Layout,
  Layers,
  Briefcase,
  Camera,
  Rocket,
  Users,
  Zap,
  Monitor,
  Crown,
  Star
} from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  features: string[];
  bestFor: string;
  gradient: string;
  icon: typeof Briefcase;
  popular?: boolean;
}

const templates: Template[] = [
  {
    id: 'premium-gsap',
    name: 'Premium Animated',
    description: 'Stunning animations, preloader effects, and scroll-triggered reveals that captivate visitors',
    features: ['GSAP Animations', 'Preloader Effects', 'Scroll Reveals', 'Premium Interactions'],
    bestFor: 'Premium Brands, Agencies, High-End Services',
    gradient: 'from-amber-500 via-orange-500 to-rose-600',
    icon: Crown,
    popular: true,
  },
  {
    id: 'minimal-portfolio',
    name: 'Minimal Portfolio',
    description: 'Clean and elegant design perfect for showcasing your creative work with style',
    features: ['Single Page Layout', 'Portfolio Grid', 'Contact Form', 'Minimalist Design'],
    bestFor: 'Freelancers, Photographers, Designers',
    gradient: 'from-slate-600 via-slate-700 to-slate-900',
    icon: Camera,
  },
  {
    id: 'modern-business',
    name: 'Modern Business',
    description: 'Professional template ideal for businesses, agencies, and consulting firms',
    features: ['Multi-Section Layout', 'Services Showcase', 'Team Section', 'Call-to-Action'],
    bestFor: 'Agencies, Consultants, SMBs',
    gradient: 'from-primary-500 via-primary-600 to-indigo-700',
    icon: Briefcase,
  },
  {
    id: 'startup-bold',
    name: 'Startup Bold',
    description: 'Dynamic and vibrant design built to capture attention and drive conversions',
    features: ['Hero Banner', 'Feature Highlights', 'Pricing Section', 'Newsletter Signup'],
    bestFor: 'Startups, SaaS, Tech Companies',
    gradient: 'from-secondary-500 via-purple-600 to-pink-600',
    icon: Rocket,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function TemplatesPage() {
  const router = useRouter();
  const [hoveredTemplate, setHoveredTemplate] = useState<string | null>(null);

  const handleSelectTemplate = (templateId: string) => {
    router.push(`/generate?template=${templateId}`);
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container-lg">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-6"
            variants={fadeInUp}
          >
            <Palette className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Professional Templates</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            variants={fadeInUp}
          >
            Choose Your Perfect
            <span className="text-gradient block mt-2">Starting Point</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Select a template that matches your vision. Customize colors, content, 
            and branding with AI assistance in the next step.
          </motion.p>
        </motion.div>

        {/* Template Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {templates.map((template) => (
            <motion.div
              key={template.id}
              variants={fadeInUp}
              onMouseEnter={() => setHoveredTemplate(template.id)}
              onMouseLeave={() => setHoveredTemplate(null)}
              className="group relative"
            >
              <div className={`
                relative bg-white rounded-3xl overflow-hidden border-2 transition-all duration-500
                ${hoveredTemplate === template.id 
                  ? 'border-primary-500 shadow-glow-lg scale-[1.02]' 
                  : 'border-gray-100 shadow-card hover:shadow-card-hover'
                }
              `}>
                {/* Popular badge */}
                {template.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-semibold shadow-lg">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Preview Area */}
                <div className={`relative h-56 bg-gradient-to-br ${template.gradient} overflow-hidden`}>
                  {/* Decorative elements */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  
                  {/* Mock browser window */}
                  <div className="absolute inset-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
                    {/* Browser chrome */}
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-white/10 border-b border-white/10">
                      <div className="w-2 h-2 rounded-full bg-white/40" />
                      <div className="w-2 h-2 rounded-full bg-white/40" />
                      <div className="w-2 h-2 rounded-full bg-white/40" />
                    </div>
                    {/* Content mockup */}
                    <div className="p-3 space-y-2">
                      <div className="h-2 w-1/2 bg-white/30 rounded" />
                      <div className="h-1.5 w-3/4 bg-white/20 rounded" />
                      <div className="h-1.5 w-2/3 bg-white/20 rounded" />
                      <div className="mt-3 flex gap-2">
                        <div className="h-6 w-16 bg-white/30 rounded" />
                        <div className="h-6 w-16 bg-white/20 rounded" />
                      </div>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <template.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {template.name}
                  </h3>
                  <p className="text-gray-600 mb-5 leading-relaxed">
                    {template.description}
                  </p>

                  {/* Best For */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Best For</span>
                    </div>
                    <p className="text-sm text-gray-700 font-medium">{template.bestFor}</p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Included</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {template.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleSelectTemplate(template.id)}
                    className={`
                      w-full py-3.5 px-6 rounded-xl font-semibold transition-all duration-300
                      flex items-center justify-center gap-2 group/btn
                      ${hoveredTemplate === template.id
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-glow'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    Use This Template
                    <ArrowRight className={`w-4 h-4 transition-transform ${hoveredTemplate === template.id ? 'translate-x-1' : ''}`} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features Banner */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">AI-Enhanced</h4>
                  <p className="text-gray-400 text-sm">Content generated and optimized by AI</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-500/20 flex items-center justify-center flex-shrink-0">
                  <Monitor className="w-6 h-6 text-secondary-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Fully Responsive</h4>
                  <p className="text-gray-400 text-sm">Looks perfect on all devices</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                  <Layout className="w-6 h-6 text-accent-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Easy Customization</h4>
                  <p className="text-gray-400 text-sm">Customize colors, fonts, and content</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skip Option */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="inline-flex flex-col items-center p-8 rounded-2xl bg-gray-50 border border-gray-100">
            <Sparkles className="w-8 h-8 text-primary-500 mb-3" />
            <p className="text-gray-700 font-medium mb-2">
              Not sure which template to choose?
            </p>
            <p className="text-sm text-gray-500 mb-4 max-w-md">
              No worries! Skip this step and we'll suggest the best template based on your business information.
            </p>
            <button
              onClick={() => router.push('/generate')}
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Continue without selecting
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
