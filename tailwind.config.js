module.exports = {
  content: ['./App.{js,jsx}', './src/**/*.{js,jsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        psx: {
          green: '#00A86B',
          darkGreen:'#087F5B',
          blue: '#1E5BFF',
          yellow: '#FFC857',
          coral: '#FF6B6B',
          ink: '#18212F',
          purple:'#7C5CFF',
          darkPurple:'#6D28D9',
          gold:'#FFD54A',
          white:'#FFFFFF'
        },
      },
    },
  },
  plugins: [],
};
