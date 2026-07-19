/**
 * E-Legal Advisor Theme Interactions Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Header Navigation Menu Toggle ---
    const mobileMenuToggle = document.getElementById('wp-mobile-menu-toggle');
    const mobileMenu = document.getElementById('wp-mobile-menu');
    const menuIcon = document.getElementById('wp-menu-icon');

    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                if (menuIcon) {
                    menuIcon.className = 'lucide-x w-6 h-6';
                }
            } else {
                mobileMenu.classList.add('hidden');
                if (menuIcon) {
                    menuIcon.className = 'lucide-menu w-6 h-6';
                }
            }
        });
    }

    // --- 2. Return to Top Smooth Scrolling ---
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- 3. Reading Progress Bar & Left Margin ToC Reveal ---
    const progressBar = document.getElementById('reading-progress-bar');
    const desktopToc = document.getElementById('floating-toc-desktop');

    if (progressBar || desktopToc) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            
            if (docHeight > 0) {
                const scrollPercent = (scrollTop / docHeight) * 100;
                
                // Update Progress Bar
                if (progressBar) {
                    progressBar.style.transform = `scaleX(${scrollPercent / 100})`;
                }

                // Show Desktop ToC after scrolling down past the fold
                if (desktopToc) {
                    if (scrollTop > 400) {
                        desktopToc.classList.remove('opacity-0', 'pointer-events-none');
                        desktopToc.classList.add('opacity-100');
                    } else {
                        desktopToc.classList.remove('opacity-100');
                        desktopToc.classList.add('opacity-0', 'pointer-events-none');
                    }
                }
            }
        });
    }

    // --- 4. Table of Contents (ToC) Anchor Scroll & Active Observers ---
    const tocLinks = document.querySelectorAll('.toc-link, .mobile-toc-link');
    
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target-id');
            const element = document.getElementById(targetId);
            
            if (element) {
                // Smooth scroll with an offset for the sticky navigation bar
                const offset = 100;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = element.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update browser address bar state cleanly
                window.history.pushState(null, '', `#${targetId}`);

                // If mobile drawer was open, close it
                closeMobileTocDrawer();
            }
        });
    });

    // IntersectionObserver to highlight current active heading
    const headingsToObserve = [];
    tocLinks.forEach(link => {
        const targetId = link.getAttribute('data-target-id');
        const headingElement = document.getElementById(targetId);
        if (headingElement) {
            headingsToObserve.push(headingElement);
        }
    });

    if (headingsToObserve.length > 0 && 'IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '-100px 0px -70% 0px',
            threshold: 0
        };

        const headingObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeId = entry.target.getAttribute('id');
                    
                    // Highlight matching links
                    tocLinks.forEach(link => {
                        const targetId = link.getAttribute('data-target-id');
                        const isDesktop = link.classList.contains('toc-link');
                        const bullet = link.querySelector('.toc-bullet');
                        const arrow = link.querySelector('i');
                        
                        if (targetId === activeId) {
                            link.classList.remove('text-muted-foreground');
                            link.classList.add('text-primary', 'font-bold', 'translate-x-1');
                            if (bullet) {
                                bullet.classList.remove('bg-transparent');
                                bullet.classList.add('bg-primary');
                            }
                            if (arrow) {
                                arrow.classList.add('rotate-90', 'text-primary');
                            }
                        } else {
                            link.classList.add('text-muted-foreground');
                            link.classList.remove('text-primary', 'font-bold', 'translate-x-1');
                            if (bullet) {
                                bullet.classList.remove('bg-primary');
                                bullet.classList.add('bg-transparent');
                            }
                            if (arrow) {
                                arrow.classList.remove('rotate-90', 'text-primary');
                            }
                        }
                    });
                }
            });
        }, observerOptions);

        headingsToObserve.forEach(heading => headingObserver.observe(heading));
    }

    // --- 5. Mobile Table of Contents (ToC) Drawer ---
    const mobileTocToggle = document.getElementById('wp-mobile-toc-toggle');
    const mobileTocBackdrop = document.getElementById('wp-mobile-toc-backdrop');
    const mobileTocDrawer = document.getElementById('wp-mobile-toc-drawer');
    const mobileTocClose = document.getElementById('wp-mobile-toc-close');
    const mobileIconClosed = document.getElementById('mobile-toc-icon-closed');
    const mobileIconOpened = document.getElementById('mobile-toc-icon-opened');

    function openMobileTocDrawer() {
        if (mobileTocBackdrop && mobileTocDrawer) {
            mobileTocBackdrop.classList.remove('hidden');
            setTimeout(() => {
                mobileTocBackdrop.classList.remove('opacity-0');
                mobileTocBackdrop.classList.add('opacity-100');
                mobileTocDrawer.classList.remove('translate-x-full');
            }, 10);
            if (mobileIconClosed && mobileIconOpened) {
                mobileIconClosed.classList.add('hidden');
                mobileIconOpened.classList.remove('hidden');
            }
        }
    }

    function closeMobileTocDrawer() {
        if (mobileTocBackdrop && mobileTocDrawer) {
            mobileTocBackdrop.classList.remove('opacity-100');
            mobileTocBackdrop.classList.add('opacity-0');
            mobileTocDrawer.classList.add('translate-x-full');
            setTimeout(() => {
                mobileTocBackdrop.classList.add('hidden');
            }, 300);
            if (mobileIconClosed && mobileIconOpened) {
                mobileIconClosed.classList.remove('hidden');
                mobileIconOpened.classList.add('hidden');
            }
        }
    }

    if (mobileTocToggle) {
        mobileTocToggle.addEventListener('click', () => {
            const isOpen = !mobileTocDrawer.classList.contains('translate-x-full');
            if (isOpen) {
                closeMobileTocDrawer();
            } else {
                openMobileTocDrawer();
            }
        });
    }

    if (mobileTocClose) mobileTocClose.addEventListener('click', closeMobileTocDrawer);
    if (mobileTocBackdrop) mobileTocBackdrop.addEventListener('click', closeMobileTocDrawer);


    // --- 6. Dynamic AJAX Newsletter Subscription (Footer Form) ---
    const footerForm = document.getElementById('footer-newsletter-form');
    const footerInput = document.getElementById('footer-email-input');
    const footerSuccess = document.getElementById('footer-success-msg');
    const footerSendIcon = document.getElementById('footer-send-icon');
    const footerSpinner = document.getElementById('footer-spinner-icon');
    const footerError = document.getElementById('footer-validation-error');

    if (footerForm && footerInput) {
        footerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = footerInput.value.trim();
            
            // Validate email format
            const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!regex.test(email)) {
                showFooterError('Please enter a valid email format.');
                return;
            }

            hideFooterError();
            showFooterLoader();

            // Submit via AJAX
            const formData = new FormData();
            formData.append('action', 'elegal_subscribe');
            formData.append('email', email);
            formData.append('source', 'footer_form');
            formData.append('nonce', elegalThemeSettings.nonce);

            fetch(elegalThemeSettings.ajaxUrl, {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                hideFooterLoader();
                if (data.success) {
                    footerForm.classList.add('hidden');
                    footerSuccess.classList.remove('hidden');
                    localStorage.setItem('newsletter_subscribed', 'true');
                } else {
                    showFooterError(data.data.message || 'Error subscribing.');
                }
            })
            .catch(err => {
                hideFooterLoader();
                showFooterError('Connectivity error. Please try again.');
                console.error(err);
            });
        });
    }

    function showFooterError(msg) {
        if (footerError) {
            footerError.textContent = msg;
            footerError.classList.remove('hidden');
        }
    }
    function hideFooterError() {
        if (footerError) footerError.classList.add('hidden');
    }
    function showFooterLoader() {
        if (footerSendIcon && footerSpinner) {
            footerSendIcon.classList.add('hidden');
            footerSpinner.classList.remove('hidden');
        }
    }
    function hideFooterLoader() {
        if (footerSendIcon && footerSpinner) {
            footerSendIcon.classList.remove('hidden');
            footerSpinner.classList.add('hidden');
        }
    }


    // --- 7. Interactive Exit-Intent Subscription Modal Engine ---
    initExitIntentEngine();

    // --- 8. Interactive AI Chatbot Widget Engine ---
    initAIChatbotEngine();
});

// Social Share Helpers called inline in templates
function shareOnSocialPlatform(platform, url, title = '') {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    let targetUrl = '';

    if (platform === 'twitter') {
        targetUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
    } else if (platform === 'linkedin') {
        targetUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    } else if (platform === 'facebook') {
        targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    }

    if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer,width=600,height=400');
    }
}

function copyArticleUrlToClipboard(url, button) {
    navigator.clipboard.writeText(url).then(() => {
        const copyIcon = button.querySelector('#share-copy-link-icon');
        const checkIcon = button.querySelector('#share-copy-check-icon');
        
        if (copyIcon && checkIcon) {
            copyIcon.classList.add('hidden');
            checkIcon.classList.remove('hidden');
            setTimeout(() => {
                copyIcon.classList.remove('hidden');
                checkIcon.classList.add('hidden');
            }, 2500);
        }
    });
}

/**
 * Portable Exit Intent Engine for WordPress
 * Constructs the HTML elements dynamically so it remains 100% portable.
 */
