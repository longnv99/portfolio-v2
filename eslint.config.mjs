import vitals from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
export default [
  ...vitals,
  ...ts,
  { rules: { '@next/next/no-html-link-for-pages': 'off', '@next/next/no-img-element': 'off' } },
]
