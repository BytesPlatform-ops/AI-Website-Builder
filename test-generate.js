const axios = require('axios');

// Tech Industry کے لیے website generate کریں
const generateTechWebsite = async () => {
  try {
    const response = await axios.post('http://localhost:3001/api/generate-site', {
      industry: 'Tech',
      voice: 'professional',
      template: 'saas'
    });

    const site = response.data;
    console.log('\n=== TECH INDUSTRY WEBSITE ===\n');
    console.log('Site ID:', site.id);
    console.log('Industry:', site.industry);
    console.log('Theme:', site.theme);
    console.log('\n📄 HTML Structure:');
    console.log(site.html.substring(0, 500) + '...\n');
    
    return site;
  } catch (error) {
    console.error('Error:', error.message);
  }
};

generateTechWebsite();
