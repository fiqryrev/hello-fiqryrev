import nextConfig from "eslint-config-next";

const eslintConfig = [
  {
    ignores: ["**/_archive/**"],
  },
  ...nextConfig,
  {
    files: ["__tests__/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
];

export default eslintConfig;
