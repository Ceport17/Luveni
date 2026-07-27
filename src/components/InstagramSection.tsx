import React, { useState, useEffect } from 'react';
import { Instagram, Layers, Video, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { InstagramPost } from '../types';
import { useLanguage } from '../context/LanguageContext';
import ueberLuveniImg from './ueberluveni.webp';

function formatRelativeTimeGerman(timestampStr: string): string {
  if (!timestampStr) return '';
  const date = new Date(timestampStr);
  if (isNaN(date.getTime())) {
    return timestampStr.toUpperCase();
  }

  const now = new Date();
  const diffSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffSeconds < 60) return 'GERADE EBEN';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return diffMinutes === 1 ? 'VOR 1 MINUTE' : `VOR ${diffMinutes} MINUTEN`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return diffHours === 1 ? 'VOR 1 STUNDE' : `VOR ${diffHours} STUNDEN`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return diffDays === 1 ? 'VOR 1 TAG' : `VOR ${diffDays} TAGEN`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 4) return diffWeeks === 1 ? 'VOR 1 WOCHE' : `VOR ${diffWeeks} WOCHEN`;
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return diffMonths === 1 ? 'VOR 1 MONAT' : `VOR ${diffMonths} MONATEN`;
  const diffYears = Math.floor(diffDays / 365);
  return diffYears === 1 ? 'VOR 1 JAHR' : `VOR ${diffYears} JAHREN`;
}

