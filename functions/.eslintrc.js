module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
    // CRITICAL FIX: Adds support for 'module', 'exports', and 'require'
    commonjs: true, 
  },
  parserOptions: {
    // Ensures modern syntax (like arrow functions) is recognized for Node 22
    "ecmaVersion": 2022, 
  },
  extends: [
    "eslint:recommended",
    "google",
  ],
  rules: {
    "no-restricted-globals": ["error", "name", "length"],
    "prefer-arrow-callback": "error",
    "quotes": ["error", "double", {"allowTemplateLiterals": true}],
  },
  overrides: [
    {
      files: ["**/*.spec.*"],
      env: {
        mocha: true,
      },
      rules: {},
    },
  ],
};