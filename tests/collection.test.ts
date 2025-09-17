import { collect, Collection } from '../src/index';

describe('Collection', () => {
  const testData = [
    { id: 1, name: 'John', age: 25, active: true, role: 'admin' },
    { id: 2, name: 'Jane', age: 30, active: false, role: 'user' },
    { id: 3, name: 'Bob', age: 35, active: true, role: 'user' },
    { id: 4, name: 'Alice', age: 28, active: true, role: 'moderator' }
  ];

  describe('where method', () => {
    it('should filter by equality', () => {
      const result = collect(testData).where('active', true);
      expect(result.count()).toBe(3);
      expect(result.all().every(item => item.active)).toBe(true);
    });

    it('should filter with operators', () => {
      const result = collect(testData).where('age', '>', 28);
      expect(result.count()).toBe(2);
      expect(result.all().every(item => item.age > 28)).toBe(true);
    });

    it('should filter with not equal', () => {
      const result = collect(testData).where('role', '!=', 'user');
      expect(result.count()).toBe(2);
      expect(result.all().every(item => item.role !== 'user')).toBe(true);
    });
  });

  describe('whereIn method', () => {
    it('should filter items where field is in array', () => {
      const result = collect(testData).whereIn('role', ['admin', 'moderator']);
      expect(result.count()).toBe(2);
      expect(result.all().every(item => ['admin', 'moderator'].includes(item.role))).toBe(true);
    });
  });

  describe('whereNotIn method', () => {
    it('should filter items where field is not in array', () => {
      const result = collect(testData).whereNotIn('role', ['user']);
      expect(result.count()).toBe(2);
      expect(result.all().every(item => item.role !== 'user')).toBe(true);
    });
  });

  describe('pluck method', () => {
    it('should extract values from a field', () => {
      const result = collect(testData).pluck('name');
      expect(result.all()).toEqual(['John', 'Jane', 'Bob', 'Alice']);
    });
  });

  describe('sortBy method', () => {
    it('should sort by field ascending', () => {
      const result = collect(testData).sortBy('age');
      const ages = result.pluck('age').all();
      expect(ages).toEqual([25, 28, 30, 35]);
    });

    it('should sort by field descending', () => {
      const result = collect(testData).sortBy('age', 'desc');
      const ages = result.pluck('age').all();
      expect(ages).toEqual([35, 30, 28, 25]);
    });
  });

  describe('groupBy method', () => {
    it('should group items by field', () => {
      const result = collect(testData).groupBy('role');
      expect(Object.keys(result)).toEqual(['admin', 'user', 'moderator']);
      expect(result.admin.count()).toBe(1);
      expect(result.user.count()).toBe(2);
      expect(result.moderator.count()).toBe(1);
    });
  });

  describe('take method', () => {
    it('should take first N items', () => {
      const result = collect(testData).take(2);
      expect(result.count()).toBe(2);
      expect(result.first()?.name).toBe('John');
    });
  });

  describe('skip method', () => {
    it('should skip first N items', () => {
      const result = collect(testData).skip(2);
      expect(result.count()).toBe(2);
      expect(result.first()?.name).toBe('Bob');
    });
  });

  describe('unique method', () => {
    const dataWithDuplicates = [
      { id: 1, role: 'admin' },
      { id: 2, role: 'user' },
      { id: 3, role: 'admin' },
      { id: 4, role: 'user' }
    ];

    it('should return unique items by field', () => {
      const result = collect(dataWithDuplicates).unique('role');
      expect(result.count()).toBe(2);
      const roles = result.pluck('role').all();
      expect(roles).toEqual(['admin', 'user']);
    });
  });

  describe('chaining methods', () => {
    it('should allow method chaining', () => {
      const result = collect(testData)
        .where('active', true)
        .whereIn('role', ['admin', 'user'])
        .sortBy('age')
        .take(2)
        .pluck('name');

      expect(result.all()).toEqual(['John', 'Bob']);
    });
  });

  describe('utility methods', () => {
    it('should check if empty', () => {
      expect(collect([]).isEmpty()).toBe(true);
      expect(collect(testData).isEmpty()).toBe(false);
    });

    it('should check if not empty', () => {
      expect(collect([]).isNotEmpty()).toBe(false);
      expect(collect(testData).isNotEmpty()).toBe(true);
    });

    it('should count items', () => {
      expect(collect(testData).count()).toBe(4);
    });

    it('should get first item', () => {
      expect(collect(testData).first()?.name).toBe('John');
      expect(collect([]).first()).toBeUndefined();
    });
  });
});
