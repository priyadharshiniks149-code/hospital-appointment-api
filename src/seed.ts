import prisma from './lib/prisma.js';

async function main() {
    // Create sample patients
    const patient1 = await prisma.patient.upsert({
        where: { email: 'arun@gmail.com' },
        update: {},
        create: {
            name: 'Arun Kumar',
            email: 'arun@gmail.com',
            phone: '9876543210',
            dateOfBirth: new Date('2000-05-15'),
        },
    });

    const patient2 = await prisma.patient.upsert({
        where: { email: 'priya@gmail.com' },
        update: {},
        create: {
            name: 'Priya Sharma',
            email: 'priya@gmail.com',
            phone: '9876543211',
            dateOfBirth: new Date('2001-08-20'),
        },
    });

    // Create sample doctors
    const doctor1 = await prisma.doctor.upsert({
        where: { email: 'doctor1@gmail.com' },
        update: {},
        create: {
            name: 'Dr. Rajesh',
            specialty: 'General Medicine',
            email: 'doctor1@gmail.com',
        },
    });

    const doctor2 = await prisma.doctor.upsert({
        where: { email: 'doctor2@gmail.com' },
        update: {},
        create: {
            name: 'Dr. Meena',
            specialty: 'Cardiology',
            email: 'doctor2@gmail.com',
        },
    });

    // Create a sample appointment if it does not exist
    const existingAppointment = await prisma.appointment.findFirst({
        where: {
            patientId: patient1.id,
            doctorId: doctor1.id,
            status: 'scheduled',
        },
    });

    if (!existingAppointment) {
        await prisma.appointment.create({
            data: {
                patientId: patient1.id,
                doctorId: doctor1.id,
                appointmentDate: new Date('2027-01-10T10:00:00'),
                status: 'scheduled',
                notes: 'Regular health checkup',
            },
        });
    }

    console.log('Sample data inserted successfully!');
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });