<?php
/**
 * The sidebar containing the main widget area
 */
?>

<aside id="secondary" class="widget-area font-sans space-y-8">
    <?php if ( is_active_sidebar( 'sidebar-1' ) ) : ?>
        <?php dynamic_sidebar( 'sidebar-1' ); ?>
    <?php else : ?>
        
        <!-- Fallback Search Widget -->
        <section class="widget border border-primary/10 p-6 bg-white">
            <h3 class="text-xs font-black uppercase tracking-[0.2em] mb-4 pb-2 border-b border-primary/20">
                Search Intelligence
            </h3>
            <form role="search" method="get" class="search-form relative" action="<?php echo esc_url( home_url( '/' ) ); ?>">
                <input type="search" class="w-full px-3 py-2 bg-muted text-xs focus:outline-none border border-transparent focus:border-primary/20 font-serif italic" placeholder="Search archive..." value="<?php echo get_search_query(); ?>" name="s" />
                <button type="submit" class="absolute right-2.5 top-2.5 text-muted-foreground hover:text-primary">
                    <i class="lucide-search w-3.5 h-3.5"></i>
                </button>
            </form>
        </section>

        <!-- Fallback Disclaimer / Advisory Alert -->
        <section class="widget border-l-4 border-black border border-primary/10 p-6 bg-white space-y-4">
            <h3 class="text-xs font-black uppercase tracking-[0.2em] text-primary pb-2 border-b border-primary/10 flex items-center gap-1.5">
                <i class="lucide-shield-alert w-3.5 h-3.5"></i>
                <span>Ethical Dispatch Charter</span>
            </h3>
            <p class="text-[11px] text-muted-foreground font-serif leading-relaxed italic">
                E-Legal Advisor provides objective regulatory briefings and research tools. The briefs compiled in this publication are for educational records and scholarly citation. They do not constitute official statutory legal counsel or binding financial advisories.
            </p>
        </section>

        <!-- Fallback Category List -->
        <section class="widget border border-primary/10 p-6 bg-white">
            <h3 class="text-xs font-black uppercase tracking-[0.2em] mb-4 pb-2 border-b border-primary/20">
                Briefing Registries
            </h3>
            <ul class="space-y-2.5 text-xs font-semibold">
                <?php
                $categories = get_categories();
                foreach ( $categories as $cat ) :
                    ?>
                    <li class="flex justify-between items-center group">
                        <a href="<?php echo esc_url( get_category_link( $cat->term_id ) ); ?>" class="text-muted-foreground group-hover:text-primary transition-colors flex items-center gap-1">
                            <span class="w-1 h-1 bg-primary/20 rounded-full group-hover:bg-primary transition-colors"></span>
                            <span><?php echo esc_html( $cat->name ); ?></span>
                        </a>
                        <span class="text-[10px] text-muted-foreground/45 bg-muted px-2 py-0.5 font-mono">
                            <?php echo $cat->count; ?>
                        </span>
                    </li>
                <?php endforeach; ?>
            </ul>
        </section>

    <?php endif; ?>
</aside>
