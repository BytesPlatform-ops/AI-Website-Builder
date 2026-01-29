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
  Camera,
  Clock,
  Share2,
  ChevronDown,
  ChevronUp,
  ImageIcon,
  Plus,
  Trash2,
  LayoutGrid,
  Eye,
  EyeOff,
  Crown
} from 'lucide-react';
import { generateSite, getSiteById } from '@/lib/api';
import type { GenerateSiteRequest, Site } from '@/types/site.types';

const TEMPLATES = [
  { id: 'premium-gsap', name: 'Premium Animated', icon: Crown, gradient: 'from-amber-500 to-rose-600', premium: true },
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
    hours: '',
    // Social links
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  });
  
  // Industry selection state
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedSubIndustry, setSelectedSubIndustry] = useState<string>('');

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [sectionImages, setSectionImages] = useState<{
    hero?: File;
    about?: File;
    gallery?: File[];
  }>({});
  const [dragActive, setDragActive] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showSectionImages, setShowSectionImages] = useState(false);
  const [showSectionCustomization, setShowSectionCustomization] = useState(false);
  
  // Section visibility toggles
  const [sectionVisibility, setSectionVisibility] = useState({
    hero: true,
    about: true,
    services: true,
    features: true,
    testimonials: true,
    faq: true,
    contact: true,
  });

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
        hours: site.contactInfo?.hours || '',
        facebook: site.socialLinks?.facebook || '',
        twitter: site.socialLinks?.twitter || '',
        instagram: site.socialLinks?.instagram || '',
        linkedin: site.socialLinks?.linkedin || '',
        youtube: site.socialLinks?.youtube || '',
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

      // Build social links object (only include non-empty values)
      const socialLinks: Record<string, string> = {};
      if (formData.facebook) socialLinks.facebook = formData.facebook;
      if (formData.twitter) socialLinks.twitter = formData.twitter;
      if (formData.instagram) socialLinks.instagram = formData.instagram;
      if (formData.linkedin) socialLinks.linkedin = formData.linkedin;
      if (formData.youtube) socialLinks.youtube = formData.youtube;

      const requestData: GenerateSiteRequest = {
        businessName: formData.businessName,
        tagline: formData.tagline,
        about: formData.about,
        services: servicesArray,
        contactInfo: {
          email: formData.email,
          phone: formData.phone || undefined,
          address: formData.address || undefined,
          hours: formData.hours || undefined,
        },
        socialLinks: Object.keys(socialLinks).length > 0 ? socialLinks : undefined,
        sectionVisibility,
        templateId: selectedTemplate || undefined,
      };

      // Prepare section images if any
      const sectionImagesData = {
        hero: sectionImages.hero,
        about: sectionImages.about,
        gallery: sectionImages.gallery,
      };
      const hasSectionImages = sectionImages.hero || sectionImages.about || (sectionImages.gallery && sectionImages.gallery.length > 0);

      const response = await generateSite(
        requestData, 
        logoFile || undefined,
        hasSectionImages ? sectionImagesData : undefined
      );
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

              {/* Industry Selection */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="industry" className="label flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  Your Industry
                </label>
                <p className="text-sm text-gray-500 mb-3">
                  Help us customize the design and content for your specific industry
                </p>
                <select
                  id="industry"
                  value={selectedIndustry}
                  onChange={(e) => {
                    setSelectedIndustry(e.target.value);
                    setSelectedSubIndustry(''); // Reset sub-industry when industry changes
                  }}
                  className="input"
                >
                  <option value="">Auto-detect from description</option>
                  <option value="professional-services">Professional Services</option>
                  <option value="creative">Creative & Design</option>
                  <option value="technology">Technology & Software</option>
                  <option value="health-wellness">Health & Wellness</option>
                  <option value="food-beverage">Food & Beverage</option>
                  <option value="ecommerce">E-commerce & Retail</option>
                  <option value="education">Education & Training</option>
                  <option value="local-services">Local Services</option>
                </select>
              </motion.div>

              {/* Sub-Industry Selection */}
              {selectedIndustry && (
                <motion.div variants={fadeInUp}>
                  <label htmlFor="subIndustry" className="label flex items-center gap-2">
                    <Zap className="w-4 h-4 text-gray-400" />
                    Sub-Category (Optional)
                  </label>
                  <select
                    id="subIndustry"
                    value={selectedSubIndustry}
                    onChange={(e) => setSelectedSubIndustry(e.target.value)}
                    className="input"
                  >
                    <option value="">Choose a sub-category</option>
                    {selectedIndustry === 'professional-services' && (
                      <>
                        <option>Legal Services</option>
                        <option>Accounting & Tax</option>
                        <option>Consulting</option>
                        <option>Financial Advisory</option>
                        <option>Real Estate</option>
                        <option>Insurance</option>
                        <option>HR Consulting</option>
                        <option>Business Coaching</option>
                      </>
                    )}
                    {selectedIndustry === 'creative' && (
                      <>
                        <option>Graphic Design</option>
                        <option>Web Design</option>
                        <option>Photography</option>
                        <option>Videography</option>
                        <option>Interior Design</option>
                        <option>Fashion Design</option>
                        <option>Illustration</option>
                        <option>Animation</option>
                      </>
                    )}
                    {selectedIndustry === 'technology' && (
                      <>
                        <option>SaaS</option>
                        <option>Mobile Apps</option>
                        <option>Software Development</option>
                        <option>IT Services</option>
                        <option>Cybersecurity</option>
                        <option>Cloud Services</option>
                        <option>AI/ML Solutions</option>
                        <option>Blockchain</option>
                      </>
                    )}
                    {selectedIndustry === 'health-wellness' && (
                      <>
                        <option>Medical Practice</option>
                        <option>Dental Care</option>
                        <option>Mental Health</option>
                        <option>Fitness Training</option>
                        <option>Nutrition Coaching</option>
                        <option>Yoga & Meditation</option>
                        <option>Physical Therapy</option>
                        <option>Spa & Wellness</option>
                      </>
                    )}
                    {selectedIndustry === 'food-beverage' && (
                      <>
                        <option>Restaurant</option>
                        <option>Cafe</option>
                        <option>Bakery</option>
                        <option>Catering</option>
                        <option>Food Truck</option>
                        <option>Bar & Lounge</option>
                        <option>Personal Chef</option>
                        <option>Meal Prep Service</option>
                      </>
                    )}
                    {selectedIndustry === 'ecommerce' && (
                      <>
                        <option>Fashion</option>
                        <option>Electronics</option>
                        <option>Home & Garden</option>
                        <option>Beauty & Cosmetics</option>
                        <option>Sports & Outdoors</option>
                        <option>Handmade & Crafts</option>
                        <option>Jewelry</option>
                        <option>Books & Media</option>
                      </>
                    )}
                    {selectedIndustry === 'education' && (
                      <>
                        <option>Online Courses</option>
                        <option>Tutoring</option>
                        <option>Coaching</option>
                        <option>Language Learning</option>
                        <option>Skill Training</option>
                        <option>Test Prep</option>
                        <option>Music Lessons</option>
                        <option>Art Classes</option>
                      </>
                    )}
                    {selectedIndustry === 'local-services' && (
                      <>
                        <option>Home Repair</option>
                        <option>Cleaning Services</option>
                        <option>Landscaping</option>
                        <option>Plumbing</option>
                        <option>Electrical</option>
                        <option>HVAC</option>
                        <option>Pet Services</option>
                        <option>Event Planning</option>
                      </>
                    )}
                  </select>
                  {selectedSubIndustry && (
                    <p className="text-sm text-primary-600 mt-2 flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      {selectedSubIndustry} selected
                    </p>
                  )}
                </motion.div>
              )}

              {/* Industry Info */}
              {selectedIndustry && (
                <motion.div 
                  variants={fadeInUp}
                  className="p-4 bg-primary-50 border border-primary-200 rounded-lg"
                >
                  <p className="text-sm text-primary-700">
                    <strong>Design optimized for:</strong> {selectedIndustry.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </p>
                  <p className="text-sm text-primary-600 mt-1">
                    ✨ We'll auto-select colors, layouts, and animations specific to your industry
                  </p>
                </motion.div>
              )}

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

              {/* Business Hours */}
              <motion.div variants={fadeInUp}>
                <label htmlFor="hours" className="label flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  Business Hours
                </label>
                <input
                  type="text"
                  id="hours"
                  value={formData.hours}
                  onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                  className="input"
                  placeholder="Mon-Fri: 9AM-5PM"
                />
              </motion.div>

              {/* Advanced Options Toggle */}
              <motion.div variants={fadeInUp}>
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-gray-600"
                >
                  <span className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Social Media Links
                  </span>
                  {showAdvanced ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </motion.div>

              {/* Social Links (Collapsible) */}
              {showAdvanced && (
                <motion.div 
                  className="space-y-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="text-sm text-gray-500 mb-4">
                    Add your social media links to display them on your website footer.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="facebook" className="label text-sm">Facebook</label>
                      <input
                        type="url"
                        id="facebook"
                        value={formData.facebook}
                        onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                        className="input"
                        placeholder="https://facebook.com/yourpage"
                      />
                    </div>
                    <div>
                      <label htmlFor="twitter" className="label text-sm">Twitter / X</label>
                      <input
                        type="url"
                        id="twitter"
                        value={formData.twitter}
                        onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                        className="input"
                        placeholder="https://twitter.com/yourhandle"
                      />
                    </div>
                    <div>
                      <label htmlFor="instagram" className="label text-sm">Instagram</label>
                      <input
                        type="url"
                        id="instagram"
                        value={formData.instagram}
                        onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                        className="input"
                        placeholder="https://instagram.com/yourhandle"
                      />
                    </div>
                    <div>
                      <label htmlFor="linkedin" className="label text-sm">LinkedIn</label>
                      <input
                        type="url"
                        id="linkedin"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        className="input"
                        placeholder="https://linkedin.com/company/yourcompany"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="youtube" className="label text-sm">YouTube</label>
                      <input
                        type="url"
                        id="youtube"
                        value={formData.youtube}
                        onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
                        className="input"
                        placeholder="https://youtube.com/@yourchannel"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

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

              {/* Section Images Toggle */}
              <motion.div variants={fadeInUp}>
                <button
                  type="button"
                  onClick={() => setShowSectionImages(!showSectionImages)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-gray-600"
                >
                  <span className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Custom Section Images
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">Optional</span>
                  </span>
                  {showSectionImages ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </motion.div>

              {/* Section Images (Collapsible) */}
              {showSectionImages && (
                <motion.div 
                  className="space-y-4 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="text-sm text-gray-500 mb-4">
                    Upload your own images for different sections. If not provided, AI will select relevant stock images.
                  </p>
                  
                  {/* Hero Image */}
                  <div>
                    <label className="label text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      Hero Section Image
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        id="heroImage"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setSectionImages({ ...sectionImages, hero: file });
                        }}
                      />
                      {sectionImages.hero ? (
                        <div className="flex-1 flex items-center justify-between p-3 rounded-lg bg-white border border-gray-200">
                          <div className="flex items-center gap-2">
                            <ImageIcon className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-700 truncate max-w-[200px]">{sectionImages.hero.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSectionImages({ ...sectionImages, hero: undefined })}
                            className="p-1.5 rounded-md hover:bg-red-50 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => document.getElementById('heroImage')?.click()}
                          className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all text-gray-500 text-sm"
                        >
                          <Plus className="w-4 h-4" />
                          Add Hero Image
                        </button>
                      )}
                    </div>
                  </div>

                  {/* About Image */}
                  <div>
                    <label className="label text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary-500"></span>
                      About Section Image
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        id="aboutImage"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setSectionImages({ ...sectionImages, about: file });
                        }}
                      />
                      {sectionImages.about ? (
                        <div className="flex-1 flex items-center justify-between p-3 rounded-lg bg-white border border-gray-200">
                          <div className="flex items-center gap-2">
                            <ImageIcon className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-700 truncate max-w-[200px]">{sectionImages.about.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSectionImages({ ...sectionImages, about: undefined })}
                            className="p-1.5 rounded-md hover:bg-red-50 text-red-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => document.getElementById('aboutImage')?.click()}
                          className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all text-gray-500 text-sm"
                        >
                          <Plus className="w-4 h-4" />
                          Add About Image
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Gallery Images */}
                  <div>
                    <label className="label text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent-500"></span>
                      Gallery Images
                      <span className="text-xs text-gray-400">(Up to 6)</span>
                    </label>
                    <input
                      type="file"
                      id="galleryImages"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []).slice(0, 6);
                        if (files.length > 0) setSectionImages({ ...sectionImages, gallery: files });
                      }}
                    />
                    {sectionImages.gallery && sectionImages.gallery.length > 0 ? (
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                          {sectionImages.gallery.map((file, index) => (
                            <div key={index} className="flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-gray-200 text-xs">
                              <ImageIcon className="w-3 h-3 text-green-500" />
                              <span className="truncate max-w-[100px]">{file.name}</span>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setSectionImages({ ...sectionImages, gallery: undefined })}
                          className="text-sm text-red-500 hover:text-red-600"
                        >
                          Remove all
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => document.getElementById('galleryImages')?.click()}
                        className="w-full flex items-center justify-center gap-2 p-3 rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all text-gray-500 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add Gallery Images
                      </button>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Section Customization Toggle */}
              <motion.div variants={fadeInUp}>
                <button
                  type="button"
                  onClick={() => setShowSectionCustomization(!showSectionCustomization)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors text-gray-600"
                >
                  <span className="flex items-center gap-2">
                    <LayoutGrid className="w-4 h-4" />
                    Section Visibility
                    <span className="text-xs bg-secondary-100 text-secondary-700 px-2 py-0.5 rounded-full">Optional</span>
                  </span>
                  {showSectionCustomization ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
              </motion.div>

              {/* Section Customization (Collapsible) */}
              {showSectionCustomization && (
                <motion.div 
                  className="space-y-3 p-4 rounded-xl bg-gray-50 border border-gray-100"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className="text-sm text-gray-500 mb-4">
                    Toggle sections on/off to customize your website layout.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(sectionVisibility).map(([section, visible]) => (
                      <button
                        key={section}
                        type="button"
                        onClick={() => setSectionVisibility({ 
                          ...sectionVisibility, 
                          [section]: !visible 
                        })}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                          visible 
                            ? 'bg-white border-primary-200 text-gray-700' 
                            : 'bg-gray-100 border-gray-200 text-gray-400'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-medium capitalize">
                          {section}
                        </span>
                        {visible ? (
                          <Eye className="w-4 h-4 text-primary-500" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-400 mt-2">
                    {Object.values(sectionVisibility).filter(Boolean).length} of {Object.keys(sectionVisibility).length} sections enabled
                  </p>
                </motion.div>
              )}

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
