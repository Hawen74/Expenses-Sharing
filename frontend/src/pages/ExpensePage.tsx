import { create } from 'axios'
import React from 'react'

const ExpensePage = () => {
    const expenseData = [{
        id: 1,
        group_id: 1,
        title: 'Dinner Restaurant',
        detail: 'drinks, foods',
        amount: 200,
        created_by: 1,
        created_at: '10/29/2026',
        updated_at: '10/29/2026'
    }, {
        id: 2,
        group_id: 1,
        title: 'Cinema',
        detail: 'drinks, tickets',
        amount: 100,
        created_by: 1,
        created_at: '10/29/2026',
        updated_at: '10/29/2026'
    }];

    return (
    <div>
        <h1>Expense Page</h1>
        <p>Where displays all expenses that you are sharing with your members.</p>

        <div>
            {expenseData.map((e) => (
                <div key={e.id}>
                    <p>Number: {e.id}</p>
                    <p>Title: {e.title}</p>
                    <p>Details: {e.detail}</p>
                    <p>Amount: {e.amount}</p>
                    <p>Who created: {e.created_by}</p>
                    <p>When created: {e.created_at}</p>
                    {e.created_at === e.updated_at
                    ? null
                    : (<p>When updated: {e.updated_at}</p>)}
                </div>
            ))}
        </div>
    </div>
);
}

export default ExpensePage