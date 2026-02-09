
const users = [
  { id: 1, name: 'Alice', role: 'ADMIN' },
  { id: 2, name: 'Bob', role: 'USER' },
  { id: 3, name: 'Charlie', role: 'USER' }
];

const subscriptions = [
  { id: 1, userId: 1, plan: 'PREMIUM', status: 'ACTIVE' },
  { id: 2, userId: 2, plan: 'BASIC', status: 'ACTIVE' },
  { id: 3, userId: 3, plan: 'PREMIUM', status: 'SUSPENDED' }
];

module.exports = {
  users,
  subscriptions
};
