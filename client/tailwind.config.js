export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vault: {
          bg: '#0a0a0a',
          surface: '#141414',
          card: '#1c1c1c',
          red: '#e50914',
          bone: '#f5f5f1',
          muted: '#808080'
        }
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        body: ['DM Sans', 'sans-serif']
      },
      boxShadow: {
        bloom: '0 18px 45px rgba(229, 9, 20, 0.28)'
      }
    }
  },
  plugins: []
}
