export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#050505', ink2: '#101010', gold: '#D4AF37', champagne: '#F5D88B' },
      fontFamily: { display: ['Cinzel', 'serif'], body: ['Inter', 'sans-serif'] },
      boxShadow: { glow: '0 0 24px rgba(212,175,55,.25)' }
    }
  },
  plugins: []
}
