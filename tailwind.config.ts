import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050F1C',
          900: '#0B1F3A',
          800: '#0F2847',
          700: '#163460',
          600: '#1B3A6B',
          500: '#254E8A',
          400: '#3B6BAF',
          300: '#5C8FD4',
          200: '#92B8E8',
          100: '#D1E4F7',
          50:  '#EEF5FC'
        },
        gold: {
          600: '#9A7A10',
          500: '#B8920F',
          400: '#C5A028',
          300: '#D4B545',
          200: '#E8D08A',
          100: '#F5EBCC',
          50:  '#FDF8EC'
        },
        graphite: {
          900: '#111827',
          800: '#1F2937',
          700: '#2D3748',
          600: '#374151',
          500: '#4B5563',
          400: '#6B7280',
          300: '#9CA3AF',
          200: '#D1D5DB',
          100: '#F3F4F6',
          50:  '#F9FAFB'
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif']
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        '5xl': ['3rem',    { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        '4xl': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }]
      },
      spacing: {
        // 8px grid
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem'
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #050F1C 0%, #0B1F3A 45%, #163460 100%)',
        'gold-shimmer':
          'linear-gradient(90deg, #C5A028 0%, #E8D08A 50%, #C5A028 100%)'
      },
      boxShadow: {
        'card':    '0 4px 24px -4px rgba(11,31,58,0.18)',
        'card-lg': '0 8px 40px -8px rgba(11,31,58,0.25)',
        'gold':    '0 0 32px -4px rgba(197,160,40,0.35)'
      },
      animation: {
        shimmer: 'shimmer 2.5s linear infinite'
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' }
        }
      }
    }
  },
  plugins: []
}

export default config
