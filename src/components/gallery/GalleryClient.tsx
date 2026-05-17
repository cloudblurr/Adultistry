"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image as ImageIcon, Play, Music, Download, X, Maximize2,
  Grid, LayoutGrid, Filter, Search, Clock, Heart, Eye,
  Lock, Unlock, Film, Headphones, FileImage, FolderDown,
} from "lucide-react";

/* ── Mock Data (replace with user's purchased content API) ─── */

type GalleryItemType = "video" | "photo" | "audio" | "download";

type GalleryItem = {
  id: string;
  title: string;
  type: GalleryItemType;
  thumb: [string, string];
  duration?: string;
  size?: string;
  purchasedAt: string;
  downloadable: boolean;
  favorited: boolean;
  views: number;
};

const mockGalleryItems: GalleryItem[] = [
  { id: "g-1", title: "Exclusive Studio Session", type: "video", thumb: ["#6b21a8", "#1e1b4b"], duration: "12:34", purchasedAt: "Today", downloadable: false, favorited: true, views: 3 },
  { id: "g-2", title: "Midnight Collection Set 1", type: "photo", thumb: ["#7c2d12", "#1c1917"], size: "24 photos", purchasedAt: "Yesterday", downloadable: true, favorited: false, views: 5 },
  { id: "g-3", title: "Voice Notes Vol. 3", type: "audio", thumb: ["#164e63", "#0c0a09"], duration: "42:18", purchasedAt: "Mar 18", downloadable: true, favorited: true, views: 8 },
  { id: "g-4", title: "BTS Extended Cut", type: "video", thumb: ["#3f6212", "#0c0a09"], duration: "28:45", purchasedAt: "Mar 15", downloadable: false, favorited: false, views: 2 },
  { id: "g-5", title: "Premium Photo Set", type: "photo", thumb: ["#9f1239", "#1c1917"], size: "36 photos", purchasedAt: "Mar 12", downloadable: true, favorited: true, views: 12 },
  { id: "g-6", title: "Platinum Bundle Pack", type: "download", thumb: ["#713f12", "#1c1917"], size: "2.4 GB", purchasedAt: "Mar 10", downloadable: true, favorited: false, views: 1 },
  { id: "g-7", title: "Night Session Recording", type: "video", thumb: ["#3d2a1e", "#1a0f0a"], duration: "45:12", purchasedAt: "Mar 8", downloadable: false, favorited: false, views: 4 },
  { id: "g-8", title: "Anniversary Collection", type: "photo", thumb: ["#4c1d95", "#09090b"], size: "48 photos", purchasedAt: "Mar 5", downloadable: true, favorited: true, views: 7 },
  { id: "g-9", title: "Personal Audio Message", type: "audio", thumb: ["#831843", "#09090b"], duration: "3:22", purchasedAt: "Mar 3", downloadable: true, favorited: false, views: 2 },
  { id: "g-10", title: "Live Session Replay", type: "video", thumb: ["#6b3410", "#1a0d01"], duration: "1:58:30", purchasedAt: "Feb 28", downloadable: false, favorited: true, views: 6 },
  { id: "g-11", title: "Custom Request Delivery", type: "video", thumb: ["#1e40af", "#0f172a"], duration: "8:15", purchasedAt: "Feb 25", downloadable: false, favorited: true, views: 9 },
  { id: "g-12", title: "Bonus Downloadable Pack", type: "download", thumb: ["#065f46", "#0c0a09"], size: "890 MB", purchasedAt: "Feb 20", downloadable: true, favorited: false, views: 3 },
];

const filterTabs = [
  { id: "all", label: "All", icon: Grid },
  { id: "video", label: "Videos", icon: Film },
  { id: "photo", label: "Photos", icon: FileImage },
  { id: "audio", label: "Audio", icon: Headphones },
  { id: "download", label: "Downloads", icon: FolderDown },
];

/* ── Component ──────────────────────────────────────── */

