export interface Expense {
    id: number;
    title: string;
    detail: string;
    total: number;
    created_at: Date;
    updated_at: Date;
    group_id: number;
}

export interface ExpenseInput {
    title: string;
    detail: string;
    total: number;
}