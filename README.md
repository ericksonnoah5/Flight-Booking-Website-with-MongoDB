# Flight Booking (MongoDB)

> A full-stack flight booking application — search flights, select seats by
> class, pay, and look up bookings by confirmation number.

## Overview

A React front end backed by an Express and MongoDB API for a fictional airline,
Aethera Airways. Users sign up or log in, search available flights, choose how
many seats to book in each cabin class, complete a payment step, and receive a
generated six-digit confirmation number they can later use to retrieve the
booking.

## Features

- **Account signup and login** against a MongoDB `Users` collection.
- **Flight search and detail views** listing available flights and per-cabin
  seat availability.
- **Seat selection across three cabin classes** — economy, premium economy, and
  first class — with a running total.
- **Booking with a unique confirmation number.** A random six-digit number is
  generated and re-rolled until it does not collide with an existing booking.
- **Seat inventory updates.** Confirming a booking decrements the available
  seat count on the flight document for each class booked.
- **Booking lookup** by confirmation number.

## Tech stack

**Front end:** React 19 · Vite · React Router · Bootstrap · Tailwind CSS
**Back end:** Node.js · Express 5 · MongoDB
**Dev:** ESLint · nodemon

## Getting started

Requires Node.js and a local MongoDB instance listening on `127.0.0.1:27017`
with a database named `aethera_airways` containing `Users`, `Flights`, and
`Bookings` collections.

```sh
# back end — http://localhost:8080
cd backend
npm install
npx nodemon index.js

# front end — http://localhost:5173
cd frontend
npm install
npm run dev
```

## API

| method | route | purpose |
|---|---|---|
| `POST` | `/auth/signup` | create an account |
| `POST` | `/auth/login` | authenticate |
| `GET` | `/flights` | list flights |
| `GET` | `/flights/:id` | one flight's details |
| `POST` | `/bookings` | create a booking, decrement seats |
| `GET` | `/bookings/confirmation/:confirmationNumber` | retrieve a booking |

## Project structure

```
frontend/src/Components/   LandingPage, Signup, Login, Search, Details,
                           Payment, Lookup
backend/index.js           Express server and all route handlers
```

## Limitations

This was built as a coursework prototype and is not production-ready. Notably:
passwords are stored and compared in plaintext rather than hashed, there is no
session or token handling after login, the database connection details are
hardcoded to localhost, and the payment step does not integrate a real payment
processor.

## Credits

Built by Noah Erickson and Klara Seipold.

## License

Released under the [MIT License](LICENSE).
