import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [income, setIncome] = useState('');
  const [rent, setRent] = useState('');
  const [food, setFood] = useState('');
  const [transport, setTransport] = useState('');
  const [others, setOthers] = useState('');
  const [result, setResult] = useState(null);

  const parseNumber = (value) => {
    if (String(value).trim() === '') return null;
    const n = parseFloat(value);
    return Number.isNaN(n) ? null : n;
  };

  const handleCalculate = () => {
    const fields = [
      { name: 'Monthly Income', value: parseNumber(income) },
      { name: 'Rent/EMI', value: parseNumber(rent) },
      { name: 'Food Expenses', value: parseNumber(food) },
      { name: 'Transport Expenses', value: parseNumber(transport) },
      { name: 'Other Expenses', value: parseNumber(others) },
    ];

    for (const f of fields) {
      if (f.value === null) {
        alert(`${f.name} is required and must be a number.`);
        return;
      }
      if (f.value < 0) {
        alert(`${f.name} must be positive.`);
        return;
      }
    }

    const totalExpenses =
      fields[1].value + fields[2].value + fields[3].value + fields[4].value;
    const balance = fields[0].value - totalExpenses;

    setResult({ balance: Number(balance.toFixed(2)) });
  };

  return (
    <div className="app-container">
      <h1>Budget Calculator</h1>

      <div className="form">
        <label>
          Monthly Income
          <input
            type="number"
            step="0.01"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="Enter monthly income"
          />
        </label>

        <label>
          Rent/EMI
          <input
            type="number"
            step="0.01"
            value={rent}
            onChange={(e) => setRent(e.target.value)}
            placeholder="Enter rent or EMI"
          />
        </label>

        <label>
          Food Expenses
          <input
            type="number"
            step="0.01"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            placeholder="Enter food expense"
          />
        </label>

        <label>
          Transport Expenses
          <input
            type="number"
            step="0.01"
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
            placeholder="Enter transport expense"
          />
        </label>

        <label>
          Other Expenses
          <input
            type="number"
            step="0.01"
            value={others}
            onChange={(e) => setOthers(e.target.value)}
            placeholder="Enter other expenses"
          />
        </label>

        <button className="calc-btn" onClick={handleCalculate}>
          Calculate Balance
        </button>

        {result && (
          <div className="result">
            <p className={result.balance < 0 ? 'negative' : 'positive'}>
              Remaining Balance:{' '}
              {result.balance < 0
                ? `-₹${Math.abs(result.balance)}`
                : `₹${result.balance}`}
            </p>
            <p className={result.balance < 0 ? 'warning' : 'success'}>
              {result.balance < 0
                ? 'You are overspending!'
                : 'Good job managing your expenses!'}
            </p>
          </div>
        )}
      </div>

      <footer className="note">
        Tip: All fields are required and must be positive numbers.
      </footer>
    </div>
  );
}
