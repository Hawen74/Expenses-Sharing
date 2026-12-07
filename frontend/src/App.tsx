import { Routes, Route } from 'react-router-dom'
import ExpensePage from './pages/ExpensePage'
import ExpenseCreateUpdate from './pages/ExpenseCreateUpdate'
import Homepage from './pages/Homepage'
import GroupPage from './pages/GroupPage'
import GroupCreateUpdate from './pages/GroupCreateUpdate'
import MemberPage from './pages/MemberPage'
import MemberCreateUpdate from './pages/MemberCreateUpdate'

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