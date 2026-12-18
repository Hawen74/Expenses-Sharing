export interface Expense {
    id: number
    title: string
    detail: string
    total: number
    created_at: Date
    updated_at: Date
    group_id: number | null
    group_name?: string | null
}

export interface ExpenseInput {
    title: string;
    detail: string;
    total: number;
    group_id: number | null;
}

export interface Group {
    id: number;
    name: string;
    created_at: Date;
    purpose: string | null;
};

export interface GroupInput {
    name: string;
    purpose: string;
}

export interface GroupWithExpenses extends Group {
    expenses: Expense[];
}

export interface Member {
    id: Number
    name: string;
    gender: 'male' | 'female';
}

export interface MemberInput {
    name: string;
    gender: 'male' | 'female' | '';
}