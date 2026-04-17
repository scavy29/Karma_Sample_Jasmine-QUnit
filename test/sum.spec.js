describe('Sum function', () => {

  it('should add two positive numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('should add negative numbers correctly', () => {
    expect(sum(-2, -3)).toBe(-5);
  });

  it('should handle zero correctly', () => {
    expect(sum(0, 5)).toBe(5);
  });

  it('should handle large numbers', () => {
    expect(sum(1000000, 2000000)).toBe(3000000);
  });

  it('should throw error for string input', () => {
    expect(() => sum("2", 3)).toThrowError('Inputs must be numbers');
  });

  it('should throw error for null input', () => {
    expect(() => sum(null, 3)).toThrowError();
  });

});
  