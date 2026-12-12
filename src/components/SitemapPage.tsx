import React, { useState, useMemo } from 'react';
import { Search, Globe, FileText, Smartphone, Tv, PlayCircle, ExternalLink, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../blogData';
import { SEO_LOCATIONS, SEO_DEVICES, SEO_CONTENT_STREAMS, formatKeyword } from '../seoData';

interface SitemapPageProps {
  navigateTo: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({ navigateTo }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'blog' | 'locations' | 'devices' | 'streams'>('all');

  // Core pages
  const corePages = useMemo(() => [
    { title: 'HappyStreamz™ Home & Main Portal', path: '/', badge: 'Core', desc: 'Main streaming portal with 30,000+ live TV channels & 150k movies' },
    { title: 'IPTV Instant Free Trial (24H)', path: '/free-iptv-trial', badge: 'High Priority', desc: 'Claim a 24-hour instant activation test account with 4K streams' },
    { title: 'IPTV Free Trial Test Account', path: '/iptv-free-trial', badge: 'High Priority', desc: 'Free trial landing portal with full anti-freeze CDN access' },
    { title: 'IPTV 72-Hour Free Trial (Extended)', path: '/iptv-72-hour-free-trial', badge: 'High Priority', desc: 'Extended 3-day full access test account for sports & cinema' },
    { title: 'HappyStreamz™ Official Brand Page', path: '/happystreamz', badge: 'Official', desc: 'Official company details, service architecture, and specs' },
    { title: 'VSeeBox V6 Plus Review (2026)', path: '/reviews/vseebox-review', badge: 'Review', desc: 'In-depth benchmark analysis and IPTV box comparison' },
    { title: 'IPTV Free Trial & Streaming Blog Hub', path: '/blog', badge: 'Blog Hub', desc: '100+ streaming guides, setup tutorials, and news' },
    { title: 'Complete HTML Website Sitemap', path: '/sitemap', badge: 'Sitemap', desc: 'Comprehensive visual page directory and search engine index' },
  ], []);

  // Location pages
  const locationPages = useMemo(() => {
    return SEO_LOCATIONS.map(loc => {
      const slug = loc.toLowerCase().replace(/ /g, '-');
      const title = `IPTV Service in ${formatKeyword(loc)} (2026 Free Trial)`;
      const path = `/iptv-in-${slug}`;
      return { title, path, category: 'locations' as const, raw: loc };
    });
  }, []);

  // Device pages
  const devicePages = useMemo(() => {
    return SEO_DEVICES.map(dev => {
      const slug = dev.toLowerCase().replace(/ /g, '-');
      const title = `IPTV Setup Guide on ${formatKeyword(dev)}`;
      const path = `/iptv-on-${slug}`;
      return { title, path, category: 'devices' as const, raw: dev };
    });
  }, []);

  // Stream pages
  const streamPages = useMemo(() => {
    return SEO_CONTENT_STREAMS.map(stream => {
      const slug = stream.toLowerCase().replace(/ /g, '-');
      const title = `${formatKeyword(stream)} IPTV Stream Portal`;
      const path = `/${slug}-iptv`;
      return { title, path, category: 'streams' as const, raw: stream };
    });
  }, []);

  // Blog pages
  const blogPages = useMemo(() => {
    return BLOG_POSTS.map(post => {
      return {
        title: post.title,
        path: `/blog/${post.slug}`,
        category: 'blog' as const,
        excerpt: post.excerpt,
        tag: post.category
      };
    });
  }, []);

  // Filtered lists
  const filteredCore = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'core') return [];
    return corePages.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [corePages, searchQuery, activeCategory]);

  const filteredBlog = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'blog') return [];
    return blogPages.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [blogPages, searchQuery, activeCategory]);

  const filteredLocations = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'locations') return [];
    return locationPages.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.path.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [locationPages, searchQuery, activeCategory]);

  const filteredDevices = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'devices') return [];
    return devicePages.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.path.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [devicePages, searchQuery, activeCategory]);

  const filteredStreams = useMemo(() => {
    if (activeCategory !== 'all' && activeCategory !== 'streams') return [];
    return streamPages.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.path.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [streamPages, searchQuery, activeCategory]);

  const totalResultsCount = filteredCore.length + filteredBlog.length + filteredLocations.length + filteredDevices.length + filteredStreams.length;
  const grandTotalPages = corePages.length + blogPages.length + locationPages.length + devicePages.length + streamPages.length;

  return (
    <div className="min-h-screen bg-[#0f071a] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Sitemap Header Banner */}
        <div className="bg-gradient-to-r from-purple-900/40 via-[#1c1130] to-amber-950/40 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b]/10 rounded-full blur-3xl pointer-events-none -z-0"></div>

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f59e0b]/10 border border-[#f59e0b]/30 text-[#f59e0b] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              100% Google Search Console Ready
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              HappyStreamz™ Complete <span className="bg-gradient-to-r from-[#f59e0b] to-amber-300 bg-clip-text text-transparent">Website Sitemap</span>
            </h1>

            <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
              Explore our full directory of <span className="text-white font-semibold">{grandTotalPages} indexed pages</span>, instant free trial portals, device installation tutorials, geotargeted location guides, and 4K live streaming hubs.
            </p>

            {/* Direct File Links for Search Crawlers */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a 
                href="/sitemap.xml" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-[#f59e0b] border border-[#f59e0b]/40 text-xs font-bold transition-all shadow-lg shadow-amber-500/10"
              >
                <FileText className="w-4 h-4" />
                <span>XML Sitemap (sitemap.xml)</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>

              <a 
                href="/urls-to-submit.txt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 text-xs font-bold transition-all"
              >
                <Globe className="w-4 h-4 text-emerald-400" />
                <span>Raw URLs List (urls-to-submit.txt)</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>

              <a 
                href="/robots.txt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 text-xs font-bold transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Crawler Policy (robots.txt)</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        {/* Live Search & Filter Bar */}
        <div className="bg-[#1c1130] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search among ${grandTotalPages} indexed pages (e.g., Firestick, United States, Premier League, Free Trial, VSeeBox)...`}
              className="w-full pl-12 pr-4 py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#f59e0b] focus:ring-1 focus:ring-[#f59e0b] transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white bg-white/10 px-2 py-1 rounded"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'all' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              All Pages ({grandTotalPages})
            </button>
            <button
              onClick={() => setActiveCategory('core')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'core' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              Core Portals ({corePages.length})
            </button>
            <button
              onClick={() => setActiveCategory('blog')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'blog' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              Blog & Articles ({blogPages.length})
            </button>
            <button
              onClick={() => setActiveCategory('locations')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'locations' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              Countries & Cities ({locationPages.length})
            </button>
            <button
              onClick={() => setActiveCategory('devices')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'devices' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              Hardware & App Players ({devicePages.length})
            </button>
            <button
              onClick={() => setActiveCategory('streams')}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                activeCategory === 'streams' 
                  ? 'bg-[#f59e0b] text-black shadow-lg shadow-[#f59e0b]/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              Channels & Sports Streams ({streamPages.length})
            </button>
          </div>

          <div className="text-xs text-gray-400 flex items-center justify-between pt-2 border-t border-white/5">
            <span>Showing <strong className="text-white">{totalResultsCount}</strong> pages</span>
            <span>Canonical Domain: <strong className="text-[#f59e0b]">happystreamz.ai.studio</strong></span>
          </div>
        </div>

        {/* 1. CORE & LANDING PAGES */}
        {filteredCore.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Globe className="w-5 h-5 text-[#f59e0b]" />
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                Core Portals & High-Priority Landing Pages ({filteredCore.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCore.map((page, idx) => (
                <a
                  key={idx}
                  href={page.path}
                  onClick={(e) => navigateTo(e, page.path)}
                  className="bg-[#1c1130] hover:bg-[#251740] border border-white/10 hover:border-[#f59e0b]/50 rounded-2xl p-5 transition-all group flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-[#f59e0b] border border-[#f59e0b]/30">
                        {page.badge}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#f59e0b] group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-extrabold text-sm text-white group-hover:text-[#f59e0b] transition-colors">
                      {page.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {page.desc}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-gray-500 truncate group-hover:text-amber-300/80">
                    {page.path}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 2. BLOG & TUTORIAL ARTICLES */}
        {filteredBlog.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <FileText className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                Blog Articles & Setup Tutorials ({filteredBlog.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBlog.map((page, idx) => (
                <a
                  key={idx}
                  href={page.path}
                  onClick={(e) => navigateTo(e, page.path)}
                  className="bg-[#1c1130] hover:bg-[#251740] border border-white/10 hover:border-emerald-500/50 rounded-2xl p-5 transition-all group flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {page.tag}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-extrabold text-sm text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {page.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {page.excerpt}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-gray-500 truncate group-hover:text-emerald-300">
                    {page.path}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 3. DEVICE & PLAYER GUIDES */}
        {filteredDevices.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Smartphone className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                IPTV Hardware & App Setup Guides ({filteredDevices.length})
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredDevices.map((page, idx) => (
                <a
                  key={idx}
                  href={page.path}
                  onClick={(e) => navigateTo(e, page.path)}
                  className="bg-[#1c1130] hover:bg-[#251740] border border-white/10 hover:border-purple-400/50 rounded-xl p-3.5 transition-all group space-y-1.5"
                >
                  <div className="text-xs font-bold text-white group-hover:text-purple-300 truncate">
                    {formatKeyword(page.raw)}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 truncate">
                    {page.path}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 4. GEOGRAPHIC LOCATION PAGES */}
        {filteredLocations.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Globe className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                Geotargeted IPTV Location Portals ({filteredLocations.length})
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredLocations.map((page, idx) => (
                <a
                  key={idx}
                  href={page.path}
                  onClick={(e) => navigateTo(e, page.path)}
                  className="bg-[#1c1130] hover:bg-[#251740] border border-white/10 hover:border-cyan-400/50 rounded-xl p-3.5 transition-all group space-y-1.5"
                >
                  <div className="text-xs font-bold text-white group-hover:text-cyan-300 truncate">
                    {formatKeyword(page.raw)}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 truncate">
                    {page.path}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 5. CONTENT STREAMS & CHANNELS */}
        {filteredStreams.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <PlayCircle className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                Channels & Live Sports Stream Portals ({filteredStreams.length})
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredStreams.map((page, idx) => (
                <a
                  key={idx}
                  href={page.path}
                  onClick={(e) => navigateTo(e, page.path)}
                  className="bg-[#1c1130] hover:bg-[#251740] border border-white/10 hover:border-amber-400/50 rounded-xl p-3.5 transition-all group space-y-1.5"
                >
                  <div className="text-xs font-bold text-white group-hover:text-amber-300 truncate">
                    {formatKeyword(page.raw)}
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 truncate">
                    {page.path}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
