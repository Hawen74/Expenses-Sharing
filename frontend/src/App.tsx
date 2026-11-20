import { Routes, Route, Navigate } from 'react-router-dom'
import ExpensePage from './pages/ExpensePage'
import ExpenseCreateUpdate from './pages/ExpenseCreateUpdate'
import Homepage from './pages/Homepage'

const App = () => {
  return (
    <Routes>
      <Route 
        path='/'
        element={<Homepage />}
      />

      <Route
        path="/expenses"
        element={<ExpensePage />}
      />

      <Route
        path="/expenses/create"
        element={<ExpenseCreateUpdate />}
      />

      <Route
        path="/expenses/update/:id"
        element={<ExpenseCreateUpdate />}
      />
    </Routes>
  )
}

export default App