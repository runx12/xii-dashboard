// ══════════════════════════════════════════════════════════════════════════════
// CONSUL_CONFIG — XII / Orange County
//
// Office-specific configuration for the XII branch. Place alongside index.html
// as consul-config.js. Never edit index.html for office-specific values.
// ══════════════════════════════════════════════════════════════════════════════

const CONSUL_CONFIG = {
  brand:            'TWELVE',
  primary_label:    'Orange County',
  region_label:     'Original Region',              // shown on the Weekly Highlights graphics and the mobile Region screen
  tagline:          'XII — BUILDING CULTURE FORWARD',

  sheets_id:        '1Awy-KgfNtf8IBAZf-nY8pmv26n0juNk28IRTfN0usn4',
  // Same gateway as every other team (one Sheet, one gateway).
  gateway_url:      'https://script.google.com/macros/s/AKfycbz6McnAqzA5jkACp_9KuFnJaUOSRUdvEqNyq8rYcu5dKbVv62KuCzlNHQie7mxU3ElhOA/exec',
  oauth_client_id:  '824495442632-o4v639jl9rcsj7dq2fgvfcr6joj98s2c.apps.googleusercontent.com',

  admin_email:          'adam.howle@sunrun.com',
  admin_phone:          '5625371559',
  office_admin_email:   'adam.howle@sunrun.com',
  office_admin_phone:   '5625371559',

  admin_display_name:   'Adam Howle',          // Used in onboarding SMS sign-off
  hr_sms_number:        '(562) 561-2688',       // HR text number for I-9/BG help

  offices:          ['Orange County'],
  compare_offices:  ['Riverside'],

  office_colors: {
    'Orange County': '#F2CF9C',
    'Riverside':     '#FF6200',
  },



  // Skin accent colors — pure black background, standard cyan brand
  accent: {
    cyan_light:        '#AADDDD',
    cyan_dark:         '#5A9EA0',
    near_black:        '#000000',
    border:            'rgba(170,221,221,0.2)',
    row_hover:         'rgba(170,221,221,0.08)',
    light_cyan_light:  '#AADDDD',
    light_cyan_dark:   '#1D5557',
    light_near_black:  '#F0EDE8',
    light_border:      'rgba(45,102,104,0.22)',
    light_row_hover:   'rgba(45,102,104,0.06)',
  },
};
