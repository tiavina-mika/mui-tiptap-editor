// the settings of `tsconfig.app.json` needed by the tests, which are run as CommonJS unlike the application
const tsconfig = {
  target: 'ES2022',
  lib: ['ES2022', 'DOM', 'DOM.Iterable'],
  module: 'CommonJS',
  moduleResolution: 'node10',
  types: ['node', 'jest', '@emotion/react/types/css-prop', './src/emotion'],
  jsx: 'react-jsx',
  jsxImportSource: '@emotion/react',
  baseUrl: '.',
  paths: { '@/*': ['src/*'] },
  strict: true,
  skipLibCheck: true,
  esModuleInterop: true,
};

/** @type {import('jest').Config} */
module.exports = {
  transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig }] },
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  roots: ['<rootDir>/__tests__/unit'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  setupFilesAfterEnv: [],
  testMatch: ['**/__tests__/unit/**/*.(ts|tsx|js)', '**/__tests__/unit/?(*.)+(spec|test).(ts|tsx|js)'],
};
