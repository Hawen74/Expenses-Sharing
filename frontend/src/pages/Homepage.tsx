import { useNavigate } from "react-router-dom"

const Homepage = () => {
    const navigate = useNavigate();

    return (
        <div>
            <button onClick={() => {navigate('/expenses')}}>Expense</button>
            <button onClick={() => {navigate('/groups')}}>Group</button>
            <button onClick={() => {navigate('/members')}}>Member</button>
        </div>
    )
}

export default Homepage