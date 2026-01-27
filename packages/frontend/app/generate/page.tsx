'use client';

import { useState, FormEvent, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Building2, 
  Quote, 
  FileText, 
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Upload,
  ArrowRight,
  Loader2,
  X,
  Check,
  Palette,
  Zap,
  Rocket,
  Camera
} from 'lucide-react';
import { generateSite, getSiteById } from '@/lib/api';
import type { GenerateSiteRequest, Site } from '@/types/site.types';

const TEMPLATES = [
  { id: 'minimal-portfolio', name: 'Minimal Portfolio', icon: Camera, gradient: 'from-slate-600 to-slate-800' },
  { id: 'modern-business', name: 'Modern Business', icon: Building2, gradient: 'from-primary-500 to-indigo-600' },
  { id: 'startup-bold', name: 'Startup Bold', icon: Rocket, gradient: 'from-secondary-500 to-pink-600' },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

function GeneratePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageLoading, setPageLoading] = useState(false);

  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [editMode, setEditMode] = useState(false);
  const [editSiteId, setEditSiteId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    businessName: '',
    tagline: '',
    about: '',
    services: '',
    email: '',
    phone: '',
    address: '',
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Get template and edit params from URL query params
  useEffect(() => {
    const template = searchParams?.get('template');
    const edit = searchParams?.get('edit');
    const regenerate = searchParams?.get('regenerate');

    if (template) {
      setSelectedTemplate(template);
    }

    if (edit) {
      setEditMode(true);
      setEditSiteId(edit);
      loadSiteForEdit(edit);
    } else if (regenerate) {
      setEditSiteId(regenerate);
      loadSiteForEdit(regenerate);
    }
  }, [searchParams]);

  const loadSiteForEdit = async (siteId: string) => {
    try {
      setPageLoading(true);
      const response = await getSiteById(siteId);
      const site: Site = response.data;

      setFormData({
        businessName: site.businessName || '',
        tagline: site.tagline || '',
        about: site.about || '',
        services: Array.isArray(site.services)
          ? (site.services as string[]).join(', ')
          : '',
        email: site.contactInfo?.email || '',
        phone: site.contactInfo?.phone || '',
        address: site.contactInfo?.address || '',
      });

      if (site.templateId) {
        setSelectedTemplate(site.templateId);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load site for editing'
      );
    } finally {
      setPageLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const servicesArray = formData.services
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      if (servicesArray.length === 0) {
        throw new Error('Please provide at least one service');
      }

      const requestData: GenerateSiteRequest = {
        businessName: formData.businessName,
        tagline: formData.tagline,
        about: formData.about,
        services: servicesArray,
        contactInfo: {
          email: formData.email,
          phone: formData.phone || undefined,
          address: formData.address || undefined,
        },
        templateId: selectedTemplate || undefined,
      };

      const response = await generateSite(requestData, logoFile || undefined);
      router.push(`/site/${response.data.siteId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate site');
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setLogoFile(e.dataTransfer.files[0]);
    }
  };

  const currentTemplate = TEMPLATES.find((t) => t.id === selectedTemplate);

  if (pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading site details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-lg py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Header */}
            <motion.div className="mb-8" variants={fadeInUp}>
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200">
                  <Sparkles className="w-4 h-4 text-primary-600" />
                  <span className="text-sm font-medium text-primary-700">
                    {editMode ? 'Edit Mode' : 'AI-Powered'}
                  </span>
                </div>
                {editSiteId && (
                  <Link
                    href={`/site/${editSiteId}`}
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </Link>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {editMode ? 'Update Your Website' : 'Create Your Website'}
              </h1>
              <p className="text-gray-600 text-lg">
                Fill in your business details and let AI do the rest
              </p>
            </motion.div>

            {error && (
              <motion.div 
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 flex items-center gap-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <X className="w-5 h-5" />
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Template Selection */}
              <motion.div variants={fadeInUp}>
                <div className="flex justify-between items-center mb-3">
                  <label className="label flex items-center gap-2">
                    <Palette className="w-4 h-4 text-gray-400" />
                    Selected Template
                  </label>
                  <Link
                    href="/templates"
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Change →
                  </Link>
                </div>
                
                {selectedTemplate && currentTemplate ? (
                  <div className={`rounded-2xl p-4 bg-gradient-to-r ${currentTemplate.gradient} text-white`}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                        <currentTemplate.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold">{currentTemplate.name}</p>
                        <p className="text-sm text-white/80">Ready to customize</p>
                      </div>
                      <Check className="w-5 h-5 ml-auto" />
                    </div>
                  </div>
                ) : (
                  <Link href="/templates" className="block">
                    <div className="rounded-2xl border-2 border-dashed border-gray-200 p-6 text-center hover:border-primary-300 hover:bg-primary-50/50 transition-all cursor-pointer">
                      <Palette className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 font-medium mb-1">No template selected</p>
                      <p className="text-sm text-gray-500">Click to choose a template</p>
                    </div>
                  </Link>
                )}
              </motion.div>

              {/* Business Name */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="businessName" className="label flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  Business Name *
                </label>
                <input
                  type="text"
                  id="businessName"
                  required
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="input"
                  placeholder="Acme Corporation"
                />
              </motion.div>

              {/* Tagline */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="tagline" className="label flex items-center gap-2">
                  <Quote className="w-4 h-4 text-gray-400" />
                  Tagline *
                </label>
                <input
                  type="text"
                  id="tagline"
                  required
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="input"
                  placeholder="Building the future, one product at a time"
                />
              </motion.div>

              {/* About */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="about" className="label flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  About Your Business *
                </label>
                <textarea
                  id="about"
                  required
                  rows={4}
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  className="textarea"
                  placeholder="We are a leading company specializing in innovative solutions..."
                />
              </motion.div>

              {/* Services */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="services" className="label flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  Services *
                </label>
                <input
                  type="text"
                  id="services"
                  required
                  value={formData.services}
                  onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                  className="input"
                  placeholder="Web Design, SEO, Digital Marketing"
                />
                <p className="text-sm text-gray-500 mt-1.5">
                  Separate multiple services with commas
                </p>
              </motion.div>

              {/* Contact Info Grid */}
              <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4" variants={fadeInUp}>
                <div>
                  <label htmlFor="email" className="label flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input"
                    placeholder="hello@acme.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="label flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </motion.div>

              {/* Address */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="address" className="label flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input"
                  placeholder="123 Main Street, San Francisco, CA 94105"
                />
              </motion.div>

              {/* Logo Upload */}
              <motion.div variants={fadeInUp}>
                <label className="label flex items-center gap-2">
                  <Upload className="w-4 h-4 text-gray-400" />
                  Logo (optional)
                </label>
                <div
                  className={`
                    relative rounded-2xl border-2 border-dashed p-8 text-center transition-all cursor-pointer
                    ${dragActive 
                      ? 'border-primary-500 bg-primary-50' 
                      : logoFile 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }
                  `}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => document.getElementById('logo')?.click()}
                >
                  <input
                    type="file"
                    id="logo"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  />
                  {logoFile ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                        <Check className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-gray-900">{logoFile.name}</p>
                        <p className="text-sm text-gray-500">{(logoFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setLogoFile(null); }}
                        className="ml-4 p-2 rounded-lg hover:bg-red-100 text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium">Drop your logo here or click to upload</p>
                      <p className="text-sm text-gray-500 mt-1">We'll extract colors from your brand</p>
                    </>
                  )}
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={fadeInUp}>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary btn-lg group relative overflow-hidden"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {editMode ? 'Updating...' : 'Generating with AI...'}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      {editMode ? 'Update Website' : 'Generate Website'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right Column - Preview/Info */}
          <motion.div
            className="hidden lg:block sticky top-24"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">What happens next?</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">AI Enhancement</h4>
                    <p className="text-gray-400 text-sm">We'll improve your content and generate compelling copy</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary-500/20 flex items-center justify-center flex-shrink-0">
                    <Palette className="w-5 h-5 text-secondary-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Color Extraction</h4>
                    <p className="text-gray-400 text-sm">Your logo colors will be used throughout the design</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-accent-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Instant Generation</h4>
                    <p className="text-gray-400 text-sm">Your website will be ready to preview in seconds</p>
                  </div>
                </div>
              </div>

              {/* Preview mockup */}
              <div className="mt-8 rounded-2xl bg-white/10 border border-white/10 overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2 bg-white/5 border-b border-white/10">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="h-4 w-1/2 bg-white/20 rounded animate-pulse" />
                  <div className="h-3 w-3/4 bg-white/10 rounded animate-pulse" />
                  <div className="h-3 w-2/3 bg-white/10 rounded animate-pulse" />
                  <div className="flex gap-2 mt-4">
                    <div className="h-8 w-20 bg-primary-500/30 rounded-lg animate-pulse" />
                    <div className="h-8 w-20 bg-white/10 rounded-lg animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    }>
      <GeneratePageContent />
    </Suspense>
  );
}
