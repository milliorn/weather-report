import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**"] },
  { linterOptions: { reportUnusedDisableDirectives: "error" } },
  ...nextCoreWebVitals
];

export default config;
