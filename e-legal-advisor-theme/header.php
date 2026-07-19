<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-background text-foreground tracking-tight min-h-screen overflow-x-hidden' ); ?>>
<?php wp_body_open(); ?>

<header class="bg-background border-b border-primary/10">
    <!-- Top Bar - Date and Meta -->
    <div class="border-b border-primary/10 py-2 hidden sm:block">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center bg-background">
            <span class="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic" id="wp-theme-date-display">
                <?php echo date('l, F j, Y'); ?>
            </span>
            <div class="flex items-center gap-6">
                <span class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Digital Edition</span>
                <div class="flex items-center gap-4">
                    <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center">
                        <input type="text" name="s" placeholder="Search..." class="bg-transparent text-[10px] uppercase font-black tracking-wider w-20 focus:w-40 border-b border-transparent focus:border-primary/20 py-0.5 outline-none transition-all pr-4">
                        <button type="submit" class="text-foreground/60 hover:text-primary -ml-3"><i class="lucide-search w-3 h-3"></i></button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Nameplate (Logo) -->
    <div class="py-8 md:py-12 border-b border-primary/20 bg-background">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="group inline-block">
                <h1 class="text-4xl md:text-7xl lg:text-8xl font-nameplate text-primary leading-none transition-transform group-hover:scale-[1.02] duration-500">
                    E-LEGAL <span class="italic">ADVISOR</span>
                </h1>
            </a>
            <div class="mt-4 flex items-center justify-center gap-4 w-full max-w-2xl">
                <div class="h-px bg-primary/20 flex-grow"></div>
                <p class="text-[10px] md:text-xs font-serif italic text-muted-foreground uppercase tracking-[0.3em] whitespace-nowrap">
                    <?php bloginfo( 'description' ); ?>
                </p>
                <div class="h-px bg-primary/20 flex-grow"></div>
            </div>
        </div>
    </div>

    <!-- Bottom Navigation -->
    <div class="sticky top-0 z-50 bg-background border-b-4 border-primary shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-14">
                <div class="flex-grow flex justify-center items-center">
                    <?php
                    // Display WordPress Primary Menu if exists, otherwise fallback to static category links
                    if ( has_nav_menu( 'primary' ) ) {
                        wp_nav_menu( array(
                            'theme_location' => 'primary',
                            'container'      => 'nav',
                            'container_class'=> 'hidden md:flex justify-center items-center gap-4 md:gap-10',
                            'menu_class'     => 'flex gap-4 md:gap-10',
                            'fallback_cb'    => false,
                            'items_wrap'     => '<ul id="%1$s" class="%2$s">%3$s</ul>',
                        ) );
                    } else {
                        // Static Fallback mirroring the React menu
                        $categories = get_categories( array( 'number' => 5 ) );
                        echo '<nav class="hidden md:flex justify-center items-center gap-4 md:gap-10">';
                        echo '<a href="' . esc_url( home_url('/') ) . '" class="text-[11px] font-black uppercase tracking-widest text-foreground hover:text-primary transition-colors whitespace-nowrap">Latest</a>';
                        foreach ( $categories as $cat ) {
                            echo '<a href="' . esc_url( get_category_link( $cat->term_id ) ) . '" class="text-[11px] font-black uppercase tracking-widest text-foreground hover:text-primary transition-colors whitespace-nowrap">' . esc_html( $cat->name ) . '</a>';
                        }
                        echo '</nav>';
                    }
                    ?>
                </div>

                <!-- Mobile Menu Trigger -->
                <div class="md:hidden flex items-center pr-2">
                    <button id="wp-mobile-menu-toggle" class="p-2 text-foreground focus:outline-none" aria-label="Toggle Menu">
                        <i class="lucide-menu w-6 h-6" id="wp-menu-icon"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu Content -->
        <div id="wp-mobile-menu" class="hidden md:hidden border-t border-primary/10 bg-background transition-all duration-300">
            <div class="p-6 space-y-4">
                <?php
                if ( has_nav_menu( 'primary' ) ) {
                    wp_nav_menu( array(
                        'theme_location' => 'primary',
                        'container'      => false,
                        'menu_class'     => 'space-y-4 text-2xl font-heading text-foreground',
                        'fallback_cb'    => false,
                    ) );
                } else {
                    echo '<a href="' . esc_url( home_url('/') ) . '" class="block text-2xl font-heading text-foreground">Latest</a>';
                    foreach ( $categories as $cat ) {
                        echo '<a href="' . esc_url( get_category_link( $cat->term_id ) ) . '" class="block text-2xl font-heading text-foreground">' . esc_html( $cat->name ) . '</a>';
                    }
                }
                ?>
            </div>
        </div>
    </div>
</header>
