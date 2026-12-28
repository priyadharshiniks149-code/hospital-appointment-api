import prisma from './lib/prisma.js';

// 1. Create a doctor
export async function createDoctor(
    name: string,
    specialty: string,
    email: string
) {
    return await prisma.doctor.create({
        data: {
            name,
            specialty,
            email,
        },
    });
}

// 2. Get doctor by ID
export async function getDoctor(id: number) {
    return await prisma.doctor.findUnique({
        where: { id },
    });
}

// 3. List doctors by specialty
export async function listDoctorsBySpecialty(specialty: string) {
    return await prisma.doctor.findMany({
        where: {
            specialty: {
                equals: specialty,
                mode: 'insensitive',
            },
        },
    });
}

// 4. Delete a doctor
export async function deleteDoctor(id: number) {
    const appointmentCount = await prisma.appointment.count({
        where: { doctorId: id },
    });

    if (appointmentCount > 0) {
        throw new Error(
            'Cannot delete a doctor who still has appointments.'
        );
    }

    return await prisma.doctor.delete({
        where: { id },
    });
}