import { PrismaClient, UserRole, RoomStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding...');

    // Hash password
    const password = await bcrypt.hash('password123', 10);

    // 1. Create Users
    const users = [
        {
            name: 'System Admin',
            email: 'admin@demo.com',
            password,
            role: UserRole.ADMIN,
            department: 'Administration',
        },
        {
            name: 'Director Name',
            email: 'director@demo.com',
            password,
            role: UserRole.DIRECTOR,
            department: 'Management',
        },
        {
            name: 'Dr. Smith (HoD)',
            email: 'hod@demo.com',
            password,
            role: UserRole.HOD,
            department: 'Computer Science',
        },
        {
            name: 'Guest House Manager',
            email: 'guest@demo.com',
            password,
            role: UserRole.GUEST_MANAGER,
            department: 'Guest House',
        },
        {
            name: 'Canteen Manager',
            email: 'canteen@demo.com',
            password,
            role: UserRole.STAFF, // Assuming STAFF for canteen for now, or add specific role
            department: 'Canteen',
        },
    ];

    for (const u of users) {
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: u,
        });
        console.log(`Created user with id: ${user.id}`);
    }

    // 2. Create Visiting Staff (was Guest)
    const staffMembers = [
        {
            name: 'Dr. Alan Grant',
            organization: 'University of Montana',
            designation: 'Paleontologist',
            contact: '1234567890',
            email: 'alan@dino.com',
        },
        {
            name: 'Dr. Ellie Sattler',
            organization: 'University of Montana',
            designation: 'Paleobotanist',
            contact: '0987654321',
            email: 'ellie@dino.com',
        }
    ];

    for (const s of staffMembers) {
        await prisma.visitingStaff.create({
            data: s
        });
    }

    // 2. Create Guest Rooms
    const rooms = [
        { roomNumber: '101', roomType: 'Single' },
        { roomNumber: '102', roomType: 'Single' },
        { roomNumber: '201', roomType: 'Double' },
        { roomNumber: '202', roomType: 'Double' },
        { roomNumber: '301', roomType: 'Suite' },
    ];

    for (const r of rooms) {
        await prisma.guestRoom.upsert({
            where: { roomNumber: r.roomNumber },
            update: {},
            create: {
                ...r,
                status: RoomStatus.AVAILABLE,
            },
        });
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
