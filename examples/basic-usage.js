const { collect } = require('../dist/index.js');

// Sample data
const users = [
  { id: 1, name: 'John', age: 25, active: true, role: 'admin' },
  { id: 2, name: 'Jane', age: 30, active: false, role: 'user' },
  { id: 3, name: 'Bob', age: 35, active: true, role: 'user' },
  { id: 4, name: 'Alice', age: 28, active: true, role: 'moderator' }
];

console.log('🚀 Laravel Collection JS Examples\n');

// Basic filtering
console.log('1. Active users:');
const activeUsers = collect(users).where('active', true);
console.log(activeUsers.all());
console.log(`Count: ${activeUsers.count()}\n`);

// Filtering with operators
console.log('2. Users older than 28:');
const olderUsers = collect(users).where('age', '>', 28);
console.log(olderUsers.all());
console.log(`Count: ${olderUsers.count()}\n`);

// whereIn filtering
console.log('3. Admin and moderator users:');
const privilegedUsers = collect(users).whereIn('role', ['admin', 'moderator']);
console.log(privilegedUsers.all());
console.log(`Count: ${privilegedUsers.count()}\n`);

// Method chaining
console.log('4. Active users sorted by age (descending):');
const sortedActiveUsers = collect(users)
  .where('active', true)
  .sortBy('age', 'desc');
console.log(sortedActiveUsers.all());

// Pluck values
console.log('5. User names only:');
const names = collect(users).pluck('name');
console.log(names.all());

// Group by field
console.log('6. Users grouped by role:');
const usersByRole = collect(users).groupBy('role');
Object.keys(usersByRole).forEach(role => {
  console.log(`${role}: ${usersByRole[role].count()} users`);
});

// Complex chaining
console.log('\n7. Complex example - Active users, admin or moderator, sorted by name:');
const result = collect(users)
  .where('active', true)
  .whereIn('role', ['admin', 'moderator'])
  .sortBy('name')
  .pluck('name');

console.log(result.all());
