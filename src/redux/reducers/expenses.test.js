import { addExpense, deleteExpense, searchExpense } from '../actions/expenses';
import { expenseReducer } from './expenses';

test('adds and deletes an expense in state and local storage', () => {
  const expense = { title: 'Groceries', amount: 25, createdAt: '2026-01-01' };
  const initial = { expenseList: [], query: '' };

  const added = expenseReducer(initial, addExpense(expense));
  expect(added.expenseList).toEqual([expense]);
  expect(JSON.parse(localStorage.getItem('expense-list'))).toEqual([expense]);

  const deleted = expenseReducer(added, deleteExpense(expense));
  expect(deleted.expenseList).toEqual([]);
  expect(JSON.parse(localStorage.getItem('expense-list'))).toEqual([]);
});

test('updates the search query without changing expenses', () => {
  const initial = { expenseList: [{ title: 'Groceries' }], query: '' };
  expect(expenseReducer(initial, searchExpense('gro'))).toEqual({
    expenseList: initial.expenseList,
    query: 'gro',
  });
});
