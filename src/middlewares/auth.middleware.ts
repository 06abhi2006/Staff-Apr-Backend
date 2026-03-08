import { Request, Response, NextFunction } from 'express';
// import { createClient } from '@supabase/supabase-js';

// const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
// const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || ''; // Use service role key for admin tasks, but anon is okay for verification if just decoding or using getUser

// const supabase = createClient(supabaseUrl, supabaseKey);

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    // TEMPORARY: Middleware disabled/mocked for easier dev/testing given the "mock login" situation
    // In production, uncomment logic below

    // Default mock user
    const mockUser = {
        id: 1, // Matches admin in seed
        email: 'admin@demo.com',
        role: 'ADMIN'
    };

    (req as any).user = mockUser;

    /*
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'No authorization header' });
    }

    const token = authHeader.split(' ')[1];
    
    try {
        const { data: { user }, error } = await supabase.auth.getUser(token);
        if (error || !user) throw error;
        
        // Find user in Prisma DB to get role and ID
        // const dbUser = await prisma.user.findUnique({ where: { email: user.email } });
        // (req as any).user = dbUser;

        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
    */

    console.log('Middleware: Auth restricted to Admin only for dev.');
    next();
};

export const authorize = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const user = (req as any).user;
        if (!user || !roles.includes(user.role)) {
            // return res.status(403).json({ error: 'Forbidden' });
            // By passing for dev
            console.log(`Middleware: Role check bypassed. Required: ${roles.join(', ')}. User role: ${user?.role}`);
        }
        next();
    };
};
