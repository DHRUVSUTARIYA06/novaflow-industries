/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        novaflow: {
          navy: '#082D68',
          'navy-deep': '#051E47',
          blue: '#1769D2',
          'blue-hover': '#1357B0',
          cyan: '#52B8FF',
          'cyan-soft': '#E3F3FF',
          bg: '#F4F8FC',
          surface: '#FFFFFF',
          text: '#10243A',
          muted: '#4C647E',
          border: '#D7E4F2',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'card-subtle': '0 10px 30px -12px rgba(8, 45, 104, 0.08), 0 2px 6px -1px rgba(8, 45, 104, 0.04)',
        'card-elevated': '0 22px 48px -16px rgba(8, 45, 104, 0.14), 0 4px 12px -2px rgba(23, 105, 210, 0.08)',
        'nav-glass': '0 10px 30px -10px rgba(8, 45, 104, 0.12)',
        'cta-blue': '0 12px 24px -8px rgba(23, 105, 210, 0.42)',
        'cyan-glow': '0 0 28px rgba(82, 184, 255, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.375rem',
        '4xl': '1.75rem',
      },
      letterSpacing: {
        tightest: '-0.035em',
        industrial: '0.12em',
      },
      backgroundImage: {
        'blueprint-grid':
          'linear-gradient(to right, rgba(23, 105, 210, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 105, 210, 0.06) 1px, transparent 1px)',
        'blueprint-grid-dark':
          'linear-gradient(to right, rgba(82, 184, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(82, 184, 255, 0.08) 1px, transparent 1px)',
        'flow-radial':
          'radial-gradient(ellipse at 75% 20%, rgba(82, 184, 255, 0.18), transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(23, 105, 210, 0.08), transparent 50%)',
      },
      backgroundSize: {
        'grid-32': '32px 32px',
        'grid-48': '48px 48px',
      },
    },
  },
  plugins: [],
}
