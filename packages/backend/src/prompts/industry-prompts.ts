/**
 * Industry-Expert Prompt Templates for AI Content Generation
 * Phase 1b: Multi-option generation with brand voice customization
 */

export type BrandVoice = 'professional' | 'friendly' | 'bold' | 'luxury' | 'casual';

export interface PromptConfig {
  industry: string;
  businessName: string;
  businessDescription: string;
  voice: BrandVoice;
  variantIndex: number; // 0, 1, or 2 for three different outputs
}

export interface PromptOutput {
  heroHeadline: string;
  heroSubheading: string;
  heroCallToAction: string;
  servicesIntro: string;
  aboutHeadline: string;
  aboutDescription: string;
  valueProposition: string;
  contactHeadline: string;
  contactDescription: string;
  footerTagline: string;
}

// Voice-specific tone definitions
const VOICE_TONES: Record<BrandVoice, string> = {
  professional:
    'Use formal, corporate language. Emphasize expertise, credibility, and trust. Include industry-specific terminology. Focus on ROI and business value.',
  friendly:
    'Use warm, approachable language. Be conversational and relatable. Include personal touches. Create connection with audience. Use "you" and "we".',
  bold:
    'Use strong, confident language. Make bold claims about capabilities. Use power words and action verbs. Create urgency and excitement. Be direct and commanding.',
  luxury:
    'Use elegant, refined language. Emphasize exclusivity and premium quality. Create aspirational tone. Use sophisticated vocabulary. Focus on elegance and prestige.',
  casual:
    'Use conversational, relaxed language. Be fun and engaging. Use lighter tone and humor where appropriate. Sound like a knowledgeable friend. Avoid jargon.',
};

// Industry-specific expertise descriptions
const INDUSTRY_EXPERTISE: Record<string, string> = {
  'professional-services':
    'Expert in conveying trust, credibility, experience, and professional standards. Emphasize years of practice, certifications, client success stories, and specialized expertise.',
  creative:
    'Expert in showcasing creativity, innovation, visual excellence, and artistic vision. Emphasize portfolio quality, unique perspective, and transformative capabilities.',
  technology:
    'Expert in highlighting innovation, technical excellence, scalability, and forward-thinking solutions. Emphasize cutting-edge technology, team expertise, and product superiority.',
  'health-wellness':
    'Expert in building trust around health, wellness, safety, and results. Emphasize qualifications, holistic approach, client testimonials, and measurable health outcomes.',
  'food-beverage':
    'Expert in creating appetite appeal, highlighting quality ingredients, culinary excellence, and unique dining experiences. Emphasize flavor, atmosphere, and memorable moments.',
  ecommerce:
    'Expert in driving conversions, highlighting product quality, variety, value, and shopping experience. Emphasize selection, customer satisfaction, and exclusive deals.',
  education:
    'Expert in showcasing learning excellence, transformation, qualified instructors, and proven results. Emphasize student success, innovative teaching, and career outcomes.',
  'local-services':
    'Expert in building local trust and convenience. Emphasize reliability, responsiveness, quality workmanship, and community connections.',
};

