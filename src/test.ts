import prisma from './lib/prisma.js';

import {
    createPatient,
    getPatient,
    searchPatients,
    updatePatientPhone,
    deletePatient,
} from './patients.js';

import {
    createDoctor,
    listDoctorsBySpecialty,
    deleteDoctor,
} from './doctors.js';

import {
    bookAppointment,
    getAppointmentFull,
    getDoctorUpcomingAppointments,
    setAppointmentStatus,
    cancelAllPatientAppointments,
    deleteAppointment,
} from './appointments.js';

async function main() {
    const patient = await createPatient(
        'Test Patient',
        'testpatient@example.com',
        '9999999999'
    );

    console.log('Created:', patient.name);

    const found = await getPatient(patient.id);
    console.log('Found:', found?.name);

    const updated = await updatePatientPhone(patient.id, '8888888888');
    console.log('Updated phone:', updated.phone);

    const results = await searchPatients('Test Patient');
    console.log('Search results:', results.length);

    const doctor = await createDoctor(
        'Dr. Test',
        'General Medicine',
        'testdoctor@example.com'
    );

    console.log('Created:', doctor.name);

    const doctors = await listDoctorsBySpecialty('General Medicine');
    console.log('General Medicine doctors:', doctors.length);

    const appointment = await bookAppointment(
        patient.id,
        doctor.id,
        new Date('2027-01-10T10:00:00'),
        'Test appointment'
    );

    console.log('Booked for', appointment.patient?.name);

    const full = await getAppointmentFull(appointment.id);
    console.log(
        'Full fetch:',
        full?.patient?.name,
        'with',
        full?.doctor?.name
    );

    const schedule = await getDoctorUpcomingAppointments(doctor.id);
    console.log('Doctor schedule:', schedule.length, 'appointment(s)');

    try {
        await deleteDoctor(doctor.id);
    } catch (error) {
        console.log(
            'Delete doctor with appointment:',
            (error as Error).message
        );
    }

    await setAppointmentStatus(appointment.id, 'completed');
    console.log('Status updated to: completed');

    const secondAppointment = await bookAppointment(
        patient.id,
        doctor.id,
        new Date('2027-01-11T10:00:00'),
        'Second test appointment'
    );

    const cancelled = await cancelAllPatientAppointments(patient.id);
    console.log('Cancelled scheduled appointments:', cancelled.count);

    await deleteAppointment(appointment.id);
    await deleteAppointment(secondAppointment.id);
    await deleteDoctor(doctor.id);
    await deletePatient(patient.id);

    console.log('Test data cleaned up!');
}

main()
    .catch((error) => {
        console.error('Test failed:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });