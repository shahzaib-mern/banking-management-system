// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a237e',
        'primary-light': '#534bae',
        'primary-dark': '#000051',

        secondary: '#00acc1',
        'secondary-light': '#5ddef4',
        'secondary-dark': '#007c91',

        box:'#871F78 ',
        'box-light':'#A7429C',
        'box-dark':'#5C125E',
        success: '#4caf50',
        warning: '#ff9800',
        danger: '#f44336',

        light: '#f5f5f5',
        dark: '#333333',
        gray: '#757575',
        'gray-light': '#f0f0f0',
        border: '#dddddd',
        warningGreen : '#ff9800'
      },
    },
  },
  plugins: [],
};
