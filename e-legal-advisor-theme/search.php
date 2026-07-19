<?php
/**
 * The template for displaying search results pages
 */

get_header(); ?>

<main class="max-w-7xl mx-auto pt-10 px-4 sm:px-6 lg:px-8 pb-20 font-sans">
    
    <header class="border-b-2 border-primary pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
        <div>
            <h1 class="text-2xl md:text-4xl font-heading font-black text-foreground">
                Search Results: <span class="italic font-serif">"<?php echo esc_html( get_search_query() ); ?>"</span>
            </h1>
            <p class="text-xs text-muted-foreground font-serif italic mt-1.5">
                Query results matching your specified legislative or financial parameters.
            </p>
        </div>
        <span class="text-[9px] font-black uppercase tracking-widest text-muted-foreground bg-muted px-2.5 py-1">
            <?php
            global $wp_query;
            echo $wp_query->found_posts . ' Records Found';
            ?>
        </span>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Main Search Results (8 Cols) -->
        <div class="lg:col-span-8 space-y-10">
            <?php if ( have_posts() ) : ?>
                <div class="space-y-8">
                    <?php
                    while ( have_posts() ) : the_post();
                        ?>
                        <article class="group border-b border-primary/10 pb-8 last:border-none">
                            <a href="<?php the_permalink(); ?>" class="block space-y-3">
                                <span class="text-[9px] font-black uppercase tracking-[0.2em] text-primary">
                                    <?php 
                                    $categories = get_the_category();
                                    if ( ! empty( $categories ) ) {
                                        echo esc_html( $categories[0]->name );
                                    } else {
                                        echo 'Record';
                                    }
                                    ?>
                                </span>
                                <h2 class="text-xl md:text-2xl font-heading font-black text-foreground group-hover:text-primary transition-colors leading-snug">
                                    <?php the_title(); ?>
                                </h2>
                                <p class="text-xs md:text-sm text-muted-foreground font-serif line-clamp-2">
                                    <?php echo wp_trim_words( get_the_excerpt(), 30, '...' ); ?>
                                </p>
                                <div class="flex items-center gap-2 pt-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/75">
                                    <span><?php echo get_the_date(); ?></span>
                                    <span>•</span>
                                    <span>By <?php the_author(); ?></span>
                                </div>
                            </a>
                        </article>
                        <?php
                    endwhile;
                    ?>
                </div>

                <!-- Pagination Links -->
                <div class="pt-10 border-t border-primary/10 flex justify-between items-center text-xs font-black uppercase tracking-widest text-muted-foreground">
                    <div><?php previous_posts_link( '<i class="lucide-chevron-left inline-block w-3.5 h-3.5 mr-1 align-text-top"></i> Prior Records' ); ?></div>
                    <div><?php next_posts_link( 'More Records <i class="lucide-chevron-right inline-block w-3.5 h-3.5 ml-1 align-text-top"></i>' ); ?></div>
                </div>

            <?php else : ?>
                <div class="text-center py-20 border border-primary/15 bg-white space-y-4">
                    <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted text-primary/30">
                        <i class="lucide-search-code w-6 h-6"></i>
                    </div>
                    <h3 class="text-lg font-heading font-black">No Matches Registered</h3>
                    <p class="text-xs text-muted-foreground font-serif italic max-w-sm mx-auto leading-relaxed">
                        We could not discover any legislative filings, scholarships registries, or financial reports matching that specific query.
                    </p>
                    <div class="pt-4 max-w-xs mx-auto">
                        <form role="search" method="get" class="search-form relative" action="<?php echo esc_url( home_url( '/' ) ); ?>">
                            <input type="search" class="w-full px-3 py-2 bg-muted text-xs focus:outline-none border border-transparent focus:border-primary/20 font-serif italic" placeholder="Try a different query..." value="" name="s" required />
                            <button type="submit" class="absolute right-2.5 top-2.5 text-muted-foreground hover:text-primary">
                                <i class="lucide-search w-3.5 h-3.5"></i>
                            </button>
                        </form>
                    </div>
                </div>
            <?php endif; ?>
        </div>

        <!-- Sidebar Section (4 Cols) -->
        <div class="lg:col-span-4 lg:pl-6 space-y-8">
            <?php get_sidebar(); ?>
        </div>
    </div>

</main>

<?php get_footer(); ?>
