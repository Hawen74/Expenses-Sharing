import api from "../api/axios";
import type { Member, MemberInput } from "../types/types";

// GET
export async function getAllMembers() {
    const response = await api.get<Member[]>('/members');
    return response.data;
}

// GET BY ID
export async function getMemberById(id: number) {
    const response = await api.get<Member>(`/members/${id}`);
    return response.data;
}

// POST
export async function createMember(data: MemberInput) {
    const response = await api.post<Member>('/members/create', data);
    return response.data;
}

// PUT
export async function updateMember(id: number, data: MemberInput) { // removing a property from an existing type.
    const response = await api.put<Member>(`/members/update/${id}`, data);
    return response.data;
}

// DELETE
export async function deleteMember(id: number) {
    const response = await api.delete(`/members/${id}`);
    return response.data;
}