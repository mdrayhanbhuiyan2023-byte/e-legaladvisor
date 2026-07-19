<?php
/**
 * E-Legal Advisor Functions and Definitions
 */

if ( ! function_exists( 'elegal_advisor_setup' ) ) :
    function elegal_advisor_setup() {
        // Add support for custom title tag
        add_theme_support( 'title-tag' );

        // Enable support for Post Thumbnails
        add_theme_support( 'post-thumbnails' );

        // Register Navigation Menus
        register_nav_menus( array(
            'primary' => esc_html__( 'Primary Navigation Menu', 'elegal-advisor' ),
            'footer'  => esc_html__( 'Footer Navigation Menu', 'elegal-advisor' ),
        ) );

        // Switch default core markup to output clean HTML5
        add_theme_support( 'html5', array(
            'search-form',
            'comment-form',
            'comment-list',
            'gallery',
            'caption',
            'style',
            'script',
        ) );
    }
endif;
add_action( 'after_setup_theme', 'elegal_advisor_setup' );

/**
 * Register Widget Areas (Sidebars & Footer)
 */
function elegal_advisor_widgets_init() {
    register_sidebar( array(
        'name'          => esc_html__( 'Sidebar', 'elegal-advisor' ),
        'id'            => 'sidebar-1',
        'description'   => esc_html__( 'Add widgets here to appear in your single post sidebar.', 'elegal-advisor' ),
        'before_widget' => '<section id="%1$s" class="widget %2$s mb-8 border border-primary/10 p-6 bg-white">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 class="text-xs font-black uppercase tracking-[0.2em] mb-4 pb-2 border-b border-primary/20">',
        'after_title'   => '</h3>',
    ) );

    register_sidebar( array(
        'name'          => esc_html__( 'Footer Column 1', 'elegal-advisor' ),
        'id'            => 'footer-col-1',
        'description'   => esc_html__( 'Widgets in first footer column.', 'elegal-advisor' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">',
        'after_title'   => '</h4>',
    ) );

    register_sidebar( array(
        'name'          => esc_html__( 'Footer Column 2', 'elegal-advisor' ),
        'id'            => 'footer-col-2',
        'description'   => esc_html__( 'Widgets in second footer column.', 'elegal-advisor' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-4">',
        'after_title'   => '</h4>',
    ) );
}
add_action( 'widgets_init', 'elegal_advisor_widgets_init' );

/**
 * Enqueue scripts and styles
 */
function elegal_advisor_scripts() {
    // 1. Google Fonts
    wp_enqueue_style( 'elegal-fonts', 'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700;800;900&display=swap', array(), null );

    // 2. Lucide Icons CDN
    wp_enqueue_style( 'lucide-icons', 'https://unpkg.com/lucide-static@latest/font/lucide.css', array(), null );

    // 3. Tailwind CSS Play CDN
    wp_enqueue_script( 'tailwind-cdn', 'https://cdn.tailwindcss.com', array(), null, false );

    // 4. Configure Tailwind custom themes & fonts inside WordPress
    wp_add_inline_script( 'tailwind-cdn', "
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        heading: ['Playfair Display', 'serif'],
                        nameplate: ['Cinzel Decorative', 'serif'],
                        serif: ['Libre Baskerville', 'serif'],
                    },
                    colors: {
                        background: '#fbfaf8',
                        foreground: '#1a1a1a',
                        primary: '#000000',
                        muted: '#f1f1ef',
                        'muted-foreground': '#666666',
                        border: '#e0e0de',
                    }
                }
            }
        }
    " );

    // 5. Main Stylesheet
    wp_enqueue_style( 'elegal-style', get_stylesheet_uri(), array(), '1.0.0' );

    // 6. Theme JS (Interactions: mobile menu, reading bar, floating ToC, Exit-Intent subscription)
    wp_enqueue_script( 'elegal-js', get_template_directory_uri() . '/js/theme.js', array(), '1.0.0', true );

    // Localize theme variables for JS (AJAX endpoints, etc.)
    wp_localize_script( 'elegal-js', 'elegalThemeSettings', array(
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'elegal-ajax-nonce' ),
    ) );
}
add_action( 'wp_enqueue_scripts', 'elegal_advisor_scripts' );

/**
 * Handle AJAX newsletter subscription in WordPress
 */
