/**
 * Laravel Collection for JavaScript/TypeScript
 * 
 * Brings Laravel's Collection methods to JavaScript, allowing you to filter,
 * map, and manipulate arrays using familiar Laravel syntax.
 * 
 * @author Ricardo Tulio
 * @license MIT
 */

export class Collection<T = any> {
  private items: T[];

  constructor(items: T[] = []) {
    this.items = [...items];
  }

  /**
   * Filters items where the field matches the given value or condition
   * 
   * @example
   * collect(users).where('active', true)
   * collect(products).where('price', '>', 100)
   * collect(orders).where('status', '!=', 'cancelled')
   */
  where(field: keyof T, operator: string | any = '=', value?: any): Collection<T> {
    let filteredItems: T[];

    if (value === undefined) {
      // where(field, value) - default operator is '='
      value = operator;
      operator = '=';
    }

    filteredItems = this.items.filter(item => {
      const fieldValue = item[field];

      switch (operator) {
        case '=':
        case '==':
          return fieldValue == value;
        case '===':
          return fieldValue === value;
        case '!=':
        case '<>':
          return fieldValue != value;
        case '!==':
          return fieldValue !== value;
        case '>':
          return fieldValue > value;
        case '>=':
          return fieldValue >= value;
        case '<':
          return fieldValue < value;
        case '<=':
          return fieldValue <= value;
        case 'like':
          return String(fieldValue).toLowerCase().includes(String(value).toLowerCase());
        default:
          return fieldValue == value;
      }
    });

    return new Collection(filteredItems);
  }

  /**
   * Filters items where the field value is present in the given array
   * 
   * @example
   * collect(products).whereIn('category_id', [1, 2, 3])
   * collect(users).whereIn('role', ['admin', 'moderator'])
   */
  whereIn(field: keyof T, values: any[]): Collection<T> {
    const filteredItems = this.items.filter(item => 
      values.includes(item[field])
    );
    return new Collection(filteredItems);
  }

  /**
   * Filters items where the field value is NOT present in the given array
   * 
   * @example
   * collect(users).whereNotIn('status', ['banned', 'suspended'])
   */
  whereNotIn(field: keyof T, values: any[]): Collection<T> {
    const filteredItems = this.items.filter(item => 
      !values.includes(item[field])
    );
    return new Collection(filteredItems);
  }

  /**
   * Filters items where the field is not null or undefined
   * 
   * @example
   * collect(users).whereNotNull('email')
   */
  whereNotNull(field: keyof T): Collection<T> {
    const filteredItems = this.items.filter(item => 
      item[field] != null && item[field] !== undefined
    );
    return new Collection(filteredItems);
  }

  /**
   * Filters items where the field is null or undefined
   * 
   * @example
   * collect(users).whereNull('deleted_at')
   */
  whereNull(field: keyof T): Collection<T> {
    const filteredItems = this.items.filter(item => 
      item[field] == null || item[field] === undefined
    );
    return new Collection(filteredItems);
  }

  /**
   * Returns the first item in the collection
   * 
   * @example
   * collect(users).where('active', true).first()
   */
  first(): T | undefined {
    return this.items[0];
  }

  /**
   * Returns all items as a plain array
   * 
   * @example
   * collect(users).where('active', true).all()
   */
  all(): T[] {
    return [...this.items];
  }

  /**
   * Returns the number of items in the collection
   * 
   * @example
   * collect(users).where('active', true).count()
   */
  count(): number {
    return this.items.length;
  }

  /**
   * Determines if the collection is empty
   * 
   * @example
   * collect([]).isEmpty() // true
   */
  isEmpty(): boolean {
    return this.items.length === 0;
  }

  /**
   * Determines if the collection is not empty
   * 
   * @example
   * collect([1, 2, 3]).isNotEmpty() // true
   */
  isNotEmpty(): boolean {
    return this.items.length > 0;
  }

