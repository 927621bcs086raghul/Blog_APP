module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    jest: true,
  },
  extends: [
    "react-app",
    "react-app/jest",
    "eslint:recommended",
  ],
  plugins: ["react", "jsx-a11y", "prettier"], 
  rules: {
    "react/react-in-jsx-scope": "warn",
    'no-console': 'error',
    "no-unused-vars": "warn",
    "react-hooks/exhaustive-deps": "warn",
    "react/prop-types": "off",
    "react-hooks/rules-of-hooks":"warn",
    "no-nested-ternary": "warn"
  },
  settings: {
    react: {
      version: "detect",
    },
  },
};
