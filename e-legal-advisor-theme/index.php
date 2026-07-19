<?php
/**
 * The main template file (Home Page)
 */

get_header(); ?>

<main class="max-w-7xl mx-auto pt-10 px-4 sm:px-6 lg:px-8 pb-20 font-sans">
    
    <!-- Hero / Top Stories Section -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-primary/20 mb-16 pb-16">
        
        <?php
        // 1. Fetch Latest 4 Posts for Hero Section
        $latest_query = new WP_Query( array(
            'posts_per_page'      => 4,
            'post_status'         => 'publish',
            'ignore_sticky_posts' => 1
        ) );

        if ( $latest_query->have_posts() ) :
            $post_count = 0;
            $top_story_id = 0;
            
            // Loop once to draw layout columns
            ?>
            <!-- Main Headline Column (8 Cols) -->
            <div class="lg:col-span-8 lg:pr-10 lg:border-r border-primary/20">
                <?php
                while ( $latest_query->have_posts() ) : $latest_query->the_post();
                    if ( $post_count === 0 ) :
                        $top_story_id = get_the_ID();
                        ?>
                        <article class="group cursor-pointer">
                            <a href="<?php the_permalink(); ?>" class="block">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <div class="overflow-hidden bg-muted aspect-video mb-6 relative">
                                        <?php the_post_thumbnail( 'large', array( 'class' => 'w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700' ) ); ?>
                                        <span class="absolute top-4 left-4 bg-primary text-white text-[9px] font-black uppercase tracking-[0.2em] px-2 py-1">
                                            <?php 
                                            $categories = get_the_category();
                                            if ( ! empty( $categories ) ) {
                                                echo esc_html( $categories[0]->name );
                                            } else {
                                                echo 'Featured';
                                            }
                                            ?>
                                        </span>
                                    </div>
                                <?php endif; ?>
                                
                                <div class="space-y-4">
                                    <h2 class="text-3xl md:text-5xl font-heading font-black text-foreground group-hover:text-primary transition-colors leading-tight">
                                        <?php the_title(); ?>
                                    </h2>
                                    <p class="text-xs md:text-sm font-serif italic text-muted-foreground leading-relaxed drop-cap">
                                        <?php echo wp_trim_words( get_the_excerpt(), 45, '...' ); ?>
                                    </p>
                                    <div class="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground pt-2">
                                        <span>By <?php the_author(); ?></span>
                                        <span class="h-1 w-1 bg-primary/20 rounded-full"></span>
                                        <span><?php echo get_the_date(); ?></span>
                                    </div>
                                </div>
                            </a>
                        </article>
                        <?php
                    endif;
                    $post_count++;
                endwhile;
                ?>
            </div>

            <!-- Side Bulletins Column (4 Cols) -->
            <div class="lg:col-span-4 lg:pl-10 mt-12 lg:mt-0 space-y-8">
                <div class="flex items-center justify-between border-b-2 border-primary pb-3">
                    <h3 class="text-xs font-black uppercase tracking-[0.25em] text-primary flex items-center gap-2">
                        <i class="lucide-trending-up w-3.5 h-3.5 text-primary"></i>
                        <span>Recent Bulletins</span>
                    </h3>
                </div>
                
                <div class="divide-y divide-primary/10">
                    <?php
                    // Reset query index to fetch posts 2, 3, 4
                    $latest_query->rewind_posts();
                    $post_count = 0;
                    
                    while ( $latest_query->have_posts() ) : $latest_query->the_post();
                        if ( $post_count > 0 ) :
                            ?>
                            <article class="py-4 first:pt-0 last:pb-0 group">
                                <a href="<?php the_permalink(); ?>" class="block space-y-2">
                                    <span class="text-[9px] font-black uppercase tracking-[0.2em] text-primary">
                                        <?php 
                                        $categories = get_the_category();
                                        if ( ! empty( $categories ) ) {
                                            echo esc_html( $categories[0]->name );
                                        }
                                        ?>
                                    </span>
                                    <h3 class="text-base font-heading font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                        <?php the_title(); ?>
                                    </h3>
                                    <div class="flex items-center gap-2 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                                        <span><?php echo get_the_date(); ?></span>
                                    </div>
                                </a>
                            </article>
                            <?php
                        endif;
                        $post_count++;
                    endwhile;
                    ?>
                </div>
            </div>
            <?php
            wp_reset_postdata();
        else :
            // High-fidelity fallback cards if no posts are published in WordPress yet
            ?>
            <div class="lg:col-span-12 text-center py-20 border border-primary/10 bg-white">
                <i class="lucide-newspaper w-12 h-12 mx-auto text-primary/30 mb-4 animate-pulse"></i>
                <h3 class="text-xl font-heading font-bold mb-2">WordPress Archives Initializing</h3>
                <p class="text-xs text-muted-foreground font-serif italic max-w-md mx-auto">
                    Publish your first posts in the WordPress Dashboard to populate this premier legal & scholarship intelligence dispatch.
                </p>
                <div class="mt-6 flex justify-center gap-4">
                    <a href="<?php echo esc_url( admin_url( 'post-new.php' ) ); ?>" class="text-xs font-black uppercase tracking-wider bg-black text-white px-6 py-3 hover:bg-black/80 transition-all">
                        Create First Dispatch
                    </a>
                </div>
            </div>
        <?php endif; ?>
    </section>

    <!-- Categories Showcases (Loans & Scholarships) -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        <!-- Showcase A: Loans / Finances -->
        <section class="space-y-6">
            <div class="flex items-center justify-between border-b-2 border-primary pb-3">
                <h3 class="text-xs font-black uppercase tracking-[0.25em] text-primary flex items-center gap-2">
                    <i class="lucide-landmark w-3.5 h-3.5"></i>
                    <span>Loans & Financial Registry</span>
                </h3>
            </div>
            
            <div class="space-y-6">
                <?php
                // Query posts of 'loans' category
                $loans_query = new WP_Query( array(
                    'category_name'  => 'loans,personal-loans,credit-cards',
                    'posts_per_page' => 3,
                    'post_status'    => 'publish'
                ) );

                if ( $loans_query->have_posts() ) :
                    while ( $loans_query->have_posts() ) : $loans_query->the_post();
                        ?>
                        <article class="group border-b border-primary/5 pb-6 last:border-none">
                            <a href="<?php the_permalink(); ?>" class="flex gap-4 items-start">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <div class="w-24 h-24 shrink-0 overflow-hidden bg-muted relative">
                                        <?php the_post_thumbnail( 'thumbnail', array( 'class' => 'w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all' ) ); ?>
                                    </div>
                                <?php endif; ?>
                                <div class="space-y-1.5">
                                    <h4 class="text-base font-heading font-bold leading-tight group-hover:text-primary transition-colors">
                                        <?php the_title(); ?>
                                    </h4>
                                    <p class="text-xs text-muted-foreground font-serif line-clamp-2">
                                        <?php echo wp_trim_words( get_the_excerpt(), 20, '...' ); ?>
                                    </p>
                                    <span class="text-[9px] font-black uppercase tracking-wider text-muted-foreground block">
                                        <?php echo get_the_date(); ?>
                                    </span>
                                </div>
                            </a>
                        </article>
                        <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                    // Static premium placeholder rows to keep layout impeccable
                    for ( $i = 1; $i <= 3; $i++ ) {
                        ?>
                        <div class="opacity-65 flex gap-4 items-start border-b border-primary/5 pb-6 last:border-none">
                            <div class="w-16 h-16 shrink-0 bg-muted/60 flex items-center justify-center">
                                <i class="lucide-landmark w-6 h-6 text-primary/20"></i>
                            </div>
                            <div class="space-y-1">
                                <div class="h-4 bg-muted/70 w-48 animate-pulse"></div>
                                <div class="h-3 bg-muted/50 w-64 animate-pulse"></div>
                                <div class="h-2 bg-muted/40 w-24 animate-pulse mt-2"></div>
                            </div>
                        </div>
                        <?php
                    }
                endif;
                ?>
            </div>
        </section>

        <!-- Showcase B: Scholarships & Education -->
        <section class="space-y-6">
            <div class="flex items-center justify-between border-b-2 border-primary pb-3">
                <h3 class="text-xs font-black uppercase tracking-[0.25em] text-primary flex items-center gap-2">
                    <i class="lucide-graduation-cap w-3.5 h-3.5"></i>
                    <span>Scholarships & Fellowships</span>
                </h3>
            </div>
            
            <div class="space-y-6">
                <?php
                // Query posts of 'scholarships' category
                $scholarships_query = new WP_Query( array(
                    'category_name'  => 'scholarships,education,fellowships',
                    'posts_per_page' => 3,
                    'post_status'    => 'publish'
                ) );

                if ( $scholarships_query->have_posts() ) :
                    while ( $scholarships_query->have_posts() ) : $scholarships_query->the_post();
                        ?>
                        <article class="group border-b border-primary/5 pb-6 last:border-none">
                            <a href="<?php the_permalink(); ?>" class="flex gap-4 items-start">
                                <?php if ( has_post_thumbnail() ) : ?>
                                    <div class="w-24 h-24 shrink-0 overflow-hidden bg-muted relative">
                                        <?php the_post_thumbnail( 'thumbnail', array( 'class' => 'w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all' ) ); ?>
                                    </div>
                                <?php endif; ?>
                                <div class="space-y-1.5">
                                    <h4 class="text-base font-heading font-bold leading-tight group-hover:text-primary transition-colors">
                                        <?php the_title(); ?>
                                    </h4>
                                    <p class="text-xs text-muted-foreground font-serif line-clamp-2">
                                        <?php echo wp_trim_words( get_the_excerpt(), 20, '...' ); ?>
                                    </p>
                                    <span class="text-[9px] font-black uppercase tracking-wider text-muted-foreground block">
                                        <?php echo get_the_date(); ?>
                                    </span>
                                </div>
                            </a>
                        </article>
                        <?php
                    endwhile;
                    wp_reset_postdata();
                else :
                    // Static premium placeholder rows to keep layout impeccable
                    for ( $i = 1; $i <= 3; $i++ ) {
                        ?>
                        <div class="opacity-65 flex gap-4 items-start border-b border-primary/5 pb-6 last:border-none">
                            <div class="w-16 h-16 shrink-0 bg-muted/60 flex items-center justify-center">
                                <i class="lucide-graduation-cap w-6 h-6 text-primary/20"></i>
                            </div>
                            <div class="space-y-1">
                                <div class="h-4 bg-muted/70 w-48 animate-pulse"></div>
                                <div class="h-3 bg-muted/50 w-64 animate-pulse"></div>
                                <div class="h-2 bg-muted/40 w-24 animate-pulse mt-2"></div>
                            </div>
                        </div>
                        <?php
                    }
                endif;
                ?>
            </div>
        </section>

    </div>

</main>

<?php get_footer(); ?>
