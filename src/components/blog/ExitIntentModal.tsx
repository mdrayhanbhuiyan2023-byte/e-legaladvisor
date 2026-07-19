import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, ArrowRight, ShieldCheck, Loader2, Check } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';

export default function ExitIntentModal() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [validationError, setValidationError] = useState('');

  // 1. Don't show modal on admin pages
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminPage) return;

    // Check if user has already subscribed or dismissed the modal
    const isSubscribedAlready = localStorage.getItem('newsletter_subscribed') === 'true';
    const isDismissed = localStorage.getItem('exit_intent_dismissed') === 'true';
    
    if (isSubscribedAlready || isDismissed) return;

    let lastScrollY = window.scrollY;
    let hasScrolledDown = false;

    // Desktop: Trigger on mouse leave
    const handleMouseLeave = (e: MouseEvent) => {
      // clientY < 15 means cursor has moved up towards the browser chrome (address bar/tabs)
      if (e.clientY < 15) {
        triggerModal();
      }
    };

    // Mobile/Tablet fallback: Trigger on scroll-up after scrolling down at least 30% of page
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (totalHeight <= 0) return;
      
      const scrollPercent = (scrollY / totalHeight) * 100;

      // Track if user has scrolled down significantly
      if (scrollPercent > 35) {
        hasScrolledDown = true;
      }

      // If user has scrolled down and then starts scrolling up relatively fast, trigger
      if (hasScrolledDown && lastScrollY - scrollY > 40 && scrollPercent < 80) {
        triggerModal();
      }

      lastScrollY = scrollY;
    };

    // Timeout fallback: trigger if user is highly engaged (e.g., reading for 60 seconds)
    const timer = setTimeout(() => {
      triggerModal();
    }, 60000);

    const triggerModal = () => {
      setIsOpen(true);
      // Remove event listeners immediately so we don't trigger multiple times
      cleanup();
    };

    const cleanup = () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    return cleanup;
  }, [isAdminPage]);

  const handleDismiss = () => {
    setIsOpen(false);
    // Set a flag to not show again for this browser session/session duration
    localStorage.setItem('exit_intent_dismissed', 'true');
  };

  const validateEmail = (val: string) => {
    if (!val) {
      return 'Email is required';
    }
    const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!regex.test(val.trim())) {
      return 'Please enter a valid email format';
    }
    return '';
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (validationError) {
      setValidationError(validateEmail(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateEmail(email);
    if (error) {
      setValidationError(error);
      return;
    }

    setValidationError('');
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'subscribers'), {
        email: email.trim().toLowerCase(),
        createdAt: serverTimestamp(),
        source: 'exit_intent_modal'
      });
      
      setIsSubscribed(true);
      localStorage.setItem('newsletter_subscribed', 'true');
      toast.success('Thank you for subscribing! Welcome aboard.');
      
      // Auto-close modal after 2.5 seconds upon success
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);

    } catch (err) {
      console.error('Subscription error:', err);
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAdminPage) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg bg-background border border-primary/20 p-8 md:p-10 shadow-2xl overflow-hidden z-10"
          >
            {/* Elegant corner accent borders - editorial theme */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-primary/40" />
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-primary/40" />
            <div className="absolute top-0 right-0 w-8 h-[1px] bg-primary/40" />
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-primary/40" />
            <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-primary/40" />
            <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-primary/40" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-primary/40" />
            <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-primary/40" />

            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-primary transition-colors focus:outline-none"
              id="exit-modal-close"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="text-center space-y-6 pt-4">
              {!isSubscribed ? (
                <>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/5 text-primary mb-2">
                    <Mail className="w-6 h-6 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary block">
                      Before You Leave
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground leading-tight">
                      Stay Ahead of the Shifts
                    </h2>
                    <p className="text-xs text-muted-foreground max-w-sm mx-auto font-serif italic">
                      Subscribe to our intelligence briefings and receive curated weekly summaries of crucial regulatory, financial, and legal moves.
                    </p>
                  </div>

                  {/* Bullet Benefits */}
                  <ul className="text-left max-w-xs mx-auto space-y-2 text-xs text-muted-foreground border-y border-primary/10 py-4 font-serif">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary shrink-0" />
                      <span>Weekly Editorial Briefings</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary shrink-0" />
                      <span>Deep Regulatory Intelligence Reports</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary shrink-0" />
                      <span>No clutter. Unsubscribe anytime.</span>
                    </li>
                  </ul>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Enter your professional email"
                        value={email}
                        onChange={handleEmailChange}
                        className={`w-full px-4 py-3 bg-muted/30 border text-xs focus:outline-none transition-all ${
                          validationError
                            ? 'border-red-500 focus:ring-1 focus:ring-red-500 text-red-500'
                            : 'border-primary/15 focus:border-primary focus:ring-1 focus:ring-primary'
                        }`}
                        id="exit-intent-email-input"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    
                    {validationError && (
                      <p className="text-[11px] text-red-500 font-serif italic text-left px-1">
                        {validationError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 bg-primary text-background font-black text-xs uppercase tracking-widest py-3 hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-50"
                      id="exit-intent-subscribe-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Access the Archives</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Privacy Guarantee */}
                  <div className="flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-wider text-muted-foreground/60">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Your data is protected by strict encryption protocols</span>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-4 py-8"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mb-2">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground">
                    Subscription Complete
                  </h3>
                  <p className="text-xs text-muted-foreground font-serif italic max-w-sm mx-auto">
                    Welcome to our exclusive intelligence archive. The upcoming briefing will arrive in your inbox shortly.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
