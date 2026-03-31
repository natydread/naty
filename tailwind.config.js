/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        telegram: {
          bg: '#0e1621',
          panel: '#17212b',
          accent: '#2481cc',
          incoming: '#f4f4f5',
          outgoing: '#c6f3d6',
        },
      },
      backgroundImage: {
        'chat-pattern':
          'radial-gradient(rgba(255,255,255,0.05) 0.5px, transparent 0.5px), radial-gradient(rgba(255,255,255,0.04) 0.5px, transparent 0.5px)',
      },
      backgroundSize: {
        pattern: '22px 22px',
      },
      backgroundPosition: {
        pattern: '0 0, 11px 11px',
      },
    },
  },
  plugins: [],
};
