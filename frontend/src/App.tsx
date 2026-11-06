import { Routes, Route, Navigate } from 'react-router-dom'
import ExpensePage from './pages/ExpensePage'
import ExpenseCreateUpdate from './pages/ExpenseCreateUpdate'

const App = () => {
  return (
    <Routes>
      <Route
        path="/expenses"
        element={<ExpensePage />}
      />

      <Route
        path="/expenses/cu"
        element={<ExpenseCreateUpdate />}
      />

      <Route
        path="/expenses/cu/:id"
        element={<ExpenseCreateUpdate />}
      />
    </Routes>
  )
}

export default App