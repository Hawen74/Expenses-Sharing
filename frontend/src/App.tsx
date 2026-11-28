import { Routes, Route, Navigate } from 'react-router-dom'
import ExpensePage from './pages/ExpensePage'
import ExpenseCreateUpdate from './pages/ExpenseCreateUpdate'
import Homepage from './pages/Homepage'
import GroupPage from './pages/GroupPage'
import GroupCreateUpdate from './pages/GroupCreateUpdate'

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

      <Route 
        path="/groups"
        element={<GroupPage />}
      />

      <Route 
        path='/groups/create'
        element={<GroupCreateUpdate />}
      />

      <Route 
        path='/groups/update/:id'
        element={<GroupCreateUpdate />}
      />
    </Routes>
  )
}

export default App