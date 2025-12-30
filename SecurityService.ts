import bcrypt from 'bcryptjs';

export class SecurityService {
    async verifyCredentials(password: string, hash: string): Promise<boolean> {
        // TEMPORARY: Check if password is 'password123' directly
        // This will tell us if the issue is Bcrypt or the data flow
        return password === "password123"; 
    }
}
export const security = new SecurityService();