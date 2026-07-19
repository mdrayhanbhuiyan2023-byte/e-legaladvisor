<?php
/**
 * The template for displaying all single posts
 */

get_header(); ?>

<!-- 1. Slim Fixed Reading Progress Bar at the Top -->
<div id="reading-progress-bar" class="fixed top-0 left-0 right-0 h-[3px] bg-black origin-left z-[9999] shadow-[0_1px_5px_rgba(0,0,0,0.3)] transition-all" style="transform: scaleX(0);"></div>

<?php
if ( have_posts() ) :
    while ( have_posts() ) : the_post();
        // Fetch dynamic headings for the Table of Contents
        $toc_headings = elegal_get_table_of_contents( get_the_content() );
        ?>
        
        <!-- 2. Large Screen Left Margin Floating TOC -->
        <?php if ( ! empty( $toc_headings ) ) : ?>
            <div id="floating-toc-desktop" class="fixed top-36 left-4 xl:left-[calc(50%-680px)] w-56 hidden xl:block z-40 transition-opacity duration-300 opacity-0 pointer-events-none">
                <div class="bg-background/80 backdrop-blur-md border border-primary/10 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div class="flex items-center gap-2 border-b border-primary pb-3 mb-4">
                        <span class="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                        <h3 class="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                            Navigation Guide
                        </h3>
                    </div>
                    <nav class="space-y-1 relative pl-2 border-l border-primary/5 max-h-[60vh] overflow-y-auto custom-scrollbar" id="desktop-toc-nav">
                        <?php foreach ( $toc_headings as $heading ) : ?>
                            <a 
                                href="#<?php echo esc_attr( $heading['id'] ); ?>" 
                                class="toc-link group flex items-baseline gap-1.5 py-1 text-xs transition-all duration-300 text-muted-foreground hover:text-primary <?php echo $heading['level'] === 3 ? 'pl-3' : ''; ?>"
                                data-target-id="<?php echo esc_attr( $heading['id'] ); ?>"
                            >
                                <?php if ( $heading['level'] === 2 ) : ?>
                                    <span class="toc-bullet w-1 h-2 shrink-0 self-center transition-all duration-300 bg-transparent group-hover:bg-primary/25"></span>
                                <?php else : ?>
                                    <span class="text-[8px] font-bold opacity-30">↳</span>
                                <?php endif; ?>
                                <span class="line-clamp-2 leading-tight"><?php echo esc_html( $heading['text'] ); ?></span>
                            </a>
                        <?php endforeach; ?>
                    </nav>
                </div>
            </div>

            <!-- 3. Mobile Floating Action Button (FAB) + Drawer for Table of Contents -->
            <div class="fixed bottom-6 right-6 z-50 xl:hidden">
                <button 
                    id="wp-mobile-toc-toggle"
                    class="flex items-center justify-center w-12 h-12 bg-black text-[#fbfaf8] shadow-2xl border border-primary/20 hover:bg-black/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-none"
                    aria-label="Toggle Table of Contents"
                >
                    <i class="lucide-list w-5 h-5" id="mobile-toc-icon-closed"></i>
                    <i class="lucide-x w-5 h-5 hidden" id="mobile-toc-icon-opened"></i>
                </button>
            </div>

            <!-- Mobile Drawer Overlay & Container -->
            <div id="wp-mobile-toc-backdrop" class="fixed inset-0 bg-black/40 z-45 xl:hidden hidden transition-opacity duration-300 opacity-0"></div>
            
            <div id="wp-mobile-toc-drawer" class="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-[#fbfaf8] border-l border-primary/10 shadow-2xl p-6 z-50 xl:hidden flex flex-col justify-between transform translate-x-full transition-transform duration-300 ease-out">
                <div>
                    <div class="flex items-center justify-between border-b border-primary pb-4 mb-6">
                        <div class="flex items-center gap-2">
                            <i class="lucide-compass w-4 h-4 text-primary"></i>
                            <h3 class="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                                Article Directory
                            </h3>
                        </div>
                        <button id="wp-mobile-toc-close" class="p-1 text-muted-foreground hover:text-primary transition-colors focus:outline-none">
                            <i class="lucide-x w-4 h-4"></i>
                        </button>
                    </div>

                    <nav class="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar" id="mobile-toc-nav">
                        <?php foreach ( $toc_headings as $heading ) : ?>
                            <a 
                                href="#<?php echo esc_attr( $heading['id'] ); ?>" 
                                class="mobile-toc-link group flex items-baseline gap-2 py-2 px-3 text-xs transition-all duration-300 border border-transparent text-muted-foreground hover:bg-muted/30 hover:text-primary <?php echo $heading['level'] === 3 ? 'pl-6' : ''; ?>"
                                data-target-id="<?php echo esc_attr( $heading['id'] ); ?>"
                            >
                                <?php if ( $heading['level'] === 2 ) : ?>
                                    <i class="lucide-chevron-right w-3.5 h-3.5 shrink-0 self-center text-muted-foreground/30 group-hover:translate-x-0.5"></i>
                                <?php else : ?>
                                    <span class="text-[10px] opacity-40 font-bold">↳</span>
                                <?php endif; ?>
                                <span class="leading-tight"><?php echo esc_html( $heading['text'] ); ?></span>
                            </a>
                        <?php endforeach; ?>
                    </nav>
                </div>

                <div class="pt-4 border-t border-primary/5 text-[9px] font-black uppercase tracking-widest text-muted-foreground italic text-center">
                    E-Legal Advisor • Editorial Dispatch
                </div>
            </div>
        <?php endif; ?>

        <!-- Main Layout Grid -->
        <article id="post-<?php the_ID(); ?>" <?php post_class( 'pt-10 pb-20 font-sans' ); ?>>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                <!-- Main Content Column -->
                <div class="lg:col-span-8">
                    
                    <!-- Post Header Meta -->
                    <div class="space-y-4 mb-8">
                        <div class="flex items-center gap-2">
                            <span class="bg-primary/5 text-primary text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1">
                                <?php 
                                $categories = get_the_category();
                                if ( ! empty( $categories ) ) {
                                    echo esc_html( $categories[0]->name );
                                }
                                ?>
                            </span>
                        </div>
                        
                        <h1 class="text-3xl md:text-5xl font-heading font-black text-foreground leading-tight">
                            <?php the_title(); ?>
                        </h1>
                        
                        <div class="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-2 border-b border-primary/10 pb-6 font-serif italic">
                            <div class="flex items-center gap-1">
                                <span class="not-italic font-sans text-[10px] font-bold uppercase tracking-widest text-primary">By <?php the_author(); ?></span>
                            </div>
                            <span class="hidden md:inline">•</span>
                            <span>Published: <?php echo get_the_date(); ?></span>
                            <?php if ( get_the_modified_date() !== get_the_date() ) : ?>
                                <span class="hidden md:inline">•</span>
                                <span>Updated: <?php echo get_the_modified_date(); ?></span>
                            <?php endif; ?>
                        </div>
                    </div>

                    <!-- Featured Image -->
                    <?php if ( has_post_thumbnail() ) : ?>
                        <div class="overflow-hidden bg-muted aspect-video mb-10 border border-primary/10">
                            <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-full object-cover grayscale' ) ); ?>
                        </div>
                    <?php endif; ?>

                    <!-- Main Article Body -->
                    <div class="prose max-w-none text-foreground font-serif-text text-sm md:text-base leading-relaxed space-y-6 drop-cap" id="wp-article-body-content">
                        <?php the_content(); ?>
                    </div>

                    <!-- 4. Premium Editorial Social Share buttons -->
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-primary/10 my-10">
                        <div class="flex items-center gap-4">
                            <div class="flex items-center gap-2">
                                <span class="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                                <span class="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                                    Share Dispatch
                                </span>
                            </div>
                            <div class="h-4 w-[1px] bg-primary/10"></div>
                            <div class="flex items-center gap-1 text-[11px] font-medium text-primary/70 font-serif italic">
                                <i class="lucide-award w-3.5 h-3.5 text-primary/45"></i>
                                <span>Verified Editorial Insight</span>
                            </div>
                        </div>

                        <!-- Share Grid -->
                        <div class="flex items-center gap-2">
                            <!-- Twitter -->
                            <button 
                                onclick="shareOnSocialPlatform('twitter', '<?php echo esc_url( get_permalink() ); ?>', '<?php echo esc_js( get_the_title() ); ?>')"
                                class="relative group w-9 h-9 flex items-center justify-center border border-primary/10 bg-background text-foreground hover:bg-sky-500/5 hover:border-sky-500 hover:text-sky-500 transition-colors duration-300"
                                aria-label="Share on X / Twitter"
                            >
                                <i class="lucide-twitter w-4 h-4"></i>
                            </button>

                            <!-- LinkedIn -->
                            <button 
                                onclick="shareOnSocialPlatform('linkedin', '<?php echo esc_url( get_permalink() ); ?>', '<?php echo esc_js( get_the_title() ); ?>')"
                                class="relative group w-9 h-9 flex items-center justify-center border border-primary/10 bg-background text-foreground hover:bg-blue-600/5 hover:border-blue-600 hover:text-blue-600 transition-colors duration-300"
                                aria-label="Share on LinkedIn"
                            >
                                <i class="lucide-linkedin w-4 h-4"></i>
                            </button>

                            <!-- Facebook -->
                            <button 
                                onclick="shareOnSocialPlatform('facebook', '<?php echo esc_url( get_permalink() ); ?>')"
                                class="relative group w-9 h-9 flex items-center justify-center border border-primary/10 bg-background text-foreground hover:bg-blue-700/5 hover:border-blue-700 hover:text-blue-700 transition-colors duration-300"
                                aria-label="Share on Facebook"
                            >
                                <i class="lucide-facebook w-4 h-4"></i>
                            </button>

                            <!-- Copy Link -->
                            <button 
                                onclick="copyArticleUrlToClipboard('<?php echo esc_url( get_permalink() ); ?>', this)"
                                class="relative group w-9 h-9 flex items-center justify-center border border-primary/10 bg-background text-foreground hover:bg-emerald-500/5 hover:border-emerald-500 hover:text-emerald-500 transition-colors duration-300 animate-btn"
                                aria-label="Copy Link"
                            >
                                <i class="lucide-link-2 w-4 h-4" id="share-copy-link-icon"></i>
                                <i class="lucide-check w-4 h-4 text-emerald-600 hidden" id="share-copy-check-icon"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Post Navigation -->
                    <div class="flex justify-between items-center py-6 border-b border-primary/10 my-8 text-xs font-black uppercase tracking-wider text-muted-foreground">
                        <div>
                            <?php previous_post_link( '%link', '<i class="lucide-arrow-left inline-block w-3 h-3 mr-1 align-text-top"></i> Prior Dispatch' ); ?>
                        </div>
                        <div>
                            <?php next_post_link( '%link', 'Next Dispatch <i class="lucide-arrow-right inline-block w-3 h-3 ml-1 align-text-top"></i>' ); ?>
                        </div>
                    </div>

                    <!-- Comments Loop -->
                    <div class="mt-12">
                        <?php
                        if ( comments_open() || get_comments_number() ) :
                            comments_template();
                        endif;
                        ?>
                    </div>

                </div>

                <!-- Sidebar Column (4 Cols) -->
                <div class="lg:col-span-4 lg:pl-6 space-y-8">
                    <?php get_sidebar(); ?>
                </div>

            </div>
        </article>

        <?php
    endwhile;
endif;
?>

<?php get_footer(); ?>
