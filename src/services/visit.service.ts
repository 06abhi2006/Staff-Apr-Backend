import { VisitRequest, VisitStatus, ApprovalDecision, UserRole } from '@prisma/client';
import prisma from '../lib/prisma';

export const createVisitRequest = async (data: any, userId: number) => {
    return await prisma.visitRequest.create({
        data: {
            ...data,
            createdBy: { connect: { id: userId } },
        },
        include: { staff: true },
    });
};

export const getVisitRequests = async (filters: any = {}) => {
    return await prisma.visitRequest.findMany({
        where: filters,
        include: {
            staff: true,
            createdBy: true,
            approvals: true,
            roomAllocations: { include: { room: true } },
            mealRequests: true,
        },
        orderBy: { createdAt: 'desc' },
    });
};

export const getVisitRequestById = async (id: number) => {
    return await prisma.visitRequest.findUnique({
        where: { id },
        include: {
            staff: true,
            createdBy: true,
            approvals: { include: { approver: true } },
            roomAllocations: { include: { room: true } },
            mealRequests: true,
            documents: true,
        },
    });
};

export const updateVisitStatus = async (id: number, status: VisitStatus) => {
    return await prisma.visitRequest.update({
        where: { id },
        data: { status },
    });
};

export const addApproval = async (requestId: number, approverId: number, role: UserRole, decision: ApprovalDecision, remarks?: string) => {
    // Logic to handle multi-step approval
    // 1. HoD approval -> updates status to HOD_APPROVED
    // 2. Director approval -> updates status to DIRECTOR_APPROVED (Final)

    const approval = await prisma.approval.create({
        data: {
            requestId,
            approverId,
            role,
            decision,
            remarks,
            approvedAt: new Date(),
        },
    });

    const visitRequest = await prisma.visitRequest.findUnique({ where: { id: requestId } });

    if (decision === ApprovalDecision.APPROVED) {
        if (role === UserRole.HOD) {
            await updateVisitStatus(requestId, VisitStatus.HOD_APPROVED);
        } else if (role === UserRole.DIRECTOR) {
            await updateVisitStatus(requestId, VisitStatus.DIRECTOR_APPROVED);
            // Trigger email notification here (handled in controller)
        }
    } else if (decision === ApprovalDecision.REJECTED) {
        await updateVisitStatus(requestId, VisitStatus.REJECTED);
    }

    return approval;
};

export const deleteVisitRequest = async (id: number) => {
    return await prisma.visitRequest.delete({
        where: { id },
    });
};