// Sub-industry specific angles
const SUB_INDUSTRY_ANGLES: Record<string, Record<string, string>> = {
  'professional-services': {
    Legal: 'Emphasize legal expertise, protection, and navigation through complex systems.',
    Accounting: 'Emphasize financial management, tax optimization, and business growth.',
    Consulting: 'Emphasize strategic thinking, business transformation, and expert guidance.',
    Finance: 'Emphasize wealth building, investment success, and financial security.',
    'Real Estate': 'Emphasize property expertise, market knowledge, and dream homes.',
    Insurance: 'Emphasize protection, peace of mind, and comprehensive coverage.',
    HR: 'Emphasize people management, company culture, and talent optimization.',
    Coaching: 'Emphasize transformation, personal growth, and achievement of goals.',
  },
  creative: {
    'Graphic Design': 'Emphasize visual impact, brand identity, and design excellence.',
    'Web Design': 'Emphasize digital excellence, user experience, and online presence.',
    Photography: 'Emphasize capturing moments, artistic vision, and timeless memories.',
    Videography: 'Emphasize visual storytelling, cinematic quality, and powerful narratives.',
    'Interior Design': 'Emphasize space transformation, aesthetic excellence, and functional beauty.',
    Fashion: 'Emphasize style, elegance, and trendsetting designs.',
    Illustration: 'Emphasize artistic expression, unique style, and visual storytelling.',
    Animation: 'Emphasize motion, creativity, and bringing ideas to life.',
  },
  technology: {
    SaaS: 'Emphasize automation, efficiency, scalability, and software solutions.',
    'Mobile Apps': 'Emphasize mobile-first innovation, user experience, and app solutions.',
    'Software Dev': 'Emphasize custom solutions, technical excellence, and business impact.',
    'IT Services': 'Emphasize reliability, security, technical support, and infrastructure.',
    Cybersecurity: 'Emphasize protection, threat detection, and data security.',
    Cloud: 'Emphasize scalability, accessibility, and cloud infrastructure.',
    'AI/ML': 'Emphasize artificial intelligence, machine learning, and intelligent solutions.',
    Blockchain: 'Emphasize decentralization, security, and blockchain technology.',
  },
  'health-wellness': {
    Medical: 'Emphasize medical expertise, patient care, and health outcomes.',
    Dental: 'Emphasize dental excellence, preventive care, and bright smiles.',
    'Mental Health': 'Emphasize emotional well-being, therapy, and mental health support.',
    Fitness: 'Emphasize physical transformation, strength, and fitness goals.',
    Nutrition: 'Emphasize healthy eating, nutrition expertise, and wellness.',
    Yoga: 'Emphasize mindfulness, flexibility, and holistic wellness.',
    'Physical Therapy': 'Emphasize recovery, rehabilitation, and movement.',
    Spa: 'Emphasize relaxation, rejuvenation, and self-care.',
  },
  'food-beverage': {
    Restaurant: 'Emphasize culinary excellence, ambiance, and unforgettable dining.',
    Cafe: 'Emphasize quality coffee, cozy atmosphere, and community.',
    Bakery: 'Emphasize fresh baked goods, artisanal quality, and delicious flavors.',
    Catering: 'Emphasize event excellence, customization, and memorable meals.',
    'Food Truck': 'Emphasize street food excellence, quick service, and flavorful variety.',
    Bar: 'Emphasize craft beverages, vibrant atmosphere, and social experience.',
    'Personal Chef': 'Emphasize personalized menus, culinary expertise, and luxury dining.',
    'Meal Prep': 'Emphasize convenient nutrition, health goals, and fresh meals.',
  },
  ecommerce: {
    Fashion: 'Emphasize style trends, quality clothing, and fashion expertise.',
    Electronics: 'Emphasize cutting-edge products, competitive prices, and tech excellence.',
    Home: 'Emphasize home improvement, quality furnishings, and interior solutions.',
    Beauty: 'Emphasize beauty products, skincare expertise, and aesthetic transformation.',
    Sports: 'Emphasize athletic excellence, sports equipment, and active lifestyle.',
    Handmade: 'Emphasize artisanal quality, uniqueness, and craft excellence.',
    Jewelry: 'Emphasize jewelry design, precious materials, and elegance.',
    Books: 'Emphasize literary excellence, vast selection, and reading pleasure.',
  },
  education: {
    'Online Courses': 'Emphasize flexible learning, expert instruction, and skill building.',
    Tutoring: 'Emphasize personalized learning, academic success, and student growth.',
    Coaching: 'Emphasize skill development, mentorship, and performance improvement.',
    Language: 'Emphasize language fluency, cultural understanding, and communication.',
    'Skill Training': 'Emphasize professional skills, career advancement, and job readiness.',
    'Test Prep': 'Emphasize test success, strategic preparation, and score improvement.',
    Music: 'Emphasize musical excellence, instrument mastery, and artistic expression.',
    Art: 'Emphasize artistic development, creative expression, and visual skills.',
  },
  'local-services': {
    'Home Repair': 'Emphasize reliable service, quality repairs, and property care.',
    Cleaning: 'Emphasize spotless results, reliable service, and pristine spaces.',
    Landscaping: 'Emphasize outdoor beauty, maintenance excellence, and curb appeal.',
    Plumbing: 'Emphasize expert service, quick response, and leak prevention.',
    Electrical: 'Emphasize safe installation, reliable service, and compliance.',
    HVAC: 'Emphasize comfort control, energy efficiency, and climate expertise.',
    'Pet Services': 'Emphasize pet care, grooming excellence, and animal comfort.',
    'Event Planning': 'Emphasize flawless execution, memorable events, and celebration expertise.',
  },
};

