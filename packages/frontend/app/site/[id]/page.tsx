'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Edit3, 
  RefreshCw, 
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Palette,
  Tag,
  FileText,
  Briefcase,
  Loader2,
  CheckCircle2,
  Clock,
  Globe,
  Maximize2,
  Monitor
} from 'lucide-react';
import { getSiteById, API_BASE_URL } from '@/lib/api';
import type { Site } from '@/types/site.types';
import Link from 'next/link';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function SitePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [site, setSite] = useState<Site | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    async function fetchSite() {
      try {
        setLoading(true);
        const response = await getSiteById(id);
        setSite(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load site');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchSite();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your website...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div 
          className="max-w-md w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-xl font-bold text-red-900 mb-2">Error Loading Site</h2>
            <p className="text-red-700 mb-6">{error}</p>
            <Link href="/sites" className="btn-primary">
              <ArrowLeft className="w-4 h-4" />
              Back to Sites
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Site not found</p>
      </div>
    );
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'generated':
        return { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100', label: 'Generated' };
      case 'deploying':
        return { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100', label: 'Deploying' };
      case 'deployed':
        return { icon: Globe, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Live' };
      default:
        return { icon: Clock, color: 'text-gray-600', bg: 'bg-gray-100', label: status };
    }
  };

  const statusConfig = getStatusConfig(site.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className={`min-h-screen ${isFullscreen ? 'pt-0' : 'pt-20'}`}>
      {/* Fullscreen Preview */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={() => setIsFullscreen(false)}
              className="btn-secondary"
            >
              Exit Fullscreen
            </button>
          </div>
          <iframe
            src={`${API_BASE_URL}/preview/${id}`}
            title="Site Preview"
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
          />
        </div>
      )}

      {/* Normal View */}
      {!isFullscreen && (
        <>
          {/* Header Bar */}
          <motion.div 
            className="sticky top-16 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-200"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="container-lg py-4">
              <div className="flex items-center justify-between gap-4">
                {/* Left - Back & Title */}
                <div className="flex items-center gap-4 min-w-0">
                  <Link 
                    href="/sites" 
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0"
                  >
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                  </Link>
                  <div className="min-w-0">
                    <h1 className="text-xl font-bold text-gray-900 truncate">
                      {site.businessName}
                    </h1>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(site.createdAt).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right - Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/generate?edit=${id}`}
                    className="btn-secondary hidden sm:inline-flex"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </Link>
                  <button
                    onClick={() => router.push(`/generate?regenerate=${id}`)}
                    className="btn-secondary hidden sm:inline-flex"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>
                  {site.deploymentUrl && (
                    <a
                      href={site.deploymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="container-lg py-8">
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Preview Section - Takes 3 columns */}
              <motion.div 
                className="xl:col-span-3"
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
              >
                <div className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden">
                  {/* Preview Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                      </div>
                      <div className="hidden sm:block px-4 py-1.5 bg-white rounded-lg border border-gray-200 text-sm text-gray-500">
                        preview/{site.businessName?.toLowerCase().replace(/\s+/g, '-')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsFullscreen(true)}
                        className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                        title="Fullscreen"
                      >
                        <Maximize2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <a
                        href={`${API_BASE_URL}/preview/${id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                        title="Open in new tab"
                      >
                        <ExternalLink className="w-4 h-4 text-gray-600" />
                      </a>
                    </div>
                  </div>
                  
                  {/* Preview Frame */}
                  <div className="relative bg-gray-100">
                    {site.folderPath ? (
                      <iframe
                        src={`${API_BASE_URL}/preview/${id}`}
                        title="Site Preview"
                        className="w-full h-[700px] border-none"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                      />
                    ) : (
                      <div className="h-96 flex items-center justify-center">
                        <div className="text-center">
                          <Monitor className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <p className="text-lg font-medium text-gray-600 mb-2">
                            No preview available
                          </p>
                          <p className="text-sm text-gray-500 mb-4">
                            The website hasn't been generated yet.
                          </p>
                          <Link href={`/generate?regenerate=${id}`} className="btn-primary">
                            Generate Now
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Information Sidebar */}
              <motion.div 
                className="space-y-6"
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ delay: 0.1 }}
              >
                {/* Basic Info */}
                <div className="card p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    Information
                  </h3>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Template
                      </dt>
                      <dd className="flex items-center gap-2">
                        <Palette className="w-4 h-4 text-primary-500" />
                        <span className="text-gray-900 font-medium capitalize">
                          {site.templateId?.replace(/-/g, ' ')}
                        </span>
                      </dd>
                    </div>
                    {site.tagline && (
                      <div>
                        <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                          Tagline
                        </dt>
                        <dd className="text-gray-700 text-sm italic">"{site.tagline}"</dd>
                      </div>
                    )}
                    {site.about && (
                      <div>
                        <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                          About
                        </dt>
                        <dd className="text-gray-700 text-sm line-clamp-3">{site.about}</dd>
                      </div>
                    )}
                    {site.services && Array.isArray(site.services) && (
                      <div>
                        <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                          Services
                        </dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {(site.services as string[]).map((service, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-lg"
                            >
                              <Briefcase className="w-3 h-3" />
                              {service}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Contact Info */}
                {site.contactInfo && (
                  <div className="card p-6">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      Contact
                    </h3>
                    <dl className="space-y-3">
                      {site.contactInfo.email && (
                        <div className="flex items-start gap-3">
                          <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <a
                            href={`mailto:${site.contactInfo.email}`}
                            className="text-primary-600 hover:text-primary-700 text-sm break-all"
                          >
                            {site.contactInfo.email}
                          </a>
                        </div>
                      )}
                      {site.contactInfo.phone && (
                        <div className="flex items-start gap-3">
                          <Phone className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{site.contactInfo.phone}</span>
                        </div>
                      )}
                      {site.contactInfo.address && (
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{site.contactInfo.address}</span>
                        </div>
                      )}
                    </dl>
                  </div>
                )}

                {/* Theme Colors */}
                {site.theme && (
                  <div className="card p-6">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Palette className="w-4 h-4 text-gray-400" />
                      Brand Colors
                    </h3>
                    <div className="space-y-3">
                      {(site.theme as any).primaryColor && (
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl shadow-inner border border-gray-200"
                            style={{ backgroundColor: (site.theme as any).primaryColor }}
                          />
                          <div>
                            <p className="text-xs font-medium text-gray-500">Primary</p>
                            <p className="text-sm font-mono text-gray-700">
                              {(site.theme as any).primaryColor}
                            </p>
                          </div>
                        </div>
                      )}
                      {(site.theme as any).secondaryColor && (
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl shadow-inner border border-gray-200"
                            style={{ backgroundColor: (site.theme as any).secondaryColor }}
                          />
                          <div>
                            <p className="text-xs font-medium text-gray-500">Secondary</p>
                            <p className="text-sm font-mono text-gray-700">
                              {(site.theme as any).secondaryColor}
                            </p>
                          </div>
                        </div>
                      )}
                      {(site.theme as any).accentColor && (
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl shadow-inner border border-gray-200"
                            style={{ backgroundColor: (site.theme as any).accentColor }}
                          />
                          <div>
                            <p className="text-xs font-medium text-gray-500">Accent</p>
                            <p className="text-sm font-mono text-gray-700">
                              {(site.theme as any).accentColor}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Deployment Status */}
                {site.deploymentUrl && (
                  <div className="card p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-green-900">Deployed</h3>
                        <p className="text-sm text-green-700">Your site is live!</p>
                      </div>
                    </div>
                    <a
                      href={site.deploymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-800 break-all"
                    >
                      <Globe className="w-4 h-4 flex-shrink-0" />
                      {site.deploymentUrl}
                    </a>
                  </div>
                )}

                {/* Mobile Actions */}
                <div className="sm:hidden space-y-2">
                  <Link
                    href={`/generate?edit=${id}`}
                    className="btn-secondary w-full justify-center"
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Site Info
                  </Link>
                  <button
                    onClick={() => router.push(`/generate?regenerate=${id}`)}
                    className="btn-outline w-full justify-center"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Regenerate
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
