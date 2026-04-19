<?php
/**
 * Plugin Name: Nerdburg Company Name
 * Description: Adds a settings page to save a company name and display it with a shortcode.
 * Version: 1.0.0
 * Author: Samuel Owolabi
 * License: GPL2
 */

if (!defined('ABSPATH')) {
    exit;
}

class Nerdburg_Company_Name_Plugin
{
    private $option_name = 'nerdburg_company_name';

    public function __construct()
    {
        add_action('admin_menu', [$this, 'add_settings_page']);
        add_action('admin_init', [$this, 'register_settings']);
        add_shortcode('company_name', [$this, 'render_company_name_shortcode']);
    }

    public function add_settings_page()
    {
        add_options_page(
            'Company Name Settings',
            'Company Name',
            'manage_options',
            'nerdburg-company-name',
            [$this, 'render_settings_page']
        );
    }

    public function register_settings()
    {
        register_setting(
            'nerdburg_company_name_group',
            $this->option_name,
            [
                'type' => 'string',
                'sanitize_callback' => 'sanitize_text_field',
                'default' => '',
            ]
        );

        add_settings_section(
            'nerdburg_company_name_section',
            'Company Name Settings',
            function () {
                echo '<p>Enter the company name you want to display on the frontend.</p>';
            },
            'nerdburg-company-name'
        );

        add_settings_field(
            'nerdburg_company_name_field',
            'Company Name',
            [$this, 'render_company_name_field'],
            'nerdburg-company-name',
            'nerdburg_company_name_section'
        );
    }

    public function render_company_name_field()
    {
        $value = get_option($this->option_name, '');
        ?>
        <input
            type="text"
            name="<?php echo esc_attr($this->option_name); ?>"
            value="<?php echo esc_attr($value); ?>"
            class="regular-text"
            placeholder="Enter company name"
        />
        <?php
    }

    public function render_settings_page()
    {
        if (!current_user_can('manage_options')) {
            return;
        }
        ?>
        <div class="wrap">
            <h1>Company Name Settings</h1>
            <form method="post" action="options.php">
                <?php
                settings_fields('nerdburg_company_name_group');
                do_settings_sections('nerdburg-company-name');
                submit_button();
                ?>
            </form>
        </div>
        <?php
    }

    public function render_company_name_shortcode()
    {
        $company_name = get_option($this->option_name, '');

        if (empty($company_name)) {
            return '<span>No company name has been set yet.</span>';
        }

        return '<span>' . esc_html($company_name) . '</span>';
    }
}

new Nerdburg_Company_Name_Plugin();