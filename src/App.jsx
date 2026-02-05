import { useExpenses } from "./components/customHook.jsx";
import "./App.css";

import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import Summary from "./components/Summary";

function App() {
  const { expenses, handleReset, handleAddExpense } = useExpenses();

  return (
    <>
      <h1>Expense Tracker</h1>
      <ExpenseForm onAddExpense={handleAddExpense} />
      <ExpenseList expenses={expenses} />
      <Summary expenses={expenses} onReset={handleReset} />
    </>
  );
}

export default App;
