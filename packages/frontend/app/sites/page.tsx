'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Globe, 
  Clock, 
  CheckCircle2, 
  Loader2,
  Layout,
  Briefcase,
  Calendar,
  ArrowRight,
  FolderOpen
} from 'lucide-react';
import { listSites } from '@/lib/api';
import type { Site } from '@/types/site.types';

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

export default function SitesPage() {
  const [sites, setSites] = useState<Site[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSites() {
      try {
        setLoading(true);
        const response = await listSites();
        setSites(response.data.sites);
        setTotal(response.data.total);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load sites');
      } finally {
        setLoading(false);
      }
    }

    fetchSites();
  }, []);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your sites...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <FolderOpen className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-red-900 mb-2">Error Loading Sites</h2>
          <p className="text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-lg">
        {/* Header */}
        <motion.div 
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">My Websites</h1>
            <p className="text-gray-600">
              {total} {total === 1 ? 'website' : 'websites'} in your collection
            </p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Link
              href="/templates"
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              Create New Website
            </Link>
          </motion.div>
        </motion.div>

        {/* Empty State */}
        {sites.length === 0 ? (
          <motion.div 
            className="max-w-md mx-auto text-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center mx-auto mb-6">
              <Layout className="w-12 h-12 text-primary-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No websites yet</h3>
            <p className="text-gray-600 mb-8">
              Get started by creating your first AI-powered website. It only takes a few seconds!
            </p>
            <Link
              href="/templates"
              className="btn-primary btn-lg"
            >
              <Plus className="w-5 h-5" />
              Create Your First Website
            </Link>
          </motion.div>
        ) : (
          /* Sites Grid */
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {sites.map((site) => {
              const statusConfig = getStatusConfig(site.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <motion.div key={site.id} variants={fadeInUp}>
                  <Link
                    href={`/site/${site.id}`}
                    className="group block card-interactive p-0 overflow-hidden"
                  >
                    {/* Preview Header */}
                    <div className="h-32 bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 relative overflow-hidden">
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                      <div className="absolute inset-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                        <div className="flex items-center gap-1 px-3 py-1.5 border-b border-white/10">
                          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        </div>
                      </div>
                      
                      {/* Status Badge */}
                      <div className="absolute top-3 right-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig.label}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                        {site.businessName}
                      </h3>

                      {site.tagline && (
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {site.tagline}
                        </p>
                      )}

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Layout className="w-3.5 h-3.5" />
                          <span className="capitalize">{site.templateId?.replace(/-/g, ' ')}</span>
                        </div>
                        {site.services && site.services.length > 0 && (
                          <div className="flex items-center gap-1.5 text-gray-500">
                            <Briefcase className="w-3.5 h-3.5" />
                            <span>{site.services.length} services</span>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(site.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="flex items-center gap-1 text-primary-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          View
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}

            {/* Create New Card */}
            <motion.div variants={fadeInUp}>
              <Link
                href="/templates"
                className="group flex flex-col items-center justify-center h-full min-h-[280px] rounded-2xl border-2 border-dashed border-gray-200 hover:border-primary-300 hover:bg-primary-50/50 transition-all"
              >
                <div className="w-16 h-16 rounded-2xl bg-gray-100 group-hover:bg-primary-100 flex items-center justify-center mb-4 transition-colors">
                  <Plus className="w-8 h-8 text-gray-400 group-hover:text-primary-600 transition-colors" />
                </div>
                <p className="text-gray-600 group-hover:text-primary-700 font-medium transition-colors">
                  Create New Website
                </p>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
