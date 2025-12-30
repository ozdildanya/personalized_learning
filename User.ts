export enum Role {
    STUDENT = 'Student',
    INSTRUCTOR = 'Instructor',
    ADMIN = 'Admin'
}

export interface User {
    id: string;
    email: string;
    passwordHash: string;
    role: Role;
}

// Add this so AuthController has a user to find!
export const MOCK_USER = {
    id: '1',
    email: 'test@edu.com',
    // Ensure there are NO spaces before or after this string
    passwordHash: '$2b$10$6p2.A9U7vSjRkR0pE.XyO.v9P3B5O0j2QzX9m6f8f8f8f8f8f8f8f', 
    role: 'INSTRUCTOR'
};