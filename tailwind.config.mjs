/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#101014',
        champagne: '#C6A46C',
        plum: '#512C58',
        ivory: '#F2EDE5',
      },
    },
  },
};
