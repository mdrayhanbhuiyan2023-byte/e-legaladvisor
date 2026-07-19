<?php
/**
 * The template for displaying archive pages
 */

get_header(); ?>

<main class="max-w-7xl mx-auto pt-10 px-4 sm:px-6 lg:px-8 pb-20 font-sans">
    
    <header class="border-b-2 border-primary pb-4 mb-10 flex flex-col md:flex-row justify-between items-baseline gap-2">
        <div>
            <h1 class="text-2xl md:text-4xl font-heading font-black text-foreground">
                <?php the_archive_title(); ?>
            </h1>
            <?php the_archive_description( '<div class="text-xs text-muted-foreground font-serif italic mt-1.5">', '</div>' ); ?>
        </div>
        <span class="text-[9px] font-black uppercase tracking-widest text-muted-foreground bg-muted px-2.5 py-1">
            Category Index Archive
        </span>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Main Archives Grid (8 Cols) -->
        <div class="lg:col-span-8 space-y-10">
            <?php if ( have_posts() ) : ?>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <?php
                    while ( have_posts() ) : the_post();
                        ?>
                        <article class="group border border-primary/5 p-5 hover:border-primary/20 bg-white transition-all duration-300">
                            <a href="<?php the_permalink(); ?>" class="block space-y-4">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <div class="aspect-video overflow-hidden bg-muted relative">
                                        <?php the_post_thumbnail( 'medium_large', array( 'class' => 'w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500' ) ); ?>
                                    </div>
                                <?php endif; ?>
                                
                                <div class="space-y-2">
                                    <h2 class="text-lg font-heading font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                        <?php the_title(); ?>
                                    </h2>
                                    <p class="text-xs text-muted-foreground font-serif line-clamp-3">
                                        <?php echo wp_trim_words( get_the_excerpt(), 25, '...' ); ?>
                                    </p>
                                    <div class="flex items-center gap-2 pt-1 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/75">
                                        <span><?php echo get_the_date(); ?></span>
                                        <span>•</span>
                                        <span>By <?php the_author(); ?></span>
                                    </div>
                                </div>
                            </a>
                        </article>
                        <?php
                    endwhile;
                    ?>
                </div>

                <!-- Pagination Links -->
                <div class="pt-10 border-t border-primary/10 flex justify-between items-center text-xs font-black uppercase tracking-widest text-muted-foreground">
                    <div><?php previous_posts_link( '<i class="lucide-chevron-left inline-block w-3.5 h-3.5 mr-1 align-text-top"></i> Prior Dispatches' ); ?></div>
                    <div><?php next_posts_link( 'More Dispatches <i class="lucide-chevron-right inline-block w-3.5 h-3.5 ml-1 align-text-top"></i>' ); ?></div>
                </div>

            <?php else : ?>
                <div class="text-center py-16 border border-primary/10 bg-white">
                    <i class="lucide-folder-open w-10 h-10 mx-auto text-primary/20 mb-3"></i>
                    <h3 class="text-lg font-heading font-black">No Dispatches Listed</h3>
                    <p class="text-xs text-muted-foreground font-serif italic mt-1 max-w-sm mx-auto">
                        No articles were registered in this index category yet. Please check back for updates.
                    </p>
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