/**
 * Generate industry-expert prompts for AI content generation
 * Returns 3 different variations for user to choose from
 */
export function generateIndustryPrompts(config: PromptConfig): PromptOutput {
  const voiceTone = VOICE_TONES[config.voice];
  const industryExpertise = INDUSTRY_EXPERTISE[config.industry] || INDUSTRY_EXPERTISE['professional-services'];
  const subIndustryAngle = SUB_INDUSTRY_ANGLES[config.industry]?.['Generic'] || '';

  const basePrompt = `You are an expert website copywriter specializing in ${config.industry} businesses.

${industryExpertise}

${voiceTone}

Writing for: ${config.businessName}
Description: ${config.businessDescription}

Generate compelling, conversion-focused website copy that resonates with the target audience.`;

  // Generate 3 different variations based on variantIndex
  switch (config.variantIndex) {
    case 0:
      return generateVariantZero(config, basePrompt);
    case 1:
      return generateVariantOne(config, basePrompt);
    case 2:
      return generateVariantTwo(config, basePrompt);
    default:
      return generateVariantZero(config, basePrompt);
  }
}

/**
 * Variant 0: Feature-focused, emphasizes capabilities and solutions
 */
function generateVariantZero(config: PromptConfig, basePrompt: string): PromptOutput {
  const businessName = config.businessName;
  const industry = config.industry;

  const heroVariations: Record<BrandVoice, { headline: string; subheading: string; cta: string }> = {
    professional: {
      headline: `${businessName}: Professional Excellence in ${industry}`,
      subheading:
        'Trusted expertise you can rely on. Delivering measurable results for discerning clients.',
      cta: 'Explore Our Services',
    },
    friendly: {
      headline: `Welcome to ${businessName}!`,
      subheading: "We are here to help you succeed. Let us work together.",
      cta: 'Get Started Today',
    },
    bold: {
      headline: `${businessName} Dominates ${industry}`,
      subheading:
        'Revolutionary approach. Unmatched results. Industry leadership starts here.',
      cta: 'Join the Winners',
    },
    luxury: {
      headline: `The Art of ${industry} Excellence`,
      subheading: 'Curated expertise for the discerning client. Exceptional results guaranteed.',
      cta: 'Request a Consultation',
    },
    casual: {
      headline: `Meet ${businessName}`,
      subheading: 'Making ${industry} easy, enjoyable, and awesome.',
      cta: 'See What We Do',
    },
  };

  const voice = config.voice;
  const heroTexts = heroVariations[voice];

  return {
    heroHeadline: heroTexts.headline,
    heroSubheading: heroTexts.subheading,
    heroCallToAction: heroTexts.cta,
    servicesIntro: generateServicesIntro(config, 0),
    aboutHeadline: generateAboutHeadline(config, 0),
    aboutDescription: generateAboutDescription(config, 0),
    valueProposition: generateValueProposition(config, 0),
    contactHeadline: generateContactHeadline(config, 0),
    contactDescription: generateContactDescription(config, 0),
    footerTagline: generateFooterTagline(config, 0),
  };
}

/**
 * Variant 1: Value-focused, emphasizes benefits and outcomes
 */
