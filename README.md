# @srisen15/playwright-test-framework

A comprehensive Playwright testing framework with utilities for database operations, form actions, assertions, and data factories.

## Installation

```bash
npm install @srisen15/playwright-test-framework
```

## Features

- **Utilities**: Logger, configuration, and cleanup helpers
- **Actions**: Form interaction utilities (enter text, submit forms)
- **Assertions**: UI, API, and database validation helpers
- **Data Factories**: Test data generation for users, products, and form data
- **TypeScript Support**: Full type definitions included
- **Jest Testing**: Comprehensive unit test coverage

## Usage

### Import utilities

```typescript
import { 
  log, 
  config, 
  cleanup,
  enterText, 
  submitForm,
  assertVisible,
  assertStatus,
  DataFactory 
} from '@srisen15/playwright-test-framework';
```

### Basic Actions

```typescript
import { test } from '@playwright/test';
import { enterText, submitForm } from '@srisen15/playwright-test-framework';

test('form interaction', async ({ page }) => {
  await page.goto('/login');
  
  await enterText(page.locator('#username'), 'testuser');
  await enterText(page.locator('#password'), 'password123');
  await submitForm(page.locator('form'));
});
```

### Data Generation

```typescript
import { DataFactory } from '@srisen15/playwright-test-framework';

// Generate test user
const user = DataFactory.generateUser({ 
  name: 'John Doe', 
  isActive: true 
});

// Generate multiple users
const users = DataFactory.generateUsers(5);

// Generate form data
const loginData = DataFactory.generateFormData('login');
const registrationData = DataFactory.generateFormData('registration');
```

### Assertions

```typescript
import { assertVisible, assertStatus } from '@srisen15/playwright-test-framework';

// UI Assertions
await assertVisible(page.locator('.success-message'));

// API Assertions
const response = await page.request.get('/api/users');
await assertStatus(response, 200);
```

### Utilities

```typescript
import { log, config, cleanup } from '@srisen15/playwright-test-framework';

// Logging
log('Test execution started');

// Configuration
console.log(config.baseURL);

// Cleanup
await cleanup();
```

## API Reference

### Actions
- `enterText(locator: Locator, text: string)` - Fill text input
- `submitForm(locator: Locator)` - Submit form by pressing Enter

### Assertions
- `assertVisible(locator: Locator)` - Assert element is visible
- `assertStatus(response: APIResponse, status: number)` - Assert API response status

### Data Factories
- `DataFactory.generateUser(overrides?)` - Generate test user
- `DataFactory.generateUsers(count, overrides?)` - Generate multiple users
- `DataFactory.generateProduct(overrides?)` - Generate test product
- `DataFactory.generateProducts(count, overrides?)` - Generate multiple products
- `DataFactory.generateCredentials()` - Generate login credentials
- `DataFactory.generateFormData(type)` - Generate form data (login, registration, contact, order)

### Utilities
- `log(message: string)` - Simple logging utility
- `config` - Configuration object with baseURL
- `cleanup()` - Async cleanup utility

## Development

### Setup
```bash
npm install
```

### Build
```bash
npm run build
```

### Test
```bash
npm run test
```

### Test with coverage
```bash
npm run test:coverage
```

## License

MIT

## Repository

https://github.com/srisen15/playwright_test_framework