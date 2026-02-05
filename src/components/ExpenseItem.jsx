function ExpenseItem({ expense }) {
  return (
    <li>
      {expense.description} - ${expense.amount}
    </li>
  );
}

export default ExpenseItem;