function generateVariantOne(config: PromptConfig, basePrompt: string): PromptOutput {
  const businessName = config.businessName;

  const heroVariations: Record<BrandVoice, { headline: string; subheading: string; cta: string }> = {
    professional: {
      headline: `Drive Growth with ${businessName}`,
      subheading:
        'Strategic solutions designed for success. Partner with industry leaders.',
      cta: 'Schedule a Consultation',
    },
    friendly: {
      headline: `Your Success is Our Mission`,
      subheading: `Let ${businessName} help you achieve your goals.`,
      cta: 'Learn How We Help',
    },
    bold: {
      headline: `Transform Your Results with ${businessName}`,
      subheading: 'Stop settling. Start winning. This is your moment.',
      cta: 'Start Winning Now',
    },
    luxury: {
      headline: `Elevated Results Through Expertise`,
      subheading: `${businessName} delivers premium solutions for ambitious leaders.`,
      cta: 'Experience Excellence',
    },
    casual: {
      headline: `Awesome Results Start Here`,
      subheading: `${businessName} makes it simple to get what you want.`,
      cta: 'See the Results',
    },
  };

  const voice = config.voice;
  const heroTexts = heroVariations[voice];

  return {
    heroHeadline: heroTexts.headline,
    heroSubheading: heroTexts.subheading,
    heroCallToAction: heroTexts.cta,
    servicesIntro: generateServicesIntro(config, 1),
    aboutHeadline: generateAboutHeadline(config, 1),
    aboutDescription: generateAboutDescription(config, 1),
    valueProposition: generateValueProposition(config, 1),
    contactHeadline: generateContactHeadline(config, 1),
    contactDescription: generateContactDescription(config, 1),
    footerTagline: generateFooterTagline(config, 1),
  };
}

/**
 * Variant 2: Trust-focused, emphasizes reliability and peace of mind
 */
function generateVariantTwo(config: PromptConfig, basePrompt: string): PromptOutput {
  const businessName = config.businessName;

  const heroVariations: Record<BrandVoice, { headline: string; subheading: string; cta: string }> = {
    professional: {
      headline: `Trusted Leadership in ${config.industry}`,
      subheading: `${businessName}: Your reliable partner for exceptional outcomes.`,
      cta: 'Discover Our Difference',
    },
    friendly: {
      headline: `You Can Trust ${businessName}`,
      subheading: "We are committed to your satisfaction and success.",
      cta: 'Meet Our Team',
    },
    bold: {
      headline: `${businessName}: The Industry Standard`,
      subheading: 'Proven track record. Unshakeable reputation. Your trusted choice.',
      cta: 'Join Thousands of Satisfied Clients',
    },
    luxury: {
      headline: `Excellence You Can Depend On`,
      subheading: `${businessName} sets the standard for luxury and reliability.`,
      cta: 'Join Our Clientele',
    },
    casual: {
      headline: `Real People. Real Results. Really Good Service.`,
      subheading: `That's the ${businessName} difference.`,
      cta: 'Get Started with Us',
    },
  };

  const voice = config.voice;
  const heroTexts = heroVariations[voice];

  return {
    heroHeadline: heroTexts.headline,
    heroSubheading: heroTexts.subheading,
    heroCallToAction: heroTexts.cta,
    servicesIntro: generateServicesIntro(config, 2),
    aboutHeadline: generateAboutHeadline(config, 2),
    aboutDescription: generateAboutDescription(config, 2),
    valueProposition: generateValueProposition(config, 2),
    contactHeadline: generateContactHeadline(config, 2),
    contactDescription: generateContactDescription(config, 2),
    footerTagline: generateFooterTagline(config, 2),
  };
}

