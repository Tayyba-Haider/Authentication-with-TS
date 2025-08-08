// import { Router } from 'express';
// import { getAllUsers } from '../controller/user';
// import { authenticate } from '../middleware/auth';
// import { authorize } from '../middleware/role';

// const router = Router();

// router.get('/', authenticate, authorize(['admin']), getAllUsers);

import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/role';

const router = Router();

router.get('/admin-dashboard', authenticate, authorize(['admin']), (req: Request, res: Response) => {
  console.log('Access granted: Admin');
  res.json({ message: 'Welcome to Admin Dashboard!' });
});

router.get('/manager-dashboard', authenticate, authorize(['manager','admin']), (req: Request, res: Response) => {
  console.log('Access granted: Manager');
  res.json({ message: 'Welcome to Manager Dashboard!' });
});

router.get('/user-dashboard', authenticate, authorize(['user','admin']), (req: Request, res: Response) => {
  console.log('Access granted: User');
  res.json({ message: 'Welcome to User Dashboard!' });
});

export default router;
