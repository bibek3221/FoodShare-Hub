module.exports = {
    content: [
      './src/**/*.{html,js,jsx,ts,tsx}',  // Adjust the paths to match your project structure
      './public/**/*.html',
    ],
    theme: {
      extend: {
        colors: {
          slate: {
            900: '#1e293b',  // You can customize the slate-900 color if needed
          },
          rose: {
            500: '#F03A61',  // Example custom color for rose
          },
          cyan: {
            500: '#00B5D9',  // Example custom color for cyan
          },
        },
      },
    },
    plugins: [],
  }
  