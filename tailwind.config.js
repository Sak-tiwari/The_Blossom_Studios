/** Build: npx tailwindcss@3 -i assets/css/input.css -o assets/css/styles.css --minify */
module.exports = {
    content: ['./**/*.html'],

        theme: {
            extend: {
                colors: {
                    cream: '#FDF8F5',
                    'cream-dark': '#F5EDE8',
                    blush: '#F9F0EC',
                    'blush-dark': '#F0E0DA',
                    'rose-gold': '#B76E79',
                    'rose-gold-dark': '#9E5A64',
                    'rose-gold-light': '#D4A0A9',
                    'rose-gold-pale': '#F2DDE1',
                    charcoal: '#2D2D2D',
                    'charcoal-light': '#4A4A4A',
                    'text-body': '#555555',
                    'text-muted': '#888888',
                    'border-soft': '#E8DDD8',
                    'border-light': '#F0E8E3',
                },
                fontFamily: {
                    display: ['"Playfair Display"', 'serif'],
                    body: ['"Inter"', 'sans-serif'],
                },
            }
        }
};
