# Expense Tracker

A small React and Redux app for recording expenses in your browser. It does not require an account or a backend.

## Features

- Add an expense with an amount and category.
- Search the expense list by title.
- Delete an expense.
- Keep the list in browser local storage between visits.

## Run locally

~~~bash
git clone https://github.com/CoreyPhillipsOfficial/expense-tracker.git
cd expense-tracker
npm install
npm start
~~~

The development server opens at `http://localhost:3000` by default.

## Checks

- `npm test` currently fails because the CRA test runner cannot resolve the installed `react-router-dom` package.
- `npm run build` creates a production build.

## Data and limits

Expenses stay in this browser's local storage. Clearing site data removes them. There is no account, cloud sync, or export feature.
