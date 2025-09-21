import { useEffect, useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  function incrementCount() {
    setCount((count) => count + step);
  }

  function decrementCount() {
    setCount((count) => count - step);
  }

  function incrementStep() {
    setStep((step) => step + 1);
  }

  function decrementStep() {
    setStep((step) => step - 1);
  }

  console.log('--------------------------------');

  useEffect(function () {
    console.log('Effect A');
  });

  useEffect(function () {
    console.log('Effect B');
  }, []);

  useEffect(
    function () {
      console.log('Effect C');
    },
    [count]
  );

  useEffect(
    function () {
      console.log('Effect D');
    },
    [step]
  );

  useEffect(
    function () {
      console.log('Effect E');
    },
    [count, step]
  );

  return (
    <div>
      <h2>Count</h2>
      <button onClick={decrementCount}>Dec</button>
      <span>Count: {count}</span>
      <button onClick={incrementCount}>Inc</button>

      <h2>Step</h2>
      <button onClick={decrementStep}>Dec</button>
      <span>Step: {step}</span>
      <button onClick={incrementStep}>Inc</button>
    </div>
  );
}
