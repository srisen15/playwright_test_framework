import { log } from '../../src/utils/logger';

describe('Logger', () => {
  let originalConsoleLog: typeof console.log;

  beforeEach(() => {
    originalConsoleLog = console.log;
    console.log = jest.fn();
  });

  afterEach(() => {
    console.log = originalConsoleLog;
    jest.clearAllMocks();
  });

  describe('log', () => {
    it('should log messages with [LOG] prefix', () => {
      const message = 'Test log message';
      
      log(message);
      
      expect(console.log).toHaveBeenCalledWith('[LOG]: Test log message');
    });

    it('should handle empty messages', () => {
      const message = '';
      
      log(message);
      
      expect(console.log).toHaveBeenCalledWith('[LOG]: ');
    });

    it('should handle messages with special characters', () => {
      const message = 'Test with special chars: @#$%^&*()';
      
      log(message);
      
      expect(console.log).toHaveBeenCalledWith('[LOG]: Test with special chars: @#$%^&*()');
    });
  });
});