export default function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(mockGalleryItems.filter(i => i.favorited).map(i => i.id)));

  const filteredItems = mockGalleryItems
    .filter((item) => activeFilter === "all" || item.type === activeFilter)
    .filter((item) => !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const stats = {
    total: mockGalleryItems.length,
    videos: mockGalleryItems.filter(i => i.type === "video").length,
    photos: mockGalleryItems.filter(i => i.type === "photo").length,
    audio: mockGalleryItems.filter(i => i.type === "audio").length,
    downloads: mockGalleryItems.filter(i => i.downloadable).length,
  };

  const typeIcon = (type: GalleryItemType) => {
    switch (type) {
      case "video": return <Play size={20} className="text-white/80" />;
      case "photo": return <ImageIcon size={20} className="text-white/80" />;
      case "audio": return <Music size={20} className="text-white/80" />;
      case "download": return <Download size={20} className="text-white/80" />;
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* ── Header ──────────────────────────────────────── */}
      <header>
        <p className="eyebrow mb-1">Your Collection</p>
        <h1 className="text-3xl font-bold tracking-tight">Gallery</h1>
        <p className="text-sm text-[var(--ink-muted)] mt-1">All your purchased and unlocked content in one place</p>
      </header>

      {/* ── Stats Row ───────────────────────────────────── */}
      <div className="grid grid-cols-5 gap-2">
        {[
          { label: "Total", value: stats.total, icon: Grid },
          { label: "Videos", value: stats.videos, icon: Film },
          { label: "Photos", value: stats.photos, icon: FileImage },
          { label: "Audio", value: stats.audio, icon: Headphones },
          { label: "Downloads", value: stats.downloads, icon: FolderDown },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass-card p-3 text-center">
            <Icon size={14} className="mx-auto text-[var(--accent)] mb-1" />
            <p className="text-lg font-bold">{value}</p>
            <p className="text-[9px] text-[var(--ink-faint)]">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Search & Controls ───────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your gallery..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--glass-border)] text-sm placeholder:text-[var(--ink-faint)] focus:outline-none focus:border-[var(--accent)]/30"
          />
        </div>
        <div className="flex gap-1 glass-card p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[var(--accent)] text-[var(--bg-base)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}
          >
            <LayoutGrid size={14} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-[var(--accent)] text-[var(--bg-base)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"}`}
          >
            <Filter size={14} />
          </button>
        </div>
      </div>

      {/* ── Filter Tabs ─────────────────────────────────── */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterTabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                active
                  ? "bg-[var(--accent)] text-[var(--bg-base)]"
                  : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]/20"
              }`}
            >
              <Icon size={12} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Content Grid ────────────────────────────────── */}
      {filteredItems.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Lock size={32} className="mx-auto text-[var(--ink-faint)] mb-3" />
          <p className="text-sm text-[var(--ink-muted)]">No content found</p>
          <p className="text-xs text-[var(--ink-faint)] mt-1">Purchase content from the Store to see it here</p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedItem(item)}
                className="glass-card overflow-hidden text-left group hover:border-[var(--accent)]/20 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden" style={{ background: `linear-gradient(135deg, ${item.thumb[0]}, ${item.thumb[1]})` }}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-70 transition-opacity">
                    {typeIcon(item.type)}
                  </div>
                  {item.duration && (
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-[9px] text-white/90 font-medium">{item.duration}</span>
                  )}
                  {item.size && (
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/70 text-[9px] text-white/90 font-medium">{item.size}</span>
                  )}
                  {item.downloadable && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--emerald)]/20 flex items-center justify-center">
                      <Download size={9} className="text-[var(--emerald)]" />
                    </span>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
                    className="absolute top-2 left-2 w-5 h-5 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
                  >
                    <Heart size={9} className={favorites.has(item.id) ? "text-[var(--rose)] fill-[var(--rose)]" : "text-white/60"} />
                  </button>
                </div>
                <div className="p-2.5">
                  <h3 className="text-[11px] font-semibold line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] text-[var(--ink-faint)] flex items-center gap-0.5">
                      <Clock size={8} /> {item.purchasedAt}
                    </span>
                    <span className="text-[9px] text-[var(--ink-faint)] flex items-center gap-0.5">
                      <Eye size={8} /> {item.views}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        /* ── List View ──────────────────────────────────── */
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="w-full glass-card p-3 flex items-center gap-3 text-left hover:border-[var(--accent)]/20 transition-colors group"
            >
              <div className="w-14 h-14 rounded-lg shrink-0 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${item.thumb[0]}, ${item.thumb[1]})` }}>
                <div className="absolute inset-0 flex items-center justify-center opacity-50">
                  {typeIcon(item.type)}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold line-clamp-1">{item.title}</h3>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-[10px] text-[var(--ink-faint)] capitalize">{item.type}</span>
                  {item.duration && <span className="text-[10px] text-[var(--ink-faint)]">{item.duration}</span>}
                  {item.size && <span className="text-[10px] text-[var(--ink-faint)]">{item.size}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {item.downloadable && (
                  <span className="w-6 h-6 rounded-full bg-[var(--emerald)]/10 flex items-center justify-center">
                    <Download size={11} className="text-[var(--emerald)]" />
                  </span>
                )}
                <Heart size={14} className={favorites.has(item.id) ? "text-[var(--rose)] fill-[var(--rose)]" : "text-[var(--ink-faint)]"} />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── Media Viewer Modal ──────────────────────────── */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 sm:inset-12 z-50 flex flex-col bg-[var(--bg-surface)] border border-[var(--glass-border)] rounded-2xl overflow-hidden"
            >
              {/* Viewer Header */}
              <div className="flex items-center justify-between p-4 border-b border-[var(--glass-border)]">
                <div>
                  <h2 className="text-sm font-bold">{selectedItem.title}</h2>
                  <p className="text-[10px] text-[var(--ink-faint)]">Purchased {selectedItem.purchasedAt}</p>
                </div>
                <div className="flex items-center gap-2">
                  {selectedItem.downloadable && (
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--emerald)]/10 text-[var(--emerald)] text-xs font-medium hover:bg-[var(--emerald)]/20 transition-colors">
                      <Download size={12} />
                      Download
                    </button>
                  )}
                  <button
                    onClick={() => toggleFavorite(selectedItem.id)}
                    className="p-2 rounded-lg hover:bg-[var(--bg-raised)] transition-colors"
                  >
                    <Heart size={16} className={favorites.has(selectedItem.id) ? "text-[var(--rose)] fill-[var(--rose)]" : "text-[var(--ink-muted)]"} />
                  </button>
                  <button onClick={() => setSelectedItem(null)} className="p-2 rounded-lg hover:bg-[var(--bg-raised)] transition-colors">
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Viewer Content */}
              <div className="flex-1 flex items-center justify-center p-8" style={{ background: `linear-gradient(135deg, ${selectedItem.thumb[0]}33, ${selectedItem.thumb[1]}33)` }}>
                {selectedItem.type === "video" ? (
                  <div className="w-full max-w-2xl aspect-video rounded-xl bg-black/50 border border-[var(--glass-border)] flex flex-col items-center justify-center gap-3">
                    <div className="w-16 h-16 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                      <Play size={28} className="text-[var(--accent)] ml-1" />
                    </div>
                    <p className="text-sm text-[var(--ink-muted)]">Video Player</p>
                    <p className="text-xs text-[var(--ink-faint)]">{selectedItem.duration}</p>
                  </div>
                ) : selectedItem.type === "audio" ? (
                  <div className="w-full max-w-md glass-card p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-[var(--accent)]/20 flex items-center justify-center mx-auto mb-4">
                      <Music size={32} className="text-[var(--accent)]" />
                    </div>
                    <h3 className="text-sm font-semibold mb-2">{selectedItem.title}</h3>
                    <div className="h-2 rounded-full bg-[var(--bg-raised)] overflow-hidden mb-2">
                      <div className="h-full w-2/5 rounded-full bg-[var(--accent)]" />
                    </div>
                    <div className="flex justify-between text-[10px] text-[var(--ink-faint)]">
                      <span>1:24</span>
                      <span>{selectedItem.duration}</span>
                    </div>
                  </div>
                ) : selectedItem.type === "photo" ? (
                  <div className="w-full max-w-lg aspect-[3/4] rounded-xl border border-[var(--glass-border)] flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${selectedItem.thumb[0]}, ${selectedItem.thumb[1]})` }}>
                    <div className="text-center">
                      <ImageIcon size={48} className="mx-auto text-white/30 mb-2" />
                      <p className="text-sm text-white/50">{selectedItem.size}</p>
                    </div>
                  </div>
                ) : (
                  <div className="glass-card p-8 text-center">
                    <Download size={48} className="mx-auto text-[var(--accent)] mb-4" />
                    <h3 className="text-sm font-semibold mb-1">{selectedItem.title}</h3>
                    <p className="text-xs text-[var(--ink-faint)] mb-4">{selectedItem.size}</p>
                    <button className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] text-sm font-bold hover:brightness-110 transition-all">
                      Download File
                    </button>
                  </div>
                )}
              </div>

              {/* Viewer Footer */}
              <div className="flex items-center justify-between p-4 border-t border-[var(--glass-border)]">
                <div className="flex items-center gap-4 text-xs text-[var(--ink-faint)]">
                  <span className="flex items-center gap-1"><Eye size={11} /> {selectedItem.views} views</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {selectedItem.purchasedAt}</span>
                  <span className="flex items-center gap-1 capitalize">{selectedItem.type}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Unlock size={11} className="text-[var(--emerald)]" />
                  <span className="text-[10px] text-[var(--emerald)] font-medium">Owned</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
