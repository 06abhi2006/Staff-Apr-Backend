import { PrismaClient, VisitingStaff } from '@prisma/client';

const prisma = new PrismaClient();

export const createStaff = async (data: any) => {
    return await prisma.visitingStaff.create({
        data,
    });
};

export const getAllStaff = async () => {
    return await prisma.visitingStaff.findMany();
};

export const getStaffById = async (id: number) => {
    return await prisma.visitingStaff.findUnique({
        where: { id },
    });
};

export const updateStaff = async (id: number, data: any) => {
    return await prisma.visitingStaff.update({
        where: { id },
        data,
    });
};

export const deleteStaff = async (id: number) => {
    return await prisma.visitingStaff.delete({
        where: { id },
    });
};