function initExitIntentEngine() {
    // 1. Safeguard check: skip on admin dashboard or if already subscribed / dismissed
    if (window.location.pathname.indexOf('/wp-admin') !== -1) return;
    
    const isSubscribed = localStorage.getItem('newsletter_subscribed') === 'true';
    const isDismissed = localStorage.getItem('exit_intent_dismissed') === 'true';

    if (isSubscribed || isDismissed) return;

    // 2. Build the HTML Elements dynamically to inject into WordPress DOM
    const modalMarkup = `
        <div id="wp-exit-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 opacity-0 pointer-events-none transition-opacity duration-300">
            <!-- Backdrop Overlay -->
            <div id="wp-exit-backdrop" class="absolute inset-0 bg-black/75 backdrop-blur-sm"></div>

            <!-- Modal Panel -->
            <div class="relative w-full max-w-lg bg-[#fbfaf8] border border-black/20 p-8 md:p-10 shadow-2xl overflow-hidden z-10 text-black font-sans">
                <!-- Corner aesthetic markers -->
                <div class="absolute top-0 left-0 w-8 h-[1px] bg-black/40"></div>
                <div class="absolute top-0 left-0 w-[1px] h-8 bg-black/40"></div>
                <div class="absolute top-0 right-0 w-8 h-[1px] bg-black/40"></div>
                <div class="absolute top-0 right-0 w-[1px] h-8 bg-black/40"></div>
                <div class="absolute bottom-0 left-0 w-8 h-[1px] bg-black/40"></div>
                <div class="absolute bottom-0 left-0 w-[1px] h-8 bg-black/40"></div>
                <div class="absolute bottom-0 right-0 w-8 h-[1px] bg-black/40"></div>
                <div class="absolute bottom-0 right-0 w-[1px] h-8 bg-black/40"></div>

                <!-- Close Button -->
                <button id="wp-exit-close" class="absolute top-4 right-4 p-1.5 text-muted-foreground hover:text-black transition-colors focus:outline-none" aria-label="Close modal">
                    <i class="lucide-x w-5 h-5"></i>
                </button>

                <!-- Initial Subscriber State -->
                <div id="wp-exit-body" class="text-center space-y-6 pt-4">
                    <div class="inline-flex items-center justify-center w-14 h-14 rounded-full bg-black/5 text-black mb-2">
                        <i class="lucide-mail w-6 h-6 animate-pulse"></i>
                    </div>

                    <div class="space-y-2">
                        <span class="text-[10px] font-black uppercase tracking-[0.3em] text-black block">
                            Before You Leave
                        </span>
                        <h2 class="text-2xl md:text-3xl font-heading font-black text-black leading-tight">
                            Stay Ahead of the Shifts
                        </h2>
                        <p class="text-xs text-muted-foreground max-w-sm mx-auto font-serif italic">
                            Subscribe to our intelligence briefings and receive curated weekly summaries of crucial regulatory, financial, and legal moves.
                        </p>
                    </div>

                    <!-- Bullet list -->
                    <ul class="text-left max-w-xs mx-auto space-y-2 text-xs text-muted-foreground border-y border-black/10 py-4 font-serif">
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 bg-black shrink-0"></span>
                            <span>Weekly Editorial Briefings</span>
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 bg-black shrink-0"></span>
                            <span>Deep Regulatory Intelligence Reports</span>
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="w-1.5 h-1.5 bg-black shrink-0"></span>
                            <span>No clutter. Unsubscribe anytime.</span>
                        </li>
                    </ul>

                    <!-- Registration Form -->
                    <form id="wp-exit-form" class="space-y-3 pt-2">
                        <input
                            type="email"
                            id="wp-exit-email-input"
                            placeholder="Enter your professional email"
                            required
                            class="w-full px-4 py-3 bg-black/[0.02] border border-black/15 text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
                        />
                        <p id="wp-exit-error" class="hidden text-[11px] text-red-500 font-serif italic text-left px-1 mt-1"></p>

                        <button
                            type="submit"
                            id="wp-exit-submit-btn"
                            class="w-full flex items-center justify-center gap-2 bg-black text-white font-black text-xs uppercase tracking-widest py-3 hover:bg-black/90 active:scale-[0.98] transition-all"
                        >
                            <span id="wp-exit-btn-text">Access the Archives</span>
                            <i class="lucide-arrow-right w-4 h-4" id="wp-exit-btn-icon"></i>
                            <i class="lucide-loader-2 w-4 h-4 animate-spin hidden" id="wp-exit-btn-spinner"></i>
                        </button>
                    </form>

                    <!-- Privacy pledge -->
                    <div class="flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-wider text-muted-foreground/60">
                        <i class="lucide-shield-check w-3.5 h-3.5"></i>
                        <span>Your data is protected by strict encryption protocols</span>
                    </div>
                </div>

                <!-- Success State -->
                <div id="wp-exit-success" class="hidden text-center space-y-4 py-8">
                    <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 mb-2">
                        <i class="lucide-check w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-serif font-bold text-black">
                        Subscription Complete
                    </h3>
                    <p class="text-xs text-muted-foreground font-serif italic max-w-sm mx-auto">
                        Welcome to our exclusive intelligence archive. The upcoming briefing will arrive in your inbox shortly.
                    </p>
                </div>
            </div>
        </div>
    `;

    // Append the modal to the body
    const div = document.createElement('div');
    div.innerHTML = modalMarkup;
    document.body.appendChild(div.firstElementChild);

    const exitModal = document.getElementById('wp-exit-modal');
    const exitBackdrop = document.getElementById('wp-exit-backdrop');
    const exitClose = document.getElementById('wp-exit-close');
    const exitForm = document.getElementById('wp-exit-form');
    const exitInput = document.getElementById('wp-exit-email-input');
    const exitError = document.getElementById('wp-exit-error');
    const exitBody = document.getElementById('wp-exit-body');
    const exitSuccess = document.getElementById('wp-exit-success');
    const exitSubmitBtn = document.getElementById('wp-exit-submit-btn');
    const exitBtnText = document.getElementById('wp-exit-btn-text');
    const exitBtnIcon = document.getElementById('wp-exit-btn-icon');
    const exitBtnSpinner = document.getElementById('wp-exit-btn-spinner');

    let isTriggered = false;

    // Trigger actions
    function triggerModal() {
        if (isTriggered) return;
        isTriggered = true;
        cleanupEvents();
        
        if (exitModal) {
            exitModal.classList.remove('opacity-0', 'pointer-events-none');
            exitModal.classList.add('opacity-100');
        }
    }

    function dismissModal() {
        if (exitModal) {
            exitModal.classList.remove('opacity-100');
            exitModal.classList.add('opacity-0', 'pointer-events-none');
            localStorage.setItem('exit_intent_dismissed', 'true');
        }
    }

    // Event listeners
    if (exitClose) exitClose.addEventListener('click', dismissModal);
    if (exitBackdrop) exitBackdrop.addEventListener('click', dismissModal);

    // Desktop exit-intent detection
    function handleMouseLeave(e) {
        if (e.clientY < 15) {
            triggerModal();
        }
    }

    // Mobile scroll-up speed trigger
    let lastScrollY = window.scrollY;
    let hasScrolledDown = false;

    function handleScroll() {
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        if (totalHeight <= 0) return;
        
        const scrollPercent = (scrollY / totalHeight) * 100;

        if (scrollPercent > 35) {
            hasScrolledDown = true;
        }

        if (hasScrolledDown && lastScrollY - scrollY > 40 && scrollPercent < 80) {
            triggerModal();
        }

        lastScrollY = scrollY;
    }

    // Engaged timer fallback (60 seconds)
    const engagementTimer = setTimeout(triggerModal, 60000);

    function cleanupEvents() {
        document.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('scroll', handleScroll);
        clearTimeout(engagementTimer);
    }

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    // Form Submission
    if (exitForm && exitInput) {
        exitForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = exitInput.value.trim();

            const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!regex.test(email)) {
                if (exitError) {
                    exitError.textContent = 'Please enter a valid email format.';
                    exitError.classList.remove('hidden');
                }
                return;
            }

            if (exitError) exitError.classList.add('hidden');
            
            // Set loading
            if (exitBtnIcon && exitBtnSpinner && exitSubmitBtn) {
                exitBtnIcon.classList.add('hidden');
                exitBtnSpinner.classList.remove('hidden');
                exitSubmitBtn.disabled = true;
                if (exitBtnText) exitBtnText.textContent = 'Processing...';
            }

            // AJAX call to WordPress
            const formData = new FormData();
            formData.append('action', 'elegal_subscribe');
            formData.append('email', email);
            formData.append('source', 'exit_intent_modal');
            formData.append('nonce', elegalThemeSettings.nonce);

            fetch(elegalThemeSettings.ajaxUrl, {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    if (exitBody) exitBody.classList.add('hidden');
                    if (exitSuccess) exitSuccess.classList.remove('hidden');
                    localStorage.setItem('newsletter_subscribed', 'true');
                    setTimeout(dismissModal, 2500);
                } else {
                    resetSubmitButton();
                    if (exitError) {
                        exitError.textContent = data.data.message || 'Subscription error.';
                        exitError.classList.remove('hidden');
                    }
                }
            })
            .catch(err => {
                console.error(err);
                resetSubmitButton();
                if (exitError) {
                    exitError.textContent = 'Connectivity error. Please try again.';
                    exitError.classList.remove('hidden');
                }
            });
        });
    }

    function resetSubmitButton() {
        if (exitBtnIcon && exitBtnSpinner && exitSubmitBtn) {
            exitBtnIcon.classList.remove('hidden');
            exitBtnSpinner.classList.add('hidden');
            exitSubmitBtn.disabled = false;
            if (exitBtnText) exitBtnText.textContent = 'Access the Archives';
        }
    }
}

