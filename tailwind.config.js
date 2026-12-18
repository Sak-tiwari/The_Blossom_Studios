/** Build: npx tailwindcss@3 -i assets/css/input.css -o assets/css/styles.css --minify */
module.exports = {
    content: ['./**/*.html'],

        theme: {
            extend: {
                colors: {
                    cream: '#FBF7F2',
                    'cream-dark': '#F1E8DF',
                    blush: '#F4ECE4',
                    'blush-dark': '#EADFD3',
                    'rose-gold': '#7C3F4C',
                    'rose-gold-dark': '#5E2D38',
                    'rose-gold-light': '#D9B4BB',
                    'rose-gold-pale': '#F1E1E3',
                    gold: '#B8935A',
                    'gold-dark': '#7A5A24',
                    'gold-light': '#E8D2A6',
                    charcoal: '#1F1819',
                    'charcoal-light': '#3A2F32',
                    'text-body': '#4A3F42',
                    'text-muted': '#6B5F62',
                    'border-soft': '#E6DACB',
                    'border-light': '#ECE2D6',
                },
                borderRadius: { xl: '0.25rem', '2xl': '0.375rem', '3xl': '0.5rem' },
                fontFamily: {
                    display: ['"Cormorant Garamond"', 'serif'],
                    body: ['"Inter"', 'sans-serif'],
                },
            }
        }
};
