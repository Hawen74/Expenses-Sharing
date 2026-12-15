import api from "../api/axios";
import type { Expense, Group, GroupInput } from "../types/types";

// GET
export async function getAllGroups() {
    const response = await api.get<Group[]>('/groups');
    return response.data;
}

// GET BY ID
export async function getGroupById(id: number) {
    const response = await api.get<Group>(`/groups/${id}`);
    return response.data;
}

// GET ALL EXPENSES BY GROUP ID
export async function getAllExpensesById(id: number) {
    const response = await api.get<Expense[]>(`/groups/${id}`);
    return response.data;
}

// POST
export async function createGroup(data: GroupInput) {
    const response = await api.post<Group>('/groups/create', data);
    return response.data;
}

// PUT
export async function updateGroup(id: Number, data: GroupInput) { // removing a property from an existing type.
    const response = await api.put<Group>(`/groups/update/${id}`, data);
    return response.data;
}

// DELETE
export async function deleteGroup(id: Number) {
    const response = await api.delete(`/groups/${id}`);
    return response.data;
}