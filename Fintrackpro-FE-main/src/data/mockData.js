
export const MOCK_USER = {
  name: "Sarah",
  email: "sarah@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  age: 28,
  occupation: "Product Designer"
};

export const MOCK_TRANSACTIONS = [
{
  id: '1',
  merchant: 'Starbucks Coffee',
  amount: -5.40,
  date: new Date().toISOString(),
  category: 'food',
  type: 'expense',
  paymentMethod: 'Apple Pay',
  description: 'Morning coffee run'
},
{
  id: '2',
  merchant: 'Whole Foods Market',
  amount: -84.32,
  date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
  category: 'food',
  type: 'expense',
  paymentMethod: 'Visa ••4242',
  description: 'Weekly groceries'
},
{
  id: '3',
  merchant: 'Uber Ride',
  amount: -14.20,
  date: new Date(Date.now() - 86400000).toISOString(),
  category: 'transport',
  type: 'expense',
  paymentMethod: 'Mastercard ••8888',
  description: 'Ride to downtown'
},
{
  id: '4',
  merchant: 'Freelance Payment',
  amount: 1250.00,
  date: '2023-10-24T10:00:00Z',
  category: 'income',
  type: 'income',
  paymentMethod: 'Bank Transfer',
  description: 'Project Alpha milestone'
},
{
  id: '5',
  merchant: 'Netflix Subscription',
  amount: -15.99,
  date: '2023-10-22T09:00:00Z',
  category: 'utilities',
  type: 'expense',
  paymentMethod: 'Visa ••4242',
  description: 'Monthly subscription'
},
{
  id: '6',
  merchant: 'Target',
  amount: -45.50,
  date: '2023-10-20T14:30:00Z',
  category: 'shopping',
  type: 'expense',
  paymentMethod: 'Visa ••4242',
  description: 'Home supplies'
},
{
  id: '7',
  merchant: 'Electric Bill',
  amount: -120.00,
  date: '2023-10-15T08:00:00Z',
  category: 'bills',
  type: 'expense',
  paymentMethod: 'Bank Transfer',
  description: 'October electricity'
}];


export const MOCK_GOALS = [
{
  id: '1',
  name: 'Bali Vacation',
  current: 2400,
  target: 3000,
  icon: '🌴',
  color: 'mint',
  deadline: '2024-06-01'
},
{
  id: '2',
  name: 'New Macbook',
  current: 1200,
  target: 2000,
  icon: '💻',
  color: 'blue',
  deadline: '2023-12-25'
},
{
  id: '3',
  name: 'Emergency Fund',
  current: 8500,
  target: 10000,
  icon: '🛡️',
  color: 'coral',
  deadline: '2024-01-01'
}];


export const MOCK_BILLS = [
{
  id: '1',
  name: 'Rent',
  amount: 1800,
  dueDate: '2023-11-01',
  recurrence: 'monthly',
  isPaid: false
},
{
  id: '2',
  name: 'Spotify',
  amount: 9.99,
  dueDate: '2023-10-28',
  recurrence: 'monthly',
  isPaid: false
},
{
  id: '3',
  name: 'Internet',
  amount: 60,
  dueDate: '2023-10-30',
  recurrence: 'monthly',
  isPaid: false
},
{
  id: '4',
  name: 'Car Insurance',
  amount: 140,
  dueDate: '2023-11-05',
  recurrence: 'monthly',
  isPaid: false
}];


export const MOCK_TIPS = [
{
  id: '1',
  title: 'Dining Out Analysis',
  content: "Hey! I noticed you spent 15% less on dining out this week compared to last week. That's an extra $45 in your pocket! 🎉",
  category: 'saving',
  acknowledged: false
},
{
  id: '2',
  title: 'Subscription Alert',
  content: "You have 3 subscriptions renewing next week totaling $35. Are you still using all of them?",
  category: 'alert',
  acknowledged: false
},
{
  id: '3',
  title: 'Goal Projection',
  content: "At your current savings rate, you'll hit your 'Bali Vacation' goal 2 weeks early! 🌴",
  category: 'goal',
  acknowledged: false
}];