/**
 * Interactive Floating AI Chatbot Engine for WordPress Theme
 * Securely communicates with Express via localized admin-ajax.php elegal_gemini_chat action
 */
function initAIChatbotEngine() {
    const chatToggle = document.getElementById('elegal-ai-chat-toggle');
    const chatWindow = document.getElementById('elegal-ai-chat-window');
    const chatClose = document.getElementById('elegal-ai-chat-close');
    const chatForm = document.getElementById('elegal-ai-chat-form');
    const chatInput = document.getElementById('elegal-ai-chat-input');
    const chatMessages = document.getElementById('elegal-ai-chat-messages');
    const chatSuggestions = document.getElementById('elegal-chat-suggestions');
    const sendIcon = document.getElementById('elegal-chat-send-icon');
    const spinner = document.getElementById('elegal-chat-spinner');

    if (!chatToggle || !chatWindow) return;

    // Toggle Chat visibility
    chatToggle.addEventListener('click', () => {
        const isHidden = chatWindow.classList.contains('pointer-events-none');
        if (isHidden) {
            chatWindow.classList.remove('pointer-events-none', 'opacity-0', 'translate-y-4');
            chatWindow.classList.add('opacity-100', 'translate-y-0');
            if (chatInput) chatInput.focus();
        } else {
            chatWindow.classList.remove('opacity-100', 'translate-y-0');
            chatWindow.classList.add('pointer-events-none', 'opacity-0', 'translate-y-4');
        }
    });

    if (chatClose) {
        chatClose.addEventListener('click', () => {
            chatWindow.classList.remove('opacity-100', 'translate-y-0');
            chatWindow.classList.add('pointer-events-none', 'opacity-0', 'translate-y-4');
        });
    }

    // Suggestion chips
    const suggestions = document.querySelectorAll('.elegal-chat-suggest');
    suggestions.forEach(button => {
        button.addEventListener('click', () => {
            const promptText = button.textContent.trim().replace(/^"|"$/g, '');
            if (chatInput) {
                chatInput.value = promptText;
                // Auto trigger form submission
                if (chatForm) {
                    const event = new Event('submit', { cancelable: true });
                    chatForm.dispatchEvent(event);
                }
            }
        });
    });

    // Form submission
    if (chatForm && chatInput && chatMessages) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const prompt = chatInput.value.trim();
            if (!prompt) return;

            // Clear input
            chatInput.value = '';

            // Hide suggestion section once a user starts chatting
            if (chatSuggestions) {
                chatSuggestions.classList.add('hidden');
            }

            // Append user message
            appendChatMessage('User', prompt);

            // Set loading state
            setChatLoading(true);

            // Fetch AJAX from WordPress
            const formData = new FormData();
            formData.append('action', 'elegal_gemini_chat');
            formData.append('prompt', prompt);
            formData.append('nonce', elegalThemeSettings.nonce);

            fetch(elegalThemeSettings.ajaxUrl, {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                setChatLoading(false);
                if (data.success && data.data && data.data.text) {
                    appendChatMessage('AI Advisor', data.data.text);
                } else {
                    const errorMsg = data.data && data.data.message ? data.data.message : 'Advisor is temporarily offline. Please try again later.';
                    appendChatMessage('System Error', errorMsg);
                }
            })
            .catch(err => {
                console.error(err);
                setChatLoading(false);
                appendChatMessage('System Error', 'Connectivity lost. Please check your internet connection.');
            });
        });
    }

    function setChatLoading(isLoading) {
        if (isLoading) {
            if (sendIcon) sendIcon.classList.add('hidden');
            if (spinner) spinner.classList.remove('hidden');
            if (chatInput) chatInput.disabled = true;
        } else {
            if (sendIcon) sendIcon.classList.remove('hidden');
            if (spinner) spinner.classList.add('hidden');
            if (chatInput) {
                chatInput.disabled = false;
                chatInput.focus();
            }
        }
    }

    function appendChatMessage(sender, text) {
        if (!chatMessages) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = 'flex flex-col gap-1 max-w-[85%]';
        
        if (sender === 'User') {
            msgDiv.classList.add('ml-auto', 'items-end');
            msgDiv.innerHTML = `
                <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">You</span>
                <div class="bg-[#2271b1] text-white p-3 rounded-lg shadow-sm leading-relaxed text-right">
                    ${escapeHTML(text)}
                </div>
            `;
        } else if (sender === 'System Error') {
            msgDiv.classList.add('mr-auto', 'items-start');
            msgDiv.innerHTML = `
                <span class="text-[9px] font-bold text-red-500 uppercase tracking-wider">System Error</span>
                <div class="bg-red-50 border border-red-100 text-red-700 p-3 rounded-lg shadow-sm leading-relaxed">
                    ${escapeHTML(text)}
                </div>
            `;
        } else {
            msgDiv.classList.add('mr-auto', 'items-start');
            // Format some basic markdown like newlines to paragraphs
            const formattedText = text
                .split('\n\n')
                .map(p => `<p class="mb-1.5 last:mb-0">${escapeHTML(p)}</p>`)
                .join('');

            msgDiv.innerHTML = `
                <span class="text-[9px] font-bold text-[#2271b1] uppercase tracking-wider">AI Advisor</span>
                <div class="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-[#2c3338] leading-relaxed">
                    ${formattedText}
                </div>
            `;
        }

        chatMessages.appendChild(msgDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}