// Helper functions for different content sections
function generateServicesIntro(config: PromptConfig, variant: number): string {
  const intros = {
    professional: [
      'We deliver comprehensive solutions tailored to your unique needs.',
      'Our services are designed to drive measurable business results.',
      'Every engagement brings strategic expertise and proven methodologies.',
    ],
    friendly: [
      "Here is what we can help you with.",
      "We have got everything you need to succeed.",
      "Let us explore how we can work together.",
    ],
    bold: [
      'Our services deliver industry-leading results.',
      'Revolutionary approaches. Exceptional outcomes. Every time.',
      'This is what sets us apart from the competition.',
    ],
    luxury: [
      'Experience our curated suite of premium services.',
      'Exceptional service in every detail.',
      'Discover what excellence looks like.',
    ],
    casual: [
      "Here's what we do best.",
      "We've got solutions for everything.",
      'Check out how we can help you win.',
    ],
  };

  return intros[config.voice]?.[variant] || intros['professional'][variant];
}

function generateAboutHeadline(config: PromptConfig, variant: number): string {
  const headlines = {
    professional: [
      'Why Choose Us?',
      'Our Expertise',
      'Proven Excellence',
    ],
    friendly: [
      'About Us',
      'Our Story',
      'Who We Are',
    ],
    bold: [
      'We Lead the Industry',
      'The Best Choice',
      'Market Leaders',
    ],
    luxury: [
      'The ${config.businessName} Difference',
      'Our Heritage of Excellence',
      'Uncompromising Quality',
    ],
    casual: [
      'About Us',
      'What Makes Us Different',
      'Our Story',
    ],
  };

  return headlines[config.voice]?.[variant] || headlines['professional'][variant];
}

function generateAboutDescription(config: PromptConfig, variant: number): string {
  const descriptions = {
    professional: [
      `${config.businessName} brings decades of industry expertise. We've helped hundreds of clients achieve their most ambitious goals through strategic thinking and flawless execution.`,
      `Founded on principles of excellence and integrity, ${config.businessName} has become the trusted choice for discerning clients who demand results.`,
      `Our team of certified professionals combines deep industry knowledge with innovative approaches to deliver exceptional value.`,
    ],
    friendly: [
      `We started ${config.businessName} because we saw an opportunity to make a real difference. We are passionate about helping our clients succeed.`,
      `We are not just a service provider—we are your partner. We care about your success as much as you do.`,
      `What drives us? Simple: delivering amazing results and building lasting relationships with our clients.`,
    ],
    bold: [
      `${config.businessName} is the game-changer in this industry. We've revolutionized the way things work.`,
      `We do not just compete—we lead. Our track record speaks for itself: unmatched results, industry innovation, client satisfaction.`,
      `We are the choice of industry leaders and innovators who demand the best.`,
    ],
    luxury: [
      `${config.businessName} represents the pinnacle of excellence in our field. Every detail reflects our commitment to perfection.`,
      `For those who appreciate quality, craftsmanship, and refinement, ${config.businessName} is the obvious choice.`,
      `We've built our reputation on delivering exceptional experiences and uncompromising quality.`,
    ],
    casual: [
      `We started ${config.businessName} because we thought things could be better. Now thousands of happy clients agree.`,
      `We are all about making your life easier and your results better. That is what we do.`,
      `Real people. Real expertise. Real commitment to your success. That's the ${config.businessName} way.`,
    ],
  };

  return descriptions[config.voice]?.[variant] || descriptions['professional'][variant];
}

function generateValueProposition(config: PromptConfig, variant: number): string {
  const propositions = {
    professional: [
      'Strategic expertise. Proven results. Long-term partnerships.',
      'Excellence through deep industry knowledge and client focus.',
      'Measurable outcomes. Expert guidance. Trusted relationships.',
    ],
    friendly: [
      'Great service. Real results. People you can trust.',
      'Making great things easy and affordable.',
      'Your success is our success.',
    ],
    bold: [
      'Superior results. Unmatched performance. Industry dominance.',
      'We win. You win. Everyone wins.',
      'The clear choice for winning.',
    ],
    luxury: [
      'Premium service. Exceptional results. Refined excellence.',
      'The discerning choice for those who expect the best.',
      'Luxury, expertise, and perfection in every interaction.',
    ],
    casual: [
      'Great results. Easy to work with. Awesome value.',
      'We make things simple and awesome.',
      'Great service, genuine people, guaranteed results.',
    ],
  };

  return propositions[config.voice]?.[variant] || propositions['professional'][variant];
}

