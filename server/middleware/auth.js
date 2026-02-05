import { clerkClient } from '@clerk/clerk-sdk-node';

export const requireAuth = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No authorization token provided' });
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify the session token with Clerk
        const session = await clerkClient.sessions.verifySession(token);

        if (!session) {
            return res.status(401).json({ error: 'Invalid or expired token' });
        }

        // Get user info from Clerk
        const user = await clerkClient.users.getUser(session.userId);

        // Attach user info to request
        req.user = {
            id: user.id,
            email: user.emailAddresses[0]?.emailAddress,
            name: user.fullName || user.username,
            imageUrl: user.imageUrl
        };

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(401).json({ error: 'Authentication failed' });
    }
};
