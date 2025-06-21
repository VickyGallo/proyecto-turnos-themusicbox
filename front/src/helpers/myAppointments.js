const appointments = [
  {
    id: 1,
    room: 'ROOM 1',
    date: '2025-06-21',
    time: '18:00',
    status: "active",
    user: {
      id: 1,
      name: 'Maria Gomez',
      email: "Maria1@email.com",
      birthdate: "01/02/1999",
      nDni: 12345678,
       },
  },
  {
    id: 2,
    room: 'ROOM 2',
    date: '2025-06-22',
    time: '20:00',
    status: "active",
    user: {
      id: 2,
      name: 'Vicky Gallo',
      email: "vikita2@email.com",
      birthdate: "01/02/2001",
      nDni: 2345678,
       }, 
  },
  {
    id: 3,
    room: 'SALA DE GRABACIÓN',
    date: '2025-06-23',
    time: '16:30',
    status: "cancelled",
    user: {
      id: 2,
      name: 'Jose Perez',
      email: "jose3@email.com",
      birthdate: "01/02/1997",
      nDni: 3456789,
       },
  }
];

export default appointments;
