import { DataFactory, User, Product } from '../../src/data/factories';

describe('DataFactory', () => {
  describe('generateUser', () => {
    it('should generate a user with required fields', () => {
      const user = DataFactory.generateUser();
      
      expect(user.id).toBeDefined();
      expect(user.name).toBeDefined();
      expect(user.email).toBeDefined();
      expect(user.username).toBeDefined();
      expect(user.isActive).toBeDefined();
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it('should generate a user with overrides', () => {
      const overrides = {
        name: 'Test User',
        email: 'test@example.com',
        isActive: false
      };
      
      const user = DataFactory.generateUser(overrides);
      
      expect(user.name).toBe('Test User');
      expect(user.email).toBe('test@example.com');
      expect(user.isActive).toBe(false);
    });

    it('should generate unique user IDs', () => {
      const user1 = DataFactory.generateUser();
      const user2 = DataFactory.generateUser();
      
      expect(user1.id).not.toBe(user2.id);
    });
  });

  describe('generateProduct', () => {
    it('should generate a product with required fields', () => {
      const product = DataFactory.generateProduct();
      
      expect(product.id).toBeDefined();
      expect(product.name).toBeDefined();
      expect(product.description).toBeDefined();
      expect(product.price).toBeGreaterThan(0);
      expect(product.category).toBeDefined();
      expect(product.sku).toBeDefined();
      expect(typeof product.inStock).toBe('boolean');
    });

    it('should generate a product with overrides', () => {
      const overrides = {
        name: 'Test Product',
        price: 99.99,
        category: 'Test Category'
      };
      
      const product = DataFactory.generateProduct(overrides);
      
      expect(product.name).toBe('Test Product');
      expect(product.price).toBe(99.99);
      expect(product.category).toBe('Test Category');
    });
  });

  describe('generateCredentials', () => {
    it('should generate credentials with required fields', () => {
      const credentials = DataFactory.generateCredentials();
      
      expect(credentials.username).toBeDefined();
      expect(credentials.password).toBeDefined();
      expect(credentials.email).toBeDefined();
    });

    it('should generate valid email format', () => {
      const credentials = DataFactory.generateCredentials();
      
      expect(credentials.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    });
  });

  describe('generateFormData', () => {
    it('should generate login form data', () => {
      const formData = DataFactory.generateFormData('login');
      
      expect(formData.username).toBeDefined();
      expect(formData.password).toBeDefined();
    });

    it('should generate registration form data', () => {
      const formData = DataFactory.generateFormData('registration') as any;
      
      expect(formData.firstName).toBeDefined();
      expect(formData.lastName).toBeDefined();
      expect(formData.email).toBeDefined();
      expect(formData.username).toBeDefined();
      expect(formData.password).toBeDefined();
      expect(formData.confirmPassword).toBeDefined();
    });
  });
});