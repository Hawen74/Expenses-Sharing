// Use type: When defining unions, aliases, or combining types.
// Use interface: When defining the structure of objects.

export interface Group {
    id: number;
    name: string;
    created_at: Date;
    purpose: string | null;
};

export interface GroupWithExpenses extends Group {
    expenses: Expense[];
}

export interface GroupInput {
    name: string;
    purpose: string | null;
};

export interface Group_Member {
    group_id: number;
    member_id: number;
    joined_at: Date;
}

export interface Member {
    id: Number
    name: string;
    gender: 'male' | 'female';
}

export interface MemberInput {
    name: string;
    gender: 'male' | 'female';
}

export interface Expense {
    id: number;
    title: string;
    detail: string;
    total: number;
    created_at: Date;
    updated_at: Date;
    group_id: number | null;
    group_name: string | null;
}

export interface ExpenseInput {
    title: string;
    detail: string;
    total: number;
    group_id: number | null;
}