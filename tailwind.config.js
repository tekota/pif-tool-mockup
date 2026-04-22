/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'pif-green':       '#004B37',
        'pif-green-light': '#006B4F',
        'pif-green-dark':  '#003327',
        'pif-gold':        '#C8A96E',
        'pif-gold-light':  '#DEC08F',
        'pif-dark':        '#F9FAFB',
        'pif-surface':     '#FFFFFF',
        'pif-surface-2':   '#F0F2F5',
        'pif-border':      '#E1E4E8',
        'pif-text':        '#0D1117',
        'pif-muted':       '#57606A',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