  /**
   * Transforms each item in the collection
   * 
   * @example
   * collect(users).map(user => user.name)
   */
  map<U>(callback: (item: T, index: number) => U): Collection<U> {
    const mappedItems = this.items.map(callback);
    return new Collection(mappedItems);
  }

  /**
   * Filters items using a custom callback function
   * 
   * @example
   * collect(users).filter(user => user.age >= 18)
   */
  filter(callback: (item: T, index: number) => boolean): Collection<T> {
    const filteredItems = this.items.filter(callback);
    return new Collection(filteredItems);
  }

  /**
   * Sorts the collection by a given field
   * 
   * @example
   * collect(users).sortBy('name')
   * collect(products).sortBy('price', 'desc')
   */
  sortBy(field: keyof T, direction: 'asc' | 'desc' = 'asc'): Collection<T> {
    const sortedItems = [...this.items].sort((a, b) => {
      const aValue = a[field];
      const bValue = b[field];

      if (aValue < bValue) return direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    return new Collection(sortedItems);
  }

  /**
   * Takes only the first N items from the collection
   * 
   * @example
   * collect(users).take(5)
   */
  take(limit: number): Collection<T> {
    const takenItems = this.items.slice(0, limit);
    return new Collection(takenItems);
  }

  /**
   * Skips the first N items in the collection
   * 
   * @example
   * collect(users).skip(10)
   */
  skip(offset: number): Collection<T> {
    const skippedItems = this.items.slice(offset);
    return new Collection(skippedItems);
  }

  /**
   * Groups items by a given field
   * 
   * @example
   * collect(users).groupBy('role')
   */
  groupBy(field: keyof T): { [key: string]: Collection<T> } {
    const groups: { [key: string]: T[] } = {};
    
    this.items.forEach(item => {
      const key = String(item[field]);
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(item);
    });

    const result: { [key: string]: Collection<T> } = {};
    Object.keys(groups).forEach(key => {
      result[key] = new Collection(groups[key]);
    });

    return result;
  }

  /**
   * Plucks values from a specific field
   * 
   * @example
   * collect(users).pluck('name')
   */
  pluck<K extends keyof T>(field: K): Collection<T[K]> {
    const pluckedItems = this.items.map(item => item[field]);
    return new Collection(pluckedItems);
  }

  /**
   * Returns unique items based on a field or the entire item
   * 
   * @example
   * collect(users).unique('email')
   * collect([1, 2, 2, 3]).unique()
   */
  unique(field?: keyof T): Collection<T> {
    if (field) {
      const seen = new Set();
      const uniqueItems = this.items.filter(item => {
        const value = item[field];
        if (seen.has(value)) {
          return false;
        }
        seen.add(value);
        return true;
      });
      return new Collection(uniqueItems);
    } else {
      const uniqueItems = [...new Set(this.items)];
      return new Collection(uniqueItems);
    }
  }

  /**
   * Executes a callback for each item (side effects)
   * 
   * @example
   * collect(users).each(user => console.log(user.name))
   */
  each(callback: (item: T, index: number) => void): Collection<T> {
    this.items.forEach(callback);
    return this;
  }

  /**
   * Converts the collection to a JSON string
   */
  toJson(): string {
    return JSON.stringify(this.items);
  }
}

/**
 * Helper function to create a new Collection instance
 * 
 * @example
 * const users = collect([
 *   { name: 'John', age: 25, active: true },
 *   { name: 'Jane', age: 30, active: false }
 * ]);
 * 
 * const activeUsers = users.where('active', true);
 * const adults = users.where('age', '>=', 18);
 */
export function collect<T>(items: T[]): Collection<T> {
  return new Collection(items);
}

/**
 * Type definitions for better TypeScript support
 */
export type CollectionOperator = '=' | '==' | '===' | '!=' | '<>' | '!==' | '>' | '>=' | '<' | '<=' | 'like';

// Default export
export default { Collection, collect };