function elegal_ajax_subscribe_handler() {
    check_ajax_referer( 'elegal-ajax-nonce', 'nonce' );

    $email = isset( $_POST['email'] ) ? sanitize_email( $_POST['email'] ) : '';
    $source = isset( $_POST['source'] ) ? sanitize_text_field( $_POST['source'] ) : 'unknown';

    if ( ! is_email( $email ) ) {
        wp_send_json_error( array( 'message' => 'Please enter a valid email format.' ) );
    }

    // Save as WordPress Option list, custom database table, or trigger third party plugin integration
    $subscribers = get_option( 'elegal_subscribers', array() );
    
    // Check if duplicate
    $exists = false;
    foreach ( $subscribers as $sub ) {
        if ( $sub['email'] === $email ) {
            $exists = true;
            break;
        }
    }

    if ( ! $exists ) {
        $subscribers[] = array(
            'email' => $email,
            'source' => $source,
            'date' => current_time( 'mysql' )
        );
        update_option( 'elegal_subscribers', $subscribers );
    }

    wp_send_json_success( array( 'message' => 'Subscription confirmed. Welcome to the intelligence archive.' ) );
}
add_action( 'wp_ajax_elegal_subscribe', 'elegal_ajax_subscribe_handler' );
add_action( 'wp_ajax_nopriv_elegal_subscribe', 'elegal_ajax_subscribe_handler' );

/**
 * Handle AJAX Gemini AI Chat in WordPress
 */
function elegal_ajax_gemini_chat_handler() {
    check_ajax_referer( 'elegal-ajax-nonce', 'nonce' );

    $prompt = isset( $_POST['prompt'] ) ? sanitize_text_field( $_POST['prompt'] ) : '';

    if ( empty( $prompt ) ) {
        wp_send_json_error( array( 'message' => 'Prompt cannot be empty.' ) );
    }

    // Call our Express proxy endpoint on port 3000
    $response = wp_remote_post( 'http://127.0.0.1:3000/api/ai/chat', array(
        'headers'     => array( 'Content-Type' => 'application/json' ),
        'body'        => json_encode( array( 'prompt' => $prompt ) ),
        'timeout'     => 30, // Gemini might take a few seconds
    ) );

    if ( is_wp_error( $response ) ) {
        wp_send_json_error( array( 'message' => 'Failed to connect to AI Advisor. Please try again.' ) );
    }

    $body = wp_remote_retrieve_body( $response );
    $data = json_decode( $body, true );

    if ( isset( $data['success'] ) && $data['success'] === true ) {
        wp_send_json_success( array( 'text' => $data['text'] ) );
    } else {
        $error_msg = isset( $data['error'] ) ? $data['error'] : 'An unknown error occurred.';
        wp_send_json_error( array( 'message' => $error_msg ) );
    }
}
add_action( 'wp_ajax_elegal_gemini_chat', 'elegal_ajax_gemini_chat_handler' );
add_action( 'wp_ajax_nopriv_elegal_gemini_chat', 'elegal_ajax_gemini_chat_handler' );

/**
 * Dynamic Table of Contents Parser Helper
 * Generates an array of headings with ids for the single post page.
 */
function elegal_get_table_of_contents( $content ) {
    $toc = array();
    
    // Pattern to match H2 and H3 headings
    if ( preg_match_all( '/<h([2-3])([^>]*)>(.*?)<\/h\1>/i', $content, $matches, PREG_SET_ORDER ) ) {
        foreach ( $matches as $index => $match ) {
            $level = intval( $match[1] );
            $attributes = $match[2];
            $text = strip_tags( $match[3] );
            
            // Extract or generate an id
            $id = '';
            if ( preg_match( '/id="([^"]+)"/i', $attributes, $id_match ) ) {
                $id = $id_match[1];
            } else {
                $id = sanitize_title( $text ) . '-' . $index;
            }
            
            $toc[] = array(
                'id'    => $id,
                'text'  => $text,
                'level' => $level
            );
        }
    }
    
    return $toc;
}

/**
 * Filter post content to add ID attributes to H2 and H3 headings dynamically
 * so that anchor links scroll perfectly to them.
 */
function elegal_add_heading_ids( $content ) {
    if ( is_single() ) {
        $index = 0;
        $content = preg_replace_callback( '/<h([2-3])([^>]*)>(.*?)<\/h\1>/i', function( $matches ) use ( &$index ) {
            $level = $matches[1];
            $attributes = $matches[2];
            $text = $matches[3];
            
            // If ID already exists, do not overwrite
            if ( preg_match( '/id="([^"]+)"/i', $attributes ) ) {
                return $matches[0];
            }
            
            $id = sanitize_title( strip_tags( $text ) ) . '-' . $index;
            $index++;
            
            return "<h{$level} id=\"{$id}\"{$attributes}>{$text}</h{$level}>";
        }, $content );
    }
    return $content;
}
add_filter( 'the_content', 'elegal_add_heading_ids' );
