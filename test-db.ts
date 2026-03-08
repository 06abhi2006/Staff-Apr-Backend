import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testConnection() {
    try {
        console.log('Testing connection to database...');
        const userCount = await prisma.user.count();
        console.log('Successfully connected! User count:', userCount);

        console.log('Testing visit request fetch...');
        const visits = await prisma.visitRequest.findMany({
            include: {
                staff: true,
                createdBy: true,
                approvals: true,
                roomAllocations: { include: { room: true } },
                mealRequests: true,
            }
        });
        console.log('Successfully fetched visits! Count:', visits.length);
    } catch (error) {
        console.error('Failed to connect to database:');
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();
