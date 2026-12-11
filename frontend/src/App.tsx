import { Routes, Route } from 'react-router-dom'
import ExpensePage from './pages/expenses/ExpensePage'
import ExpenseCreateUpdate from './pages/expenses/ExpenseCreateUpdate'
import Homepage from './pages/Homepage'
import GroupPage from './pages/groups/GroupPage'
import GroupCreateUpdate from './pages/groups/GroupCreateUpdate'
import MemberPage from './pages/members/MemberPage'
import MemberCreateUpdate from './pages/members/MemberCreateUpdate'
import ExpenseById from './pages/expenses/ExpenseById'
import GroupById from './pages/groups/GroupById'

const App = () => {
  return (
    <Routes>
      <Route 
        path='/'
        element={<Homepage />}
      />

      {/* Expenses Page */}
      <Route
        path="/expenses"
        element={<ExpensePage />}
      />
      
      <Route 
        path='/expenses/:id'
        element={<ExpenseById />}
      />

      <Route
        path="/expenses/create"
        element={<ExpenseCreateUpdate />}
      />

      <Route
        path="/expenses/update/:id"
        element={<ExpenseCreateUpdate />}
      />

      {/* Groups Page */}
      <Route 
        path="/groups"
        element={<GroupPage />}
      />

      <Route 
        path='/groups/:id'
        element={<GroupById />}
      />

      <Route 
        path='/groups/create'
        element={<GroupCreateUpdate />}
      />

      <Route 
        path='/groups/update/:id'
        element={<GroupCreateUpdate />}
      />

      {/* Members Page */}
      <Route 
        path="/members"
        element={<MemberPage />}
      />

      <Route 
        path='/members/create'
        element={<MemberCreateUpdate />}
      />

      <Route 
        path='/members/update/:id'
        element={<MemberCreateUpdate />}
      />
    </Routes>
  )
}

export default App