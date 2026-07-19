<?php
/**
 * The template for displaying 404 pages (not found)
 */

get_header(); ?>

<main class="max-w-4xl mx-auto py-24 px-4 sm:px-6 lg:px-8 text-center font-sans">
    
    <div class="space-y-8 max-w-xl mx-auto border border-primary/15 p-10 md:p-14 bg-white relative">
        <!-- Corner aesthetic accents -->
        <div class="absolute top-0 left-0 w-6 h-[1px] bg-black/30"></div>
        <div class="absolute top-0 left-0 w-[1px] h-6 bg-black/30"></div>
        <div class="absolute top-0 right-0 w-6 h-[1px] bg-black/30"></div>
        <div class="absolute top-0 right-0 w-[1px] h-6 bg-black/30"></div>
        <div class="absolute bottom-0 left-0 w-6 h-[1px] bg-black/30"></div>
        <div class="absolute bottom-0 left-0 w-[1px] h-6 bg-black/30"></div>
        <div class="absolute bottom-0 right-0 w-6 h-[1px] bg-black/30"></div>
        <div class="absolute bottom-0 right-0 w-[1px] h-6 bg-black/30"></div>

        <div class="space-y-4">
            <span class="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground italic">
                System Briefing Error • Code 404
            </span>
            <h1 class="text-4xl md:text-6xl font-nameplate text-primary leading-none">
                404 <span class="italic font-sans text-2xl align-middle text-primary/40 block md:inline mt-1 md:mt-0 md:ml-3">Not Registered</span>
            </h1>
            <p class="text-xs md:text-sm text-muted-foreground font-serif italic max-w-sm mx-auto leading-relaxed pt-2">
                "The statutory query or editorial bulletin you requested does not exist or has been archived in another digital chamber."
            </p>
        </div>

        <div class="h-px bg-primary/10 w-32 mx-auto"></div>

        <div class="space-y-6 pt-2">
            <p class="text-xs font-serif text-muted-foreground max-w-xs mx-auto">
                Search our comprehensive intelligence records or return to the main desk below.
            </p>

            <form role="search" method="get" class="search-form relative max-w-xs mx-auto" action="<?php echo esc_url( home_url( '/' ) ); ?>">
                <input type="search" class="w-full px-3 py-2.5 bg-muted text-xs focus:outline-none border border-transparent focus:border-primary/20 font-serif italic" placeholder="Search archives..." value="" name="s" required />
                <button type="submit" class="absolute right-2.5 top-3 text-muted-foreground hover:text-primary">
                    <i class="lucide-search w-3.5 h-3.5"></i>
                </button>
            </form>

            <div class="pt-2">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-block text-[10px] font-black uppercase tracking-[0.2em] bg-black text-white px-8 py-3.5 hover:bg-black/80 transition-all">
                    Return to Main Desk
                </a>
            </div>
        </div>
    </div>

</main>

<?php get_footer(); ?>
