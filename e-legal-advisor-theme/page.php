<?php
/**
 * The template for displaying all pages
 */

get_header(); ?>

<main class="max-w-7xl mx-auto pt-10 px-4 sm:px-6 lg:px-8 pb-20 font-sans">
    
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Main Static Content Block -->
        <div class="lg:col-span-8 space-y-8">
            
            <?php
            if ( have_posts() ) :
                while ( have_posts() ) : the_post();
                    ?>
                    <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                        <header class="border-b border-primary/10 pb-6 mb-8">
                            <h1 class="text-3xl md:text-5xl font-heading font-black text-foreground leading-tight">
                                <?php the_title(); ?>
                            </h1>
                            <p class="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic mt-3">
                                Official Charter Records
                            </p>
                        </header>

                        <!-- Page Body -->
                        <div class="prose max-w-none text-foreground font-serif-text text-sm md:text-base leading-relaxed space-y-6">
                            <?php the_content(); ?>
                        </div>
                    </article>
                    <?php
                endwhile;
            endif;
            ?>

        </div>

        <!-- Sidebar Section -->
        <div class="lg:col-span-4 lg:pl-6 space-y-8">
            <?php get_sidebar(); ?>
        </div>
    </div>

</main>

<?php get_footer(); ?>
