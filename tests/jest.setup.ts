import 'jest';

// Mock console methods to prevent noise in test output
global.console = {
  ...console,
  log: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
};

// Mock @playwright/test
jest.mock('@playwright/test', () => ({
  expect: jest.fn((value) => ({
    toBeVisible: jest.fn(),
    toBe: jest.fn(),
    toBeGreaterThan: jest.fn(),
    toBeDefined: jest.fn(),
    toHaveLength: jest.fn(),
    toBeInstanceOf: jest.fn(),
  })),
  test: jest.fn(),
  describe: jest.fn(),
  beforeEach: jest.fn(),
  afterEach: jest.fn(),
}));