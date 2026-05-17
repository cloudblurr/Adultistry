"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart, X, Sparkles, Crown, Flame, Gift, Tag, Zap,
  Play, Image as ImageIcon, Music, Package, ChevronRight,
  Star, Check, CreditCard, Trash2, Plus, Minus,
} from "lucide-react";

/* ── Mock Data (replace with API) ─────────────────────── */

type StoreProduct = {
  id: string;
  title: string;
  description: string;
  priceCents: number;
  type: "video" | "photo" | "audio" | "bundle" | "perk";
  thumb: [string, string];
  badge?: string;
  rating?: number;
  sold?: number;
  featured?: boolean;
};

type CartItem = StoreProduct & { quantity: number };

const mockProducts: StoreProduct[] = [
  { id: "sp-1", title: "Exclusive Studio Session", description: "Full uncut studio recording with behind-the-scenes commentary.", priceCents: 1999, type: "video", thumb: ["#6b21a8", "#1e1b4b"], badge: "NEW", rating: 4.9, sold: 142, featured: true },
  { id: "sp-2", title: "Midnight Collection", description: "12 premium high-res photos from the midnight series.", priceCents: 1499, type: "photo", thumb: ["#7c2d12", "#1c1917"], badge: "HOT", rating: 4.8, sold: 89 },
  { id: "sp-3", title: "Voice Notes Vol. 3", description: "Personal voice recordings — intimate thoughts and updates.", priceCents: 999, type: "audio", thumb: ["#164e63", "#0c0a09"], rating: 4.7, sold: 67 },
  { id: "sp-4", title: "The Platinum Bundle", description: "25 videos, 50 photos, 10 audio clips. Best value.", priceCents: 4999, type: "bundle", thumb: ["#713f12", "#1c1917"], badge: "BEST VALUE", rating: 5.0, sold: 234, featured: true },
  { id: "sp-5", title: "Priority DM Access", description: "Get your messages seen first. 30-day perk.", priceCents: 799, type: "perk", thumb: ["#4c1d95", "#09090b"], rating: 4.6, sold: 312 },
  { id: "sp-6", title: "Custom Content Request", description: "Request a personalized piece of content made just for you.", priceCents: 4999, type: "perk", thumb: ["#831843", "#09090b"], badge: "PREMIUM", rating: 5.0, sold: 45 },
  { id: "sp-7", title: "BTS Extended Cut", description: "Extended behind-the-scenes footage from the latest shoot.", priceCents: 1299, type: "video", thumb: ["#3f6212", "#0c0a09"], rating: 4.5, sold: 78 },
  { id: "sp-8", title: "Anniversary Collection", description: "Limited edition anniversary content pack.", priceCents: 2499, type: "bundle", thumb: ["#9f1239", "#1c1917"], badge: "LIMITED", rating: 4.9, sold: 156 },
];

const mockBundles = [
  { id: "b-1", title: "Starter Pack", description: "5 videos + 10 photos", priceCents: 2999, originalCents: 4500, items: 15, thumb: ["#1e40af", "#0f172a"] },
  { id: "b-2", title: "VIP Experience", description: "All content + Priority DM + Custom Request", priceCents: 8999, originalCents: 14997, items: 50, thumb: ["#7c2d12", "#1c1917"] },
  { id: "b-3", title: "Monthly Mystery Box", description: "Surprise content delivered weekly", priceCents: 1999, originalCents: 3500, items: 12, thumb: ["#4c1d95", "#09090b"] },
];

const mockDeals = [
  { id: "d-1", title: "Flash Sale: 40% Off Videos", description: "All video content at steep discount", discount: 40, endsIn: "2h 34m", thumb: ["#dc2626", "#1c1917"] },
  { id: "d-2", title: "Buy 2 Get 1 Free", description: "Any photo sets — mix and match", discount: 33, endsIn: "5d 12h", thumb: ["#d97706", "#1c1917"] },
];

const categories = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "video", label: "Videos", icon: Play },
  { id: "photo", label: "Photos", icon: ImageIcon },
  { id: "audio", label: "Audio", icon: Music },
  { id: "bundle", label: "Bundles", icon: Package },
  { id: "perk", label: "Perks", icon: Crown },
];

/* ── Component ──────────────────────────────────────── */