function generateContactHeadline(config: PromptConfig, variant: number): string {
  const headlines = {
    professional: [
      'Ready to Get Started?',
      'Contact Us Today',
      "Let's Work Together",
    ],
    friendly: [
      'Get in Touch',
      "Let's Chat",
      'Reach Out',
    ],
    bold: [
      'Take Action Now',
      'Start Winning Today',
      "Let's Make It Happen",
    ],
    luxury: [
      'Schedule Your Consultation',
      'Connect With Our Team',
      'Experience the Difference',
    ],
    casual: [
      'Hit Us Up',
      "Let's Connect",
      'Reach Out',
    ],
  };

  return headlines[config.voice]?.[variant] || headlines['professional'][variant];
}

function generateContactDescription(config: PromptConfig, variant: number): string {
  const descriptions = {
    professional: [
      'We are ready to discuss how we can help you achieve your goals.',
      'Contact our team to learn more about our services and how we can add value.',
      'Get in touch with our professionals to explore the opportunities ahead.',
    ],
    friendly: [
      "We would love to hear from you. Send us a message and we will get back to you soon.",
      "Have questions? We are here to help. Reach out anytime.",
      'Want to work together? Let us know and we will make it happen.',
    ],
    bold: [
      'Stop waiting. Take action. Contact us to start your transformation.',
      "Ready to win? Contact us now and let's get started.",
      "Don't leave success to chance. Reach out today.",
    ],
    luxury: [
      'We invite you to experience our exceptional service. Schedule a consultation at your convenience.',
      'Let us show you what true excellence looks like. Contact our concierge team.',
      'Ready to elevate your experience? Reach out to our team.',
    ],
    casual: [
      'Got a question? Just want to chat? Send us a message—we love talking to new people.',
      'Interested? Let us talk. We are excited to hear from you.',
      'Curious about what we can do? Shoot us a message and let us explore.',
    ],
  };

  return descriptions[config.voice]?.[variant] || descriptions['professional'][variant];
}

function generateFooterTagline(config: PromptConfig, variant: number): string {
  const taglines = {
    professional: [
      'Excellence in every engagement.',
      'Your trusted partner for success.',
      'Driving results through expertise.',
    ],
    friendly: [
      'Making great things happen together.',
      'Your success is our mission.',
      "Let's grow together.",
    ],
    bold: [
      'Dominating the market. Delivering results.',
      'Where winners choose to be.',
      'Industry leaders choose us.',
    ],
    luxury: [
      'The art of excellence.',
      'Refined service. Superior results.',
      'Elegance. Expertise. Excellence.',
    ],
    casual: [
      'Making awesome happen.',
      'Real people. Real results. Really good.',
      "Let's do great things together.",
    ],
  };

  return taglines[config.voice]?.[variant] || taglines['professional'][variant];
}

/**
 * Get all available brand voices
 */
export function getAvailableVoices(): BrandVoice[] {
  return ['professional', 'friendly', 'bold', 'luxury', 'casual'];
}

/**
 * Get voice description for UI display
 */
export function getVoiceDescription(voice: BrandVoice): string {
  const descriptions: Record<BrandVoice, string> = {
    professional:
      'Formal, credible, and trustworthy. Perfect for B2B services and professional industries.',
    friendly:
      'Warm, approachable, and personable. Great for building connections and consumer-focused businesses.',
    bold:
      'Confident, powerful, and action-oriented. Ideal for innovation-driven and competitive industries.',
    luxury: 'Elegant, refined, and exclusive. Perfect for high-end and premium service providers.',
    casual: 'Conversational, fun, and relatable. Great for modern, trendy, and youthful brands.',
  };

  return descriptions[voice];
}
