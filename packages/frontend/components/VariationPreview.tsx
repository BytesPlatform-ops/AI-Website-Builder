/**
 * Variation Preview Component - Phase 1b
 * Shows 3 different design variations for user selection
 */

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Palette,
  Zap,
  MessageSquare,
} from 'lucide-react';

export interface VariationOption {
  id: string;
  voice: 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual';
  headline: string;
  subheadline: string;
  description: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  preview: {
    heroImage: string;
    features: string[];
  };
}

interface VariationPreviewProps {
  variations: VariationOption[];
  onSelect: (variationId: string) => void;
  isLoading?: boolean;
}

const voiceIcons: Record<string, React.ComponentType<any>> = {
  professional: () => <Zap className="w-5 h-5" />,
  friendly: () => <MessageSquare className="w-5 h-5" />,
  bold: () => <Zap className="w-5 h-5" />,
  luxury: () => <Palette className="w-5 h-5" />,
  casual: () => <MessageSquare className="w-5 h-5" />,
};

const voiceDescriptions: Record<string, string> = {
  professional:
    'Trust-focused, credible, and professional. Perfect for B2B services.',
  friendly:
    'Warm, approachable, and personable. Great for building connections.',
  bold:
    'Confident, powerful, and action-oriented. Stands out in the market.',
  luxury:
    'Elegant, refined, and exclusive. Premium positioning.',
  casual:
    'Conversational, fun, and relatable. Modern and engaging.',
};

export function VariationPreview({
  variations,
  onSelect,
  isLoading,
}: VariationPreviewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onSelect(id);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">
          Choose Your Design Style
        </h2>
        <p className="text-lg text-slate-600">
          Pick the version that best matches your brand personality
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {variations.map((variation, index) => (
          <motion.div
            key={variation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setHoveredId(variation.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => handleSelect(variation.id)}
            className={`relative group cursor-pointer transition-all duration-300 ${
              selectedId === variation.id ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            {/* Card Container */}
            <div
              className={`h-full rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${
                hoveredId === variation.id
                  ? 'shadow-2xl -translate-y-2'
                  : ''
              } ${
                selectedId === variation.id
                  ? 'ring-2 ring-blue-500'
                  : ''
              }`}
            >
              {/* Color Preview */}
              <div
                className="h-32 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${variation.colorScheme.primary} 0%, ${variation.colorScheme.secondary} 100%)`,
                  opacity: hoveredId === variation.id ? 0.9 : 1,
                }}
              />

              {/* Content */}
              <div className="bg-white p-6 space-y-4">
                {/* Voice Badge */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: variation.colorScheme.accent }}
                  />
                  <span className="text-sm font-semibold text-slate-900 capitalize">
                    {variation.voice} Tone
                  </span>
                </div>

                {/* Headline */}
                <div className="space-y-2">
                  <h3
                    className="font-bold text-lg transition-colors duration-300"
                    style={{
                      color:
                        hoveredId === variation.id
                          ? variation.colorScheme.primary
                          : '#1e293b',
                    }}
                  >
                    {variation.headline.substring(0, 50)}...
                  </h3>
                  <p className="text-sm text-slate-600">
                    {variation.subheadline.substring(0, 60)}...
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-700 font-medium">
                  {variation.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {variation.preview.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Selection Indicator */}
                <div className="pt-4 border-t border-slate-200">
                  {selectedId === variation.id ? (
                    <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                      <Check className="w-5 h-5" />
                      Selected
                    </div>
                  ) : (
                    <button
                      className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg font-medium transition-all duration-300 hover:bg-blue-700 flex items-center justify-center gap-2 text-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(variation.id);
                      }}
                      disabled={isLoading}
                    >
                      Choose This Style
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Hover Label */}
            {hoveredId === variation.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg"
              >
                <Palette
                  className="w-5 h-5"
                  style={{ color: variation.colorScheme.accent }}
                />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Voice Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-50 rounded-xl p-6 space-y-4"
      >
        <h3 className="font-bold text-slate-900">Understanding Voice Styles</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(voiceDescriptions).map(([voice, description]) => (
            <div
              key={voice}
              className="p-3 bg-white rounded-lg border border-slate-200"
            >
              <p className="font-semibold text-slate-900 capitalize mb-1">
                {voice}
              </p>
              <p className="text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
