import React, { useState } from 'react';
import { Delete } from 'lucide-react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (prevValue === null) {
      setPrevValue(currentValue);
    } else if (operation) {
      const result = calculate(prevValue, currentValue, operation);
      setDisplay(String(result));
      setPrevValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && prevValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(prevValue, currentValue, operation);
      setDisplay(String(result));
      setPrevValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const buttons = [
    { label: 'C', onClick: handleClear, className: 'bg-red-500 hover:bg-red-600 text-white' },
    { label: <Delete size={20} />, onClick: handleBackspace, className: 'bg-gray-500 hover:bg-gray-600 text-white' },
    { label: '÷', onClick: () => handleOperation('÷'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: '×', onClick: () => handleOperation('×'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '7', onClick: () => handleNumber(7) },
    { label: '8', onClick: () => handleNumber(8) },
    { label: '9', onClick: () => handleNumber(9) },
    { label: '-', onClick: () => handleOperation('-'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '4', onClick: () => handleNumber(4) },
    { label: '5', onClick: () => handleNumber(5) },
    { label: '6', onClick: () => handleNumber(6) },
    { label: '+', onClick: () => handleOperation('+'), className: 'bg-orange-500 hover:bg-orange-600 text-white' },
    
    { label: '1', onClick: () => handleNumber(1) },
    { label: '2', onClick: () => handleNumber(2) },
    { label: '3', onClick: () => handleNumber(3) },
    { label: '=', onClick: handleEquals, className: 'bg-green-500 hover:bg-green-600 text-white row-span-2' },
    
    { label: '0', onClick: () => handleNumber(0), className: 'col-span-2' },
    { label: '.', onClick: handleDecimal },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 p-4">
      <div className="bg-slate-700 rounded-2xl shadow-2xl p-6 w-full max-w-sm">
        <div className="bg-slate-900 rounded-lg p-4 mb-4">
          <div className="text-right text-slate-400 text-sm h-6">
            {operation && prevValue !== null ? `${prevValue} ${operation}` : ''}
          </div>
          <div className="text-right text-white text-4xl font-light overflow-x-auto">
            {display}
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              className={`${
                btn.className || 'bg-slate-600 hover:bg-slate-500 text-white'
              } rounded-xl p-4 text-xl font-semibold transition-all active:scale-95 shadow-lg flex items-center justify-center`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}