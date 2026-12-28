import prisma from './lib/prisma.js';

export async function createPatient(
    name: string,
    email: string,
    phone?: string,
    dateOfBirth?: Date
) {
    return await prisma.patient.create({
        data: {
            name,
            email,
            phone: phone ?? null,
            dateOfBirth: dateOfBirth ?? null,
        },
    });
}

export async function getPatient(id: number) {
    return await prisma.patient.findUnique({
        where: { id },
    });
}

export async function searchPatients(search: string) {
    return await prisma.patient.findMany({
        where: {
            OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
            ],
        },
    });
}

export async function updatePatientPhone(id: number, phone: string) {
    return await prisma.patient.update({
        where: { id },
        data: { phone },
    });
}

export async function deletePatient(id: number) {
    return await prisma.patient.delete({
        where: { id },
    });
}