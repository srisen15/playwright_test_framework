export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  sku: string;
  inStock: boolean;
}

export class DataFactory {
  private static idCounter = 1;

  static generateUser(overrides: Partial<User> = {}): User {
    const id = this.idCounter++;
    return {
      id,
      name: `User ${id}`,
      email: `user${id}@example.com`,
      username: `user${id}`,
      isActive: true,
      createdAt: new Date(),
      ...overrides
    };
  }

  static generateUsers(count: number, overrides: Partial<User> = {}): User[] {
    return Array.from({ length: count }, () => this.generateUser(overrides));
  }

  static generateProduct(overrides: Partial<Product> = {}): Product {
    const id = this.idCounter++;
    return {
      id,
      name: `Product ${id}`,
      description: `Description for product ${id}`,
      price: Math.round(Math.random() * 1000 * 100) / 100,
      category: 'General',
      sku: `SKU-${id}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      inStock: Math.random() > 0.2,
      ...overrides
    };
  }

  static generateProducts(count: number, overrides: Partial<Product> = {}): Product[] {
    return Array.from({ length: count }, () => this.generateProduct(overrides));
  }

  static generateCredentials() {
    const id = Math.random().toString(36).substr(2, 6);
    return {
      username: `testuser${id}`,
      password: `TestPass${id}123!`,
      email: `testuser${id}@example.com`
    };
  }

  static generateFormData(type: 'login' | 'registration' | 'contact' | 'order') {
    const baseData = this.generateCredentials();
    
    switch (type) {
      case 'login':
        return {
          username: baseData.username,
          password: baseData.password
        };
      
      case 'registration':
        return {
          firstName: 'Test',
          lastName: 'User',
          email: baseData.email,
          username: baseData.username,
          password: baseData.password,
          confirmPassword: baseData.password
        };
      
      case 'contact':
        return {
          name: 'Test User',
          email: baseData.email,
          subject: 'Test Subject',
          message: 'This is a test message for contact form.'
        };
      
      case 'order':
        return {
          shippingAddress: '123 Test Street, Test City, TC 12345',
          paymentMethod: 'credit_card',
          cardNumber: '4111111111111111',
          expiryDate: '12/25',
          cvv: '123'
        };
      
      default:
        return baseData;
    }
  }
}