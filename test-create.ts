import * as visitService from './src/services/visit.service';
import prisma from './src/lib/prisma';

async function testCreate() {
    try {
        console.log('Attempting to create visit request...');
        const mockData = {
            department: "Computer Science",
            sessionTopic: "Python Automation",
            lectureCount: 2,
            visitStartDate: new Date(),
            visitEndDate: new Date(),
            stayRequired: false,
            mealRequired: true,
            remarks: "Test remark",
            staff: {
                create: {
                    name: "Test User",
                    email: "test@example.com",
                    contact: "9876543210",
                    organization: "Test Org",
                    designation: "Trainer"
                }
            }
        };
        const userId = 1; // Existing admin user ID
        const visit = await visitService.createVisitRequest(mockData, userId);
        console.log('Successfully created visit:', visit);
    } catch (error) {
        console.error('Failed to create visit:');
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

testCreate();
