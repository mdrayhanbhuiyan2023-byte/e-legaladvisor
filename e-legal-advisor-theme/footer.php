<footer class="bg-[#1a1a1a] text-[#fbfaf8] border-t border-primary/20 pt-16 pb-12 font-sans">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            <!-- Brand Column -->
            <div class="lg:col-span-4 space-y-6">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-block">
                    <h3 class="text-xl md:text-2xl font-nameplate text-white uppercase tracking-wider">
                        E-LEGAL <span class="italic">ADVISOR</span>
                    </h3>
                </a>
                <p class="text-xs text-white/50 leading-relaxed font-serif italic max-w-sm">
                    "Providing the definitive record of legal, scholarship, and financial shifts across the North American continent."
                </p>
                <div class="flex items-center gap-4 pt-2 text-white/40">
                    <a href="#" class="hover:text-white transition-colors"><i class="lucide-facebook w-4 h-4"></i></a>
                    <a href="#" class="hover:text-white transition-colors"><i class="lucide-twitter w-4 h-4"></i></a>
                    <a href="#" class="hover:text-white transition-colors"><i class="lucide-linkedin w-4 h-4"></i></a>
                    <a href="#" class="hover:text-white transition-colors"><i class="lucide-instagram w-4 h-4"></i></a>
                </div>
            </div>

            <!-- Links Column (WordPress Widgets) -->
            <div class="lg:col-span-4 grid grid-cols-2 gap-8">
                <?php if ( is_active_sidebar( 'footer-col-1' ) ) : ?>
                    <?php dynamic_sidebar( 'footer-col-1' ); ?>
                <?php else : ?>
                    <div>
                        <h4 class="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">Briefings</h4>
                        <ul class="space-y-2 text-xs font-serif text-white/60">
                            <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="hover:text-white transition-all">Latest Bulletins</a></li>
                            <li><a href="#" class="hover:text-white transition-all">Loans & Credit</a></li>
                            <li><a href="#" class="hover:text-white transition-all">Scholarships Registry</a></li>
                        </ul>
                    </div>
                <?php endif; ?>

                <?php if ( is_active_sidebar( 'footer-col-2' ) ) : ?>
                    <?php dynamic_sidebar( 'footer-col-2' ); ?>
                <?php else : ?>
                    <div>
                        <h4 class="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">Protocols</h4>
                        <ul class="space-y-2 text-xs font-serif text-white/60">
                            <li><a href="#" class="hover:text-white transition-all">Privacy Policy</a></li>
                            <li><a href="#" class="hover:text-white transition-all">Terms of Service</a></li>
                            <li><a href="#" class="hover:text-white transition-all">Ethical Charter</a></li>
                        </ul>
                    </div>
                <?php endif; ?>
            </div>

            <!-- Intelligence Briefing Form -->
            <div class="lg:col-span-4 space-y-4 text-left">
                <h4 class="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Intelligence Briefing</h4>
                
                <!-- Subscription Success Container -->
                <div id="footer-success-msg" class="hidden flex items-center gap-3 text-emerald-400 bg-emerald-950/30 p-4 border border-emerald-900/50">
                    <i class="lucide-check w-5 h-5 shrink-0"></i>
                    <div class="text-xs font-serif">
                        <p class="font-bold">Subscription Confirmed</p>
                        <p class="opacity-70 mt-0.5">Welcome to the legal & intelligence registry archive.</p>
                    </div>
                </div>

                <!-- Form Container -->
                <form id="footer-newsletter-form" class="space-y-3">
                    <div class="relative border-b border-white/20 focus-within:border-white transition-colors py-1">
                        <input 
                            type="email" 
                            id="footer-email-input"
                            placeholder="Email Address" 
                            required
                            class="w-full bg-transparent border-none py-2 pr-10 text-[12px] focus:outline-none font-serif italic text-white placeholder:text-white/30"
                        />
                        <button 
                            type="submit" 
                            id="footer-subscribe-btn"
                            class="absolute right-0 bottom-2 text-white/40 hover:text-white transition-colors"
                            aria-label="Submit subscription"
                        >
                            <i class="lucide-send w-4 h-4" id="footer-send-icon"></i>
                            <i class="lucide-loader-2 w-4 h-4 animate-spin hidden" id="footer-spinner-icon"></i>
                        </button>
                    </div>
                    
                    <!-- Form Error Display -->
                    <p id="footer-validation-error" class="hidden text-[10px] text-red-400 font-serif italic mt-1 animate-pulse"></p>

                    <p class="text-[8px] font-black uppercase tracking-widest opacity-30 mt-1">
                        By subscribing, you agree to our ethical charter and data registry protocols.
                    </p>
                </form>
            </div>
        </div>

        <!-- Back to Top & Copyright -->
        <div class="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40">
            <p class="text-[9px] font-black uppercase tracking-widest text-center md:text-left">
                &copy; <?php echo date('Y'); ?> E-Legal Advisor. All Rights Reserved. North American Registry.
            </p>
            <button id="scroll-to-top-btn" class="flex items-center gap-2 hover:text-white transition-colors focus:outline-none" aria-label="Scroll to top">
                <span class="text-[9px] font-black uppercase tracking-widest">Return to Top</span>
                <i class="lucide-arrow-up w-3.5 h-3.5 border border-white/10 rounded-full p-0.5"></i>
            </button>
        </div>
    </div>