export default function StoreClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const filteredProducts = activeCategory === "all"
    ? mockProducts
    : mockProducts.filter((p) => p.type === activeCategory);

  const cartTotal = cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product: StoreProduct) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function updateQuantity(id: string, delta: number) {
    setCart((prev) => prev.map((i) => {
      if (i.id !== id) return i;
      const newQ = i.quantity + delta;
      return newQ <= 0 ? i : { ...i, quantity: newQ };
    }).filter((i) => i.quantity > 0));
  }

  const typeIcon = (type: string) => {
    switch (type) {
      case "video": return <Play size={12} />;
      case "photo": return <ImageIcon size={12} />;
      case "audio": return <Music size={12} />;
      case "bundle": return <Package size={12} />;
      case "perk": return <Crown size={12} />;
      default: return <Sparkles size={12} />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      {/* ── Header ──────────────────────────────────────── */}
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1">Exclusive Content</p>
          <h1 className="text-3xl font-bold tracking-tight">Store</h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">Premium content, bundles, and perks</p>
        </div>
        <button
          onClick={() => setShowCart(true)}
          className="relative flex items-center gap-2 glass-card px-4 py-2.5 hover:border-[var(--accent)]/30 transition-colors"
        >
          <ShoppingCart size={18} className="text-[var(--accent)]" />
          <span className="text-sm font-medium">Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--accent)] text-[var(--bg-base)] text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* ── Featured Banner ─────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-gradient-to-br from-[var(--accent-dim)] via-[var(--bg-surface)] to-[var(--rose-dim)] p-6 md:p-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} className="text-[var(--rose)]" />
            <span className="text-xs font-semibold text-[var(--rose)] uppercase tracking-wider">Featured Drop</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">The Platinum Bundle</h2>
          <p className="text-sm text-[var(--ink-muted)] max-w-md mb-4">25 exclusive videos, 50 high-res photos, and 10 personal audio clips. The ultimate collection at an unbeatable price.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => addToCart(mockProducts.find(p => p.id === "sp-4")!)}
              className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] text-sm font-bold hover:brightness-110 transition-all"
            >
              Add to Cart — $49.99
            </button>
            <div className="flex items-center gap-1 text-xs text-[var(--ink-muted)]">
              <Star size={12} className="text-[var(--amber)] fill-[var(--amber)]" />
              <span>5.0 • 234 sold</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Active Deals ────────────────────────────────── */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Tag size={14} className="text-[var(--rose)]" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Active Deals</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {mockDeals.map((deal) => (
            <div key={deal.id} className="glass-card p-4 border-[var(--rose)]/10 hover:border-[var(--rose)]/25 transition-colors group">
              <div className="flex items-start justify-between mb-2">
                <span className="px-2 py-0.5 rounded-full bg-[var(--rose)]/15 text-[var(--rose)] text-[10px] font-bold">{deal.discount}% OFF</span>
                <span className="text-[10px] text-[var(--ink-faint)]">Ends in {deal.endsIn}</span>
              </div>
              <h3 className="text-sm font-semibold mb-0.5">{deal.title}</h3>
              <p className="text-xs text-[var(--ink-muted)]">{deal.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bundles ─────────────────────────────────────── */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Gift size={14} className="text-[var(--accent)]" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Bundles</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {mockBundles.map((bundle) => (
            <div key={bundle.id} className="glass-card p-4 hover:border-[var(--accent)]/20 transition-colors group">
              <div className="w-full h-20 rounded-lg mb-3 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${bundle.thumb[0]}, ${bundle.thumb[1]})` }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Package size={24} className="text-white/40" />
                </div>
                <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/50 text-[9px] text-white/80 font-medium">{bundle.items} items</div>
              </div>
              <h3 className="text-sm font-semibold">{bundle.title}</h3>
              <p className="text-xs text-[var(--ink-muted)] mb-2">{bundle.description}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[var(--accent)]">${(bundle.priceCents / 100).toFixed(2)}</span>
                <span className="text-xs text-[var(--ink-faint)] line-through">${(bundle.originalCents / 100).toFixed(2)}</span>
              </div>
              <button
                onClick={() => addToCart({ id: bundle.id, title: bundle.title, description: bundle.description, priceCents: bundle.priceCents, type: "bundle", thumb: bundle.thumb as [string, string] })}
                className="mt-3 w-full py-2 rounded-lg border border-[var(--accent)]/30 text-[var(--accent)] text-xs font-semibold hover:bg-[var(--accent-dim)] transition-colors"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── Category Filter ─────────────────────────────── */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                active
                  ? "bg-[var(--accent)] text-[var(--bg-base)]"
                  : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)]/20"
              }`}
            >
              <Icon size={13} />
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* ── Product Grid ────────────────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.article
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="glass-card overflow-hidden group hover:border-[var(--accent)]/20 transition-colors"
            >
              {/* Thumbnail */}
              <div className="relative h-36 overflow-hidden" style={{ background: `linear-gradient(135deg, ${product.thumb[0]}, ${product.thumb[1]})` }}>
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                  {typeIcon(product.type)}
                  <span className="sr-only">{product.type}</span>
                </div>
                {product.badge && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[var(--accent)] text-[var(--bg-base)] text-[9px] font-bold uppercase">
                    {product.badge}
                  </span>
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 text-[10px] text-white/80">
                  {typeIcon(product.type)}
                  <span className="capitalize">{product.type}</span>
                </div>
              </div>
              {/* Details */}
              <div className="p-4">
                <h3 className="text-sm font-semibold mb-1 line-clamp-1">{product.title}</h3>
                <p className="text-xs text-[var(--ink-muted)] line-clamp-2 mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-base font-bold text-[var(--accent)]">${(product.priceCents / 100).toFixed(2)}</span>
                    {product.rating && (
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={10} className="text-[var(--amber)] fill-[var(--amber)]" />
                        <span className="text-[10px] text-[var(--ink-faint)]">{product.rating} • {product.sold} sold</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-xs font-semibold hover:brightness-110 transition-all"
                  >
                    <Plus size={12} />
                    Add
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* ── Cart Drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowCart(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-[var(--bg-surface)] border-l border-[var(--glass-border)] flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--glass-border)]">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={18} className="text-[var(--accent)]" />
                  <h2 className="text-lg font-bold">Your Cart</h2>
                  <span className="text-xs text-[var(--ink-faint)]">({cartCount})</span>
                </div>
                <button onClick={() => setShowCart(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-raised)] transition-colors">
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart size={32} className="mx-auto text-[var(--ink-faint)] mb-3" />
                    <p className="text-sm text-[var(--ink-muted)]">Your cart is empty</p>
                    <p className="text-xs text-[var(--ink-faint)] mt-1">Browse the store to add items</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="glass-card p-3 flex gap-3">
                      <div className="w-14 h-14 rounded-lg shrink-0" style={{ background: `linear-gradient(135deg, ${item.thumb[0]}, ${item.thumb[1]})` }} />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold line-clamp-1">{item.title}</h4>
                        <p className="text-[10px] text-[var(--ink-faint)] capitalize">{item.type}</p>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-xs font-bold text-[var(--accent)]">${(item.priceCents / 100).toFixed(2)}</span>
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="w-5 h-5 rounded flex items-center justify-center bg-[var(--bg-raised)] hover:bg-[var(--bg-overlay)] transition-colors">
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="w-5 h-5 rounded flex items-center justify-center bg-[var(--bg-raised)] hover:bg-[var(--bg-overlay)] transition-colors">
                              <Plus size={10} />
                            </button>
                            <button onClick={() => removeFromCart(item.id)} className="w-5 h-5 rounded flex items-center justify-center text-[var(--rose)] hover:bg-[var(--rose-dim)] transition-colors ml-1">
                              <Trash2 size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-4 border-t border-[var(--glass-border)] space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--ink-muted)]">Subtotal</span>
                    <span className="font-bold">${(cartTotal / 100).toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => { setShowCart(false); setShowCheckout(true); }}
                    className="w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <CreditCard size={16} />
                    Checkout with Rampe
                  </button>
                  <p className="text-[10px] text-[var(--ink-faint)] text-center">Secure payments powered by Rampe.io</p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Checkout Modal ──────────────────────────────── */}
      <AnimatePresence>
        {showCheckout && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowCheckout(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-[var(--bg-surface)] border border-[var(--glass-border)] rounded-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-[var(--glass-border)]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap size={18} className="text-[var(--accent)]" />
                      <h2 className="text-lg font-bold">Checkout</h2>
                    </div>
                    <button onClick={() => setShowCheckout(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-raised)]">
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Order Summary */}
                  <div className="space-y-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-[var(--ink-muted)] truncate pr-4">{item.title} x{item.quantity}</span>
                        <span className="font-medium shrink-0">${((item.priceCents * item.quantity) / 100).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t border-[var(--glass-border)] pt-2 flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-[var(--accent)]">${(cartTotal / 100).toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Payment placeholder (Rampe.io integration point) */}
                  <div className="glass-card p-4 border-dashed border-[var(--accent)]/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard size={14} className="text-[var(--accent)]" />
                      <span className="text-xs font-semibold text-[var(--accent)]">Rampe.io Payment Gateway</span>
                    </div>
                    <p className="text-xs text-[var(--ink-faint)]">Payment form will render here via Rampe.io SDK integration. Supports cards, wallets, and crypto.</p>
                    <div className="mt-3 space-y-2">
                      <div className="h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--glass-border)] flex items-center px-3">
                        <span className="text-xs text-[var(--ink-faint)]">•••• •••• •••• 4242</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--glass-border)] flex items-center px-3">
                          <span className="text-xs text-[var(--ink-faint)]">MM/YY</span>
                        </div>
                        <div className="h-10 rounded-lg bg-[var(--bg-raised)] border border-[var(--glass-border)] flex items-center px-3">
                          <span className="text-xs text-[var(--ink-faint)]">CVC</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => { setShowCheckout(false); setCart([]); }}
                    className="w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={16} />
                    Complete Purchase — ${(cartTotal / 100).toFixed(2)}
                  </button>
                  <p className="text-[10px] text-[var(--ink-faint)] text-center">By completing this purchase you agree to the terms of service. All sales are final.</p>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
