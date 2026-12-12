import React from 'react';

interface HubSpokeLinksProps {
  category?: 'location' | 'device' | 'sports' | 'blog' | 'general';
  currentPath?: string;
}

export const HubSpokeLinks: React.FC<HubSpokeLinksProps> = ({ category = 'general', currentPath = '' }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 md:p-8 my-8 text-slate-200">
      <h3 className="text-xl font-bold text-white mb-2">Explore Related Streaming Nodes, Hardware Guides & Portals</h3>
      <p className="text-sm text-slate-400 mb-6">
        Navigate our high-speed streaming infrastructure across localized regional edge servers, hardware player setups, and live sports portals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
        {/* Group 1: Regional Nodes */}
        <div>
          <h4 className="font-semibold text-blue-400 mb-3 uppercase tracking-wider text-xs">Geotargeted Regional Nodes</h4>
          <ul className="space-y-2">
            <li><a href="/iptv-in-united-states" className="hover:text-blue-300 transition-colors">IPTV in United States</a></li>
            <li><a href="/iptv-in-united-kingdom" className="hover:text-blue-300 transition-colors">IPTV in United Kingdom</a></li>
            <li><a href="/iptv-in-canada" className="hover:text-blue-300 transition-colors">IPTV in Canada</a></li>
            <li><a href="/iptv-in-germany" className="hover:text-blue-300 transition-colors">IPTV in Germany</a></li>
            <li><a href="/iptv-in-australia" className="hover:text-blue-300 transition-colors">IPTV in Australia</a></li>
            <li><a href="/iptv-in-france" className="hover:text-blue-300 transition-colors">IPTV in France</a></li>
            <li><a href="/iptv-in-spain" className="hover:text-blue-300 transition-colors">IPTV in Spain</a></li>
            <li><a href="/iptv-in-dubai" className="hover:text-blue-300 transition-colors">IPTV in Dubai (UAE)</a></li>
          </ul>
        </div>

        {/* Group 2: Hardware Guides */}
        <div>
          <h4 className="font-semibold text-green-400 mb-3 uppercase tracking-wider text-xs">Hardware Setup Guides</h4>
          <ul className="space-y-2">
            <li><a href="/iptv-on-firestick" className="hover:text-green-300 transition-colors">IPTV Setup on Firestick 4K</a></li>
            <li><a href="/iptv-on-samsung-smart-tv" className="hover:text-green-300 transition-colors">IPTV Setup on Samsung Smart TV</a></li>
            <li><a href="/iptv-on-lg-smart-tv" className="hover:text-green-300 transition-colors">IPTV Setup on LG Smart TV</a></li>
            <li><a href="/iptv-on-apple-tv" className="hover:text-green-300 transition-colors">IPTV Setup on Apple TV 4K</a></li>
            <li><a href="/iptv-on-tivimate" className="hover:text-green-300 transition-colors">IPTV Setup on TiviMate App</a></li>
            <li><a href="/iptv-on-nvidia-shield" className="hover:text-green-300 transition-colors">IPTV Setup on Nvidia Shield</a></li>
            <li><a href="/iptv-on-mag-box" className="hover:text-green-300 transition-colors">IPTV Setup on MAG & Stalker</a></li>
            <li><a href="/iptv-on-enigma2" className="hover:text-green-300 transition-colors">IPTV Setup on Enigma2 Linux</a></li>
          </ul>
        </div>

        {/* Group 3: Sports & Streams */}
        <div>
          <h4 className="font-semibold text-amber-400 mb-3 uppercase tracking-wider text-xs">Live Sports & Streams</h4>
          <ul className="space-y-2">
            <li><a href="/live-sports-iptv" className="hover:text-amber-300 transition-colors">Live Sports 4K IPTV Portal</a></li>
            <li><a href="/champions-league-iptv" className="hover:text-amber-300 transition-colors">UEFA Champions League 4K</a></li>
            <li><a href="/premier-league-iptv" className="hover:text-amber-300 transition-colors">Premier League Live Stream</a></li>
            <li><a href="/bundesliga-live-iptv" className="hover:text-amber-300 transition-colors">Bundesliga Live Stream Portal</a></li>
            <li><a href="/f1-live-iptv" className="hover:text-amber-300 transition-colors">Formula 1 HD/4K Live IPTV</a></li>
            <li><a href="/ufc-iptv-channel-iptv" className="hover:text-amber-300 transition-colors">UFC Pay-Per-View Main Event</a></li>
            <li><a href="/4k-channels-iptv" className="hover:text-amber-300 transition-colors">4K Ultra HD Channel Feeds</a></li>
          </ul>
        </div>

        {/* Group 4: Trials & Sitemap */}
        <div>
          <h4 className="font-semibold text-purple-400 mb-3 uppercase tracking-wider text-xs">Free Trials & Site Directory</h4>
          <ul className="space-y-2">
            <li><a href="/free-iptv-trial" className="font-semibold text-purple-300 hover:text-purple-200">Instant 24H Free Trial</a></li>
            <li><a href="/iptv-72-hour-free-trial" className="font-semibold text-purple-300 hover:text-purple-200">72-Hour Extended Free Trial</a></li>
            <li><a href="/blog/iptv-test-account-guide" className="hover:text-purple-300 transition-colors">16-Min IPTV Setup Guide</a></li>
            <li><a href="/blog/iptv-free-trial-checklist" className="hover:text-purple-300 transition-colors">15-Point Evaluation Checklist</a></li>
            <li><a href="/reviews/vseebox-review" className="hover:text-purple-300 transition-colors">VSeeBox V6 Plus Benchmark</a></li>
            <li><a href="/blog" className="hover:text-purple-300 transition-colors">Streaming Guides Blog Hub</a></li>
            <li><a href="/sitemap" className="hover:text-purple-300 transition-colors font-medium text-slate-200">HTML Sitemap Directory (290+)</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};
