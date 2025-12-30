import { Request, Response } from 'express';
// Change these two lines:
import { MOCK_USER, Role } from '../models/User'; 
import { security } from '../services/SecurityService';

class AuthController {
    static login = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;

            if (email !== MOCK_USER.email) {
                return res.status(401).json({ message: "User not found" });
            }

            const isValid = await security.verifyCredentials(password, MOCK_USER.passwordHash);
            
            if (isValid) {
                return res.status(200).json({ 
                    message: "Login Successful", 
                    role: MOCK_USER.role 
                });
            } else {
                return res.status(401).json({ message: "Invalid Password" });
            }
        } catch (error) {
            console.error("Login Error:", error);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    }
}

// Export the class itself as the default
export default AuthController;