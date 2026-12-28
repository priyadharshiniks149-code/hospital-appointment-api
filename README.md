# Hospital Appointment API

A hospital appointment management API built using Node.js, TypeScript, Prisma ORM, and PostgreSQL.

## Features

- Create, view, search, update, and delete patients.
- Create, view, and delete doctors.
- List doctors by specialty.
- Book and view appointments.
- Update appointment status.
- Cancel patient appointments.
- Prevent deletion of doctors who have appointments.

## Technologies

- Node.js
- TypeScript
- Prisma ORM
- PostgreSQL

## Run the project

Install dependencies:

```bash
npm install
```

Run database seed:

```bash
npx prisma db seed
```

Run tests:

```bash
npx tsx src/test.ts
```

