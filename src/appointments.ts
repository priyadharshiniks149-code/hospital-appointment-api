import prisma from './lib/prisma.js';

// 1. Book an appointment
export async function bookAppointment(
    patientId: number,
    doctorId: number,
    appointmentDate: Date,
    notes?: string
) {
    return await prisma.appointment.create({
       data: {
    appointmentDate,
    notes: notes ?? null,
    patient: {
        connect: { id: patientId },
    },
    doctor: {
        connect: { id: doctorId },
    },
},
        include: {
            patient: true,
            doctor: true,
        },
    });
}

// 2. Get full appointment details
export async function getAppointmentFull(id: number) {
    return await prisma.appointment.findUnique({
        where: { id },
        include: {
            patient: true,
            doctor: true,
        },
    });
}

// 3. Get doctor's upcoming appointments
export async function getDoctorUpcomingAppointments(doctorId: number) {
    return await prisma.appointment.findMany({
        where: {
            doctorId,
            appointmentDate: {
                gte: new Date(),
            },
            status: 'scheduled',
        },
        include: {
            patient: true,
            doctor: true,
        },
        orderBy: {
            appointmentDate: 'asc',
        },
    });
}

// 4. Update appointment status
export async function setAppointmentStatus(
    id: number,
    status: string
) {
    return await prisma.appointment.update({
        where: { id },
        data: { status },
    });
}

// 5. Cancel all scheduled appointments for a patient
export async function cancelAllPatientAppointments(patientId: number) {
    return await prisma.appointment.updateMany({
        where: {
            patientId,
            status: 'scheduled',
        },
        data: {
            status: 'cancelled',
        },
    });
}

// 6. Delete an appointment
export async function deleteAppointment(id: number) {
    return await prisma.appointment.delete({
        where: { id },
    });
}