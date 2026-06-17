import { Router } from 'express';
import { registerUser, logInUser, userProfile } from '../controllers/authController';
import { authMiddleware } from '../middleware/auth';


const router = Router();


router.route('/api/register').post(registerUser);
router.route('/api/logIn').post(logInUser);
router.route('/api/profile').get(authMiddleware, userProfile);

export default router;