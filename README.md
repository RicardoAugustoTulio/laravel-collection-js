# Laravel Collection JS

[![npm version](https://badge.fury.io/js/laravel-collection-js.svg)](https://badge.fury.io/js/laravel-collection-js)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Bring Laravel's powerful Collection methods to JavaScript/TypeScript! Filter, map, and manipulate arrays using the familiar Laravel syntax you know and love.

## 🚀 Installation

```bash
npm install laravel-collection-js
```

## 📖 Usage

### Basic Example

```typescript
import { collect } from 'laravel-collection-js';

const users = collect([
  { name: 'John', age: 25, active: true, role: 'admin' },
  { name: 'Jane', age: 30, active: false, role: 'user' },
  { name: 'Bob', age: 35, active: true, role: 'user' }
]);

// Filter active users
const activeUsers = users.where('active', true);

// Filter users older than 25
const adults = users.where('age', '>', 25);

// Filter by multiple conditions
const activeAdmins = users
  .where('active', true)
  .where('role', 'admin');

// Get user names only
const names = users.pluck('name');
```

### Laravel-Style Filtering

Just like in Laravel, you can use familiar operators:

```typescript
// Equality
collect(products).where('price', 100)
collect(products).where('category', '=', 'electronics')

// Comparison
collect(products).where('price', '>', 50)
collect(products).where('stock', '>=', 10)
collect(products).where('rating', '<', 3)

// Inequality  
collect(products).where('status', '!=', 'discontinued')
collect(products).where('brand', '<>', 'unknown')

// String matching
collect(products).where('name', 'like', 'phone')
```

### Array Filtering

```typescript
// whereIn - field value is in array
collect(users).whereIn('role', ['admin', 'moderator'])
collect(products).whereIn('category_id', [1, 2, 3])

// whereNotIn - field value is NOT in array  
collect(users).whereNotIn('status', ['banned', 'suspended'])

// whereNull / whereNotNull
collect(users).whereNotNull('email')
collect(posts).whereNull('deleted_at')
```

## 🔧 Available Methods

### Filtering Methods
- `where(field, operator?, value)` - Filter by field condition
- `whereIn(field, values[])` - Filter where field is in array
- `whereNotIn(field, values[])` - Filter where field is NOT in array  
- `whereNull(field)` - Filter where field is null/undefined
- `whereNotNull(field)` - Filter where field is not null/undefined
- `filter(callback)` - Filter with custom function

### Transformation Methods
- `map(callback)` - Transform each item
- `pluck(field)` - Extract values from a field
- `groupBy(field)` - Group items by field value
- `sortBy(field, direction?)` - Sort by field (asc/desc)
- `unique(field?)` - Get unique items

### Utility Methods
- `first()` - Get first item
- `all()` - Get all items as array
- `count()` - Get item count
- `isEmpty()` - Check if empty
- `isNotEmpty()` - Check if not empty
- `take(n)` - Take first N items
- `skip(n)` - Skip first N items
- `each(callback)` - Execute callback for each item

## 🎯 Real-World Examples

### E-commerce Product Filtering

```typescript
import { collect } from 'laravel-collection-js';

const products = collect([
  { id: 1, name: 'iPhone 14', price: 999, category: 'phones', inStock: true },
  { id: 2, name: 'Samsung Galaxy', price: 899, category: 'phones', inStock: false },
  { id: 3, name: 'MacBook Pro', price: 1999, category: 'laptops', inStock: true }
]);

// Available phones under $1000
const affordablePhones = products
  .where('category', 'phones')
  .where('price', '<', 1000)
  .where('inStock', true);

// Group products by category
const productsByCategory = products.groupBy('category');

// Get all product names
const productNames = products.pluck('name').all();
```

### User Management

```typescript
const users = collect([
  { id: 1, name: 'John', role: 'admin', lastLogin: '2023-12-01', active: true },
  { id: 2, name: 'Jane', role: 'user', lastLogin: null, active: true },
  { id: 3, name: 'Bob', role: 'user', lastLogin: '2023-11-15', active: false }
]);

// Active users who have logged in
const activeLoggedInUsers = users
  .where('active', true)
  .whereNotNull('lastLogin');

// Admin and moderator users
const privilegedUsers = users.whereIn('role', ['admin', 'moderator']);

// Recently active users (custom filter)
const recentUsers = users.filter(user => {
  if (!user.lastLogin) return false;
  const loginDate = new Date(user.lastLogin);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return loginDate > thirtyDaysAgo;
});
```

### Data Analysis

```typescript
const orders = collect([
  { id: 1, total: 150, status: 'completed', customerId: 1 },
  { id: 2, total: 75, status: 'pending', customerId: 2 },
  { id: 3, total: 200, status: 'completed', customerId: 1 }
]);

// High-value completed orders
const highValueOrders = orders
  .where('status', 'completed')
  .where('total', '>', 100)
  .sortBy('total', 'desc');

// Orders by status
const ordersByStatus = orders.groupBy('status');

// Total revenue from completed orders
const completedOrders = orders.where('status', 'completed');
const totalRevenue = completedOrders.all()
  .reduce((sum, order) => sum + order.total, 0);
```

## 🔄 Method Chaining

All methods return a new Collection instance, so you can chain them together:

```typescript
const result = collect(data)
  .where('active', true)
  .whereIn('role', ['admin', 'user'])
  .sortBy('name')
  .take(10)
  .pluck('email')
  .all();
```

## 🆚 Comparison with Laravel

This library aims to provide the same API as Laravel Collections:

| Laravel PHP | JavaScript |
|-------------|------------|
| `collect($users)->where('active', true)` | `collect(users).where('active', true)` |
| `collect($products)->whereIn('id', [1,2,3])` | `collect(products).whereIn('id', [1,2,3])` |
| `collect($items)->pluck('name')` | `collect(items).pluck('name')` |
| `collect($data)->groupBy('category')` | `collect(data).groupBy('category')` |

## 📝 TypeScript Support

Full TypeScript support with proper type inference:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

const users = collect<User>([
  { id: 1, name: 'John', email: 'john@example.com', active: true }
]);

// TypeScript knows the return type is Collection<User>
const activeUsers = users.where('active', true);

// TypeScript knows the return type is Collection<string>
const emails = users.pluck('email');
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Laravel Collections](https://laravel.com/docs/collections)
- Built with TypeScript for better developer experience