</footer>

<!-- Floating AI Chatbot Button -->
<button id="elegal-ai-chat-toggle" class="fixed bottom-6 right-6 w-14 h-14 bg-[#1a1a1a] hover:bg-black text-white rounded-full flex items-center justify-center shadow-2xl border border-white/10 transition-all duration-300 z-50 hover:scale-105 active:scale-95 group focus:outline-none" aria-label="Ask AI Advisor">
    <span class="absolute right-16 bg-[#1a1a1a] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-xl">
        Ask AI Advisor
    </span>
    <i class="lucide-sparkles w-5 h-5 text-white group-hover:rotate-12 transition-transform"></i>
</button>

<!-- AI Chatbot Window -->
<div id="elegal-ai-chat-window" class="fixed bottom-24 right-6 w-[92vw] sm:w-[380px] h-[520px] max-h-[70vh] bg-white rounded-xl shadow-2xl border border-black/10 flex flex-col overflow-hidden transition-all duration-300 transform translate-y-4 opacity-0 pointer-events-none z-50">
    <!-- Header -->
    <div class="bg-[#1a1a1a] text-white p-4 flex items-center justify-between border-b border-black/20 shrink-0">
        <div class="flex items-center gap-2.5">
            <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <div class="text-left">
                <h4 class="text-xs font-black uppercase tracking-wider leading-none">E-Legal AI Advisor</h4>
                <p class="text-[9px] text-white/50 font-serif italic mt-1 leading-none">Automated Financial & Law Briefs</p>
            </div>
        </div>
        <button id="elegal-ai-chat-close" class="text-white/40 hover:text-white transition-colors focus:outline-none">
            <i class="lucide-x w-4 h-4"></i>
        </button>
    </div>

    <!-- Messages Area -->
    <div id="elegal-ai-chat-messages" class="flex-grow p-4 bg-[#fbfaf8] overflow-y-auto space-y-4 font-sans text-[12px] text-left">
        <!-- Initial Advisor Greeting -->
        <div class="flex flex-col gap-1 max-w-[85%] text-left">
            <span class="text-[9px] font-bold text-slate-400 uppercase tracking-wider">AI Advisor</span>
            <div class="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-[#2c3338] leading-relaxed">
                Welcome. Ask me any questions about loans, scholarships, credit cards, insurance, or regulatory updates. I search our legal indexes instantly.
                <p class="text-[10px] text-slate-400 font-serif italic mt-1.5 border-t border-slate-50 pt-1.5">Note: Informational briefs, not formal legal or financial advice.</p>
            </div>
        </div>

        <!-- Suggestion Chips -->
        <div id="elegal-chat-suggestions" class="pt-2 pb-1 flex flex-col gap-2">
            <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Suggested Queries:</p>
            <div class="flex flex-col gap-1.5">
                <button class="elegal-chat-suggest bg-white hover:bg-slate-50 text-[#2c3338] hover:text-[#2271b1] border border-slate-200 px-3 py-2 rounded text-[11px] font-serif italic shadow-sm transition-colors cursor-pointer text-left">
                    "Tell me about federal scholarship programs."
                </button>
                <button class="elegal-chat-suggest bg-white hover:bg-slate-50 text-[#2c3338] hover:text-[#2271b1] border border-slate-200 px-3 py-2 rounded text-[11px] font-serif italic shadow-sm transition-colors cursor-pointer text-left">
                    "Are there bad credit loans available?"
                </button>
                <button class="elegal-chat-suggest bg-white hover:bg-slate-50 text-[#2c3338] hover:text-[#2271b1] border border-slate-200 px-3 py-2 rounded text-[11px] font-serif italic shadow-sm transition-colors cursor-pointer text-left">
                    "What are high-CPC AdSense categories?"
                </button>
            </div>
        </div>
    </div>

    <!-- Input Bar -->
    <form id="elegal-ai-chat-form" class="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0">
        <input 
            type="text" 
            id="elegal-ai-chat-input"
            placeholder="Type your message..." 
            required
            class="flex-grow bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#2271b1] text-[#2c3338]"
        />
        <button 
            type="submit" 
            id="elegal-ai-chat-send"
            class="bg-[#1a1a1a] hover:bg-black text-white p-2.5 rounded-lg transition-colors flex items-center justify-center shrink-0 shadow-sm focus:outline-none cursor-pointer"
        >
            <i class="lucide-send w-3.5 h-3.5" id="elegal-chat-send-icon"></i>
            <i class="lucide-loader w-3.5 h-3.5 animate-spin hidden" id="elegal-chat-spinner"></i>
        </button>
    </form>
</div>

<?php wp_footer(); ?>
</body>
</html>
