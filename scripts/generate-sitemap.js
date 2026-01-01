import { generateXMLSitemap, generateSitemapIndex, getSitemapStats, generateRobotsTxt } from '../src/utils/sitemapGenerator.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Generating sitemaps and robots.txt for Nexolance Agency...\n');

// Generate main sitemap
const sitemap = generateXMLSitemap();
const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(sitemapPath, sitemap, 'utf8');

console.log('✅ Main sitemap generated successfully!');
console.log(`   📍 Location: ${sitemapPath}`);
console.log(`   📊 URLs: ${(sitemap.match(/<url>/g) || []).length}`);

// Generate sitemap index
const sitemapIndex = generateSitemapIndex();
const indexPath = path.join(__dirname, '..', 'public', 'sitemap-index.xml');
fs.writeFileSync(indexPath, sitemapIndex, 'utf8');

console.log('\n✅ Sitemap index generated successfully!');
console.log(`   📍 Location: ${indexPath}`);

// Generate robots.txt
const robotsTxt = generateRobotsTxt();
const robotsPath = path.join(__dirname, '..', 'public', 'robots.txt');
fs.writeFileSync(robotsPath, robotsTxt, 'utf8');

console.log('\n✅ Robots.txt generated successfully!');
console.log(`   📍 Location: ${robotsPath}`);

// Get and display stats
const stats = getSitemapStats();
console.log('\n📈 Statistics:');
console.log(`   🌐 Total URLs: ${stats.totalUrls}`);
console.log(`   📍 Locations: ${stats.locations}`);
console.log(`   🛠️  Services: ${stats.services}`);
console.log(`   🏢 Industries: ${stats.industries}`);
console.log(`   📱 Mobile Optimized: ${stats.mobileOptimized}`);
console.log(`   🔗 Sitemap URL: ${stats.sitemapUrl}`);
console.log(`   🔗 Index URL: ${stats.sitemapIndexUrl}`);
console.log(`   ⏰ Generated: ${new Date(stats.lastGenerated).toLocaleString()}`);

console.log('\n🎉 All files generated successfully!');
console.log('📝 Next steps:');
console.log('   1. Upload sitemap.xml, sitemap-index.xml, and robots.txt to your server');
console.log('   2. Submit to Google Search Console');
console.log('   3. Submit to Bing Webmaster Tools');