export const InstagramSection: React.FC = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isConfigured, setIsConfigured] = useState<boolean>(true);
  const { t } = useLanguage();

  const fetchInstagramFeed = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/instagram-posts');
      const data = await response.json();

      if (data.configured === false) {
        setIsConfigured(false);
      } else {
        setIsConfigured(true);
      }

      if (data.posts && Array.isArray(data.posts) && data.posts.length > 0) {
        setPosts(data.posts);
      } else {
        setPosts([]);
      }
    } catch (err) {
      console.warn('Fehler beim Abrufen des Instagram Feeds:', err);
      setPosts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInstagramFeed();
  }, []);

  return (
    <section id="instagram" className="py-16 sm:py-24 bg-[#4a382c] text-white border-y-2 border-[#4a382c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-12 border-b border-white/20 pb-6">
          <span className="text-xs font-black uppercase tracking-widest text-[#ffcc00] block">
            @LU.VENI
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-black text-[#ffcc00] tracking-tight">
            {t.instagram.title}
          </h2>
          <p className="text-sm sm:text-base text-white/90 mt-3 max-w-2xl font-sans leading-relaxed">
            {t.instagram.subtitle || 'Aktuelle Impressionen und emotionale Rettungsgeschichten direkt aus Portugal.'}
          </p>
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="aspect-[4/5] bg-black/30 border-2 border-white/10 animate-pulse p-5 flex flex-col justify-between"
              >
                <div className="flex justify-between items-center">
                  <div className="h-5 w-24 bg-white/10 rounded" />
                  <div className="h-6 w-6 bg-white/10 rounded-full" />
                </div>
                <div className="space-y-3 mt-auto">
                  <div className="h-4 bg-white/10 rounded w-full" />
                  <div className="h-4 bg-white/10 rounded w-5/6" />
                  <div className="h-4 bg-white/10 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          /* Live Instagram Posts Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {posts.map((post) => {
              const imageSrc = post.imageUrl || post.mediaUrl;
              const hasLikes = typeof post.likeCount === 'number' || typeof post.likes === 'number';
              const likeVal = post.likeCount ?? post.likes;
              const hasComments = typeof post.commentsCount === 'number' || typeof post.comments === 'number';
              const commentVal = post.commentsCount ?? post.comments;

              return (
                <a
                  key={post.id}
                  href={post.permalink || 'https://www.instagram.com/lu.veni/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-[4/5] bg-[#36281e] overflow-hidden border-2 border-white/20 hover:border-[#ffcc00] transition-all flex flex-col justify-between p-5 shadow-xl cursor-pointer"
                >
                  <img
                    src={imageSrc}
                    alt={post.caption ? post.caption.slice(0, 100) : 'Instagram Beitrag von @lu.veni'}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/65 opacity-90 group-hover:opacity-95 transition-opacity" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#ffcc00] bg-black/70 px-2.5 py-1 border border-white/20">
                      {formatRelativeTimeGerman(post.timestamp)}
                    </span>
                    <div className="bg-black/70 p-1.5 text-white border border-white/20 flex items-center justify-center">
                      {post.mediaType === 'CAROUSEL_ALBUM' && <Layers className="w-4 h-4 text-[#ffcc00]" />}
                      {post.mediaType === 'VIDEO' && <Video className="w-4 h-4 text-[#ffcc00]" />}
                      {post.mediaType === 'IMAGE' && <Instagram className="w-4 h-4 text-white" />}
                    </div>
                  </div>

                  <div className="relative z-10 space-y-3 mt-auto">
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans line-clamp-3 font-medium">
                      {post.caption}
                    </p>

                    <div className="flex items-center justify-between text-xs text-white/80 pt-3 border-t border-white/20">
                      <div className="flex items-center gap-4">
                        {hasLikes && (
                          <span className="flex items-center gap-1.5 font-bold text-rose-300">
                            <Heart className="w-3.5 h-3.5 fill-current text-rose-400" />
                            {likeVal}
                          </span>
                        )}
                        {hasComments && (
                          <span className="flex items-center gap-1.5 font-bold text-white/90">
                            <MessageCircle className="w-3.5 h-3.5" />
                            {commentVal}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-[#ffcc00] group-hover:underline font-bold text-[11px] uppercase tracking-wider ml-auto">
                        <span>Beitrag öffnen</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          /* Profile & Bio Card when starting out on Instagram */
          <div className="mb-12 bg-[#36281e] border-2 border-[#ffcc00]/50 p-6 sm:p-10 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              
              {/* Profile Avatar */}
              <div className="shrink-0">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-[#ffcc00] overflow-hidden p-1 bg-[#4a382c] shadow-xl">
                  <img
                    src={ueberLuveniImg}
                    alt="lu.veni Instagram Profilbild"
                    className="w-full h-full object-cover object-[65%_center] rounded-full"
                  />
                </div>
              </div>

              {/* Profile Info & Bio */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                    lu.veni
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-[#ffcc00]">
                    {t.instagram.bioTitle || 'LUVENI 😸 🤎'}
                  </p>
                </div>

                {/* Bio Bullet Points */}
                <div className="space-y-2 text-sm sm:text-base text-white/90 font-medium pt-1 text-left">
                  <p className="flex items-start justify-start gap-2 text-left">
                    <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                    <span>{t.instagram.bioPoint1 || 'privat organisiertes Katzenprojekt'}</span>
                  </p>
                  <p className="flex items-start justify-start gap-2 text-left">
                    <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                    <span>{t.instagram.bioPoint2 || 'in einem Dorf Nähe Guimarães 🇵🇹'}</span>
                  </p>
                  <p className="flex items-start justify-start gap-2 text-left">
                    <span className="text-[#ffcc00] shrink-0 select-none">◆</span>
                    <span>{t.instagram.bioPoint3 || 'positive Vibes only 💛'}</span>
                  </p>
                </div>

                {/* Notice text */}
                <div className="pt-3 border-t border-white/15 text-sm text-white/80 leading-relaxed font-sans max-w-2xl">
                  {t.instagram.startingNoticeText || 'Dieser Bereich wird sich ganz bald mit meinen Instagram-Beiträgen füllen. Folge mir gerne auf Instagram, damit du von Anfang an dabei bist.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Buttons below Instagram Section */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://www.instagram.com/lu.veni/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ffcc00] hover:bg-white text-[#0f0b08] font-black text-xs uppercase px-6 py-3.5 transition-colors inline-flex items-center gap-2 cursor-pointer border border-[#0f0b08]"
          >
            <Instagram className="w-4 h-4" />
            <span>{t.instagram.followBtn}</span>
          </a>
        </div>

      </div>
    </section>
  );
};



