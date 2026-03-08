import { PrismaClient, RoomStatus, MealStatus } from '@prisma/client';

const prisma = new PrismaClient();

// guest_rooms
export const getAllRooms = async () => {
    return await prisma.guestRoom.findMany();
};

export const allocateRoom = async (requestId: number, roomId: number, checkIn: Date, checkOut: Date) => {
    // Check if room is available
    const room = await prisma.guestRoom.findUnique({ where: { id: roomId } });
    if (!room || room.status !== RoomStatus.AVAILABLE) {
        throw new Error('Room not available');
    }

    const allocation = await prisma.roomAllocation.create({
        data: {
            requestId,
            roomId,
            checkIn,
            checkOut,
        },
    });

    // Update room status
    await prisma.guestRoom.update({
        where: { id: roomId },
        data: { status: RoomStatus.OCCUPIED },
    });

    return allocation;
};

// meal_requests
export const getAllMealRequests = async () => {
    return await prisma.mealRequest.findMany({
        include: { visitRequest: { include: { staff: true } } },
    });
};

export const updateMealStatus = async (id: number, status: MealStatus) => {
    return await prisma.mealRequest.update({
        where: { id },
        data: { status },
    });
};
