function Summary({ expenses, onReset }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <>
      <h3>Total: ${total}</h3>
      {expenses.length > 0 && <button onClick={onReset}>Reset</button>}
    </>
  );
}

export default Summary;
