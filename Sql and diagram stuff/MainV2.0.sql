CREATE DATABASE AirlineSystem;
USE AirlineSystem;

CREATE TABLE aircrafts(
	aircraftID INT IDENTITY(1, 1),
	aircraftName VARCHAR(30)  NOT NULL PRIMARY KEY,
);

CREATE TABLE crew(
	crewID INT IDENTITY(1, 1) PRIMARY KEY,
	jobTitle VARCHAR(100),
	salary NUMERIC(5, 0),
	assignedAircraft VARCHAR(30) FOREIGN KEY REFERENCES aircrafts(aircraftName)
);

CREATE TABLE passengers(
	passengerID INT IDENTITY(1, 1) PRIMARY KEY,
	passengerName VARCHAR(50) NOT NULL,
	passportNumber VARCHAR(20) NOT NULL UNIQUE,
	phone INT NOT NULL UNIQUE,
	email VARCHAR(30) UNIQUE CHECK(email LIKE '%@%')
);

CREATE TABLE flights(
	flightID INT IDENTITY(1, 1) PRIMARY KEY,
	origin VARCHAR(30) NOT NULL,
	destination VARCHAR(30) NOT NULL,
	aircraftName VARCHAR(30) FOREIGN KEY REFERENCES aircrafts(aircraftName),
	departureTime DATETIME,
	arrivalTime DATETIME,
	status VARCHAR(20)
);

CREATE TABLE tickets(
	ticketID INT IDENTITY(1, 1) PRIMARY KEY,
	seatNumber CHAR(3) NOT NULL,
	class VARCHAR(10),
	price NUMERIC(7, 2),
	passengerID INT FOREIGN KEY REFERENCES passengers(passengerID),
	flightID INT FOREIGN KEY REFERENCES flights(flightID)
);


-- ============================================================
--  Airline Reservation System — Test Data
--  Matches exact table definitions from CREATE TABLE scripts
--  Insertion order: aircrafts → passengers → flights → tickets
-- ============================================================

-- ─── Clear existing data (optional, comment out if not needed) ───────────────
 DELETE FROM tickets;
 DELETE FROM flights;
 DELETE FROM passengers;
 DELETE FROM aircrafts;

DBCC CHECKIDENT ('tickets',    RESEED, 0);
DBCC CHECKIDENT ('flights',    RESEED, 0);
DBCC CHECKIDENT ('passengers', RESEED, 0);
DBCC CHECKIDENT ('aircrafts',  RESEED, 0);


-- ─── AIRCRAFTS (4 rows) ──────────────────────────────────────────────────────
-- aircraftName is the PRIMARY KEY — flights reference this column directly
INSERT INTO aircrafts (aircraftName) VALUES
('Boeing 737'),
('Boeing 777'),
('Airbus A320'),
('Airbus A380');

-- ─── PASSENGERS (70 rows) ────────────────────────────────────────────────────
-- phone   → INT, must fit within INT range (~2.1 billion max), no symbols
-- email   → VARCHAR(30), kept short
INSERT INTO passengers (passengerName, passportNumber, phone, email) VALUES
-- Egyptian (15)
('Ahmed Hassan',       'EG10234567', 100123456, 'a.hassan@mail.com'),
('Sara Mohamed',       'EG10345678', 111234567, 's.mohamed@mail.com'),
('Omar Khalil',        'EG10456789', 122345678, 'o.khalil@mail.com'),
('Nour Ibrahim',       'EG10567890', 100456789, 'n.ibrahim@mail.com'),
('Youssef Ali',        'EG10678901', 111567890, 'y.ali@mail.com'),
('Mariam Sayed',       'EG10789012', 122678901, 'm.sayed@mail.com'),
('Khaled Mahmoud',     'EG10890123', 100789012, 'k.mahmoud@mail.com'),
('Layla Farouk',       'EG10901234', 111890123, 'l.farouk@mail.com'),
('Tariq Nasser',       'EG11012345', 122901234, 't.nasser@mail.com'),
('Dina Ramadan',       'EG11123456', 100012345, 'd.ramadan@mail.com'),
('Hana Adel',          'EG11234567', 111123456, 'h.adel@mail.com'),
('Mostafa Samir',      'EG11345678', 122234567, 'm.samir@mail.com'),
('Rania Gamal',        'EG11456789', 100345678, 'r.gamal@mail.com'),
('Amr Fouad',          'EG11567890', 111456789, 'a.fouad@mail.com'),
('Salma Essam',        'EG11678901', 122567890, 's.essam@mail.com'),

-- British (10)
('James Smith',        'GB20123456', 791112345, 'j.smith@mail.com'),
('Emma Johnson',       'GB20234567', 792223456, 'e.johnson@mail.com'),
('Oliver Brown',       'GB20345678', 793334567, 'o.brown@mail.com'),
('Sophie Williams',    'GB20456789', 794445678, 's.williams@mail.com'),
('Harry Taylor',       'GB20567890', 795556789, 'h.taylor@mail.com'),
('Isla Clarke',        'GB20678901', 796667890, 'i.clarke@mail.com'),
('George Walker',      'GB20789012', 797778901, 'g.walker@mail.com'),
('Poppy Hall',         'GB20890123', 798889012, 'p.hall@mail.com'),
('Archie Allen',       'GB20901234', 799990123, 'a.allen@mail.com'),
('Lily Young',         'GB21012345', 790001234, 'l.young@mail.com'),

-- Saudi (8)
('Mohammed Alrashid',  'AE30123456', 501234567, 'm.alrashid@mail.com'),
('Fatima Alzahra',     'AE30234567', 552345678, 'f.alzahra@mail.com'),
('Abdullah Khalfan',   'AE30345678', 503456789, 'a.khalfan@mail.com'),
('Aisha Mansoor',      'AE30456789', 554567890, 'a.mansoor@mail.com'),
('Rashid Almaktoum',   'AE30567890', 505678901, 'r.almaktoum@mail.com'),
('Noura Alfalasi',     'AE30678901', 556789012, 'n.alfalasi@mail.com'),
('Hamdan Alnahyan',    'AE30789012', 507890123, 'h.alnahyan@mail.com'),
('Maitha Alqasimi',    'AE30890123', 558901234, 'm.alqasimi@mail.com'),

-- American (10)
('John Davis',         'US60123456', 212123456, 'j.davis@mail.com'),
('Emily Wilson',       'US60234567', 212234567, 'e.wilson@mail.com'),
('Michael Brown',      'US60345678', 212345678, 'm.brown@mail.com'),
('Sarah Martinez',     'US60456789', 212456789, 's.martinez@mail.com'),
('Daniel Anderson',    'US60567890', 212567890, 'd.anderson@mail.com'),
('Jessica Thomas',     'US60678901', 212678901, 'j.thomas@mail.com'),
('Christopher Lee',    'US60789012', 212789012, 'c.lee@mail.com'),
('Ashley Jackson',     'US60890123', 212890123, 'a.jackson@mail.com'),
('Matthew Harris',     'US60901234', 212901234, 'm.harris@mail.com'),
('Amanda White',       'US61012345', 213012345, 'a.white@mail.com'),

-- French (7)
('Pierre Dupont',      'FR40123456', 612345678, 'p.dupont@mail.com'),
('Marie Lefebvre',     'FR40234567', 623456789, 'm.lefebvre@mail.com'),
('Jean Martin',        'FR40345678', 634567890, 'j.martin@mail.com'),
('Camille Bernard',    'FR40456789', 645678901, 'c.bernard@mail.com'),
('Louis Petit',        'FR40567890', 656789012, 'l.petit@mail.com'),
('Chloe Dubois',       'FR40678901', 667890123, 'c.dubois@mail.com'),
('Antoine Moreau',     'FR40789012', 678901234, 'a.moreau@mail.com'),

-- German (6)
('Klaus Weber',        'DE50123456', 170123456, 'k.weber@mail.com'),
('Anna Muller',        'DE50234567', 171234567, 'a.muller@mail.com'),
('Hans Schneider',     'DE50345678', 172345678, 'h.schneider@mail.com'),
('Lena Fischer',       'DE50456789', 173456789, 'l.fischer@mail.com'),
('Markus Wagner',      'DE50567890', 174567890, 'm.wagner@mail.com'),
('Julia Becker',       'DE50678901', 175678901, 'j.becker@mail.com'),

-- Turkish (5)
('Mehmet Yilmaz',      'TR70123456', 532123456, 'm.yilmaz@mail.com'),
('Ayse Kaya',          'TR70234567', 533234567, 'a.kaya@mail.com'),
('Ali Demir',          'TR70345678', 534345678, 'a.demir@mail.com'),
('Zeynep Celik',       'TR70456789', 535456789, 'z.celik@mail.com'),
('Burak Sahin',        'TR70567890', 536567890, 'b.sahin@mail.com'),

-- Italian (5)
('Marco Rossi',        'IT80123456', 333123456, 'm.rossi@mail.com'),
('Giulia Ferrari',     'IT80234567', 334234567, 'g.ferrari@mail.com'),
('Luca Ricci',         'IT80345678', 335345678, 'l.ricci@mail.com'),
('Sofia Esposito',     'IT80456789', 336456789, 's.esposito@mail.com'),
('Matteo Romano',      'IT80567890', 337567890, 'm.romano@mail.com'),

-- Other (4)
('Carlos Garcia',      'ES92123456', 612123456, 'c.garcia@mail.com'),
('Isabella Lopez',     'ES92234567', 613234567, 'i.lopez@mail.com'),
('Lars Andersen',      'DK90123456', 201234567, 'l.andersen@mail.com'),
('Zara Ahmed',         'PK94123456', 300123456, 'z.ahmed@mail.com');

-- ─── FLIGHTS (15 rows) ───────────────────────────────────────────────────────
-- aircraftName must match a value in the aircrafts table
INSERT INTO flights (origin, destination, aircraftName, departureTime, arrivalTime, status) VALUES
('Cairo',     'Dubai',    'Boeing 737',  '2026-05-01 06:00', '2026-05-01 10:30', 'Scheduled'),
('Cairo',     'London',   'Airbus A320', '2026-05-01 08:15', '2026-05-01 14:45', 'Scheduled'),
('Cairo',     'Paris',    'Boeing 777',  '2026-05-01 10:00', '2026-05-01 16:20', 'Scheduled'),
('Cairo',     'New York', 'Airbus A380', '2026-05-01 13:30', '2026-05-01 23:50', 'Scheduled'),
('Cairo',     'Istanbul', 'Boeing 737',  '2026-05-02 07:45', '2026-05-02 11:15', 'Scheduled'),
('Dubai',     'Cairo',    'Boeing 737',  '2026-05-01 12:00', '2026-05-01 14:30', 'Scheduled'),
('Dubai',     'London',   'Airbus A380', '2026-05-01 14:00', '2026-05-01 22:00', 'Scheduled'),
('Dubai',     'New York', 'Boeing 777',  '2026-05-02 01:00', '2026-05-02 13:00', 'Scheduled'),
('London',    'Cairo',    'Airbus A320', '2026-05-01 16:00', '2026-05-01 22:30', 'Scheduled'),
('London',    'New York', 'Airbus A380', '2026-05-02 11:00', '2026-05-02 21:30', 'Scheduled'),
('New York',  'Cairo',    'Airbus A380', '2026-05-01 22:00', '2026-05-02 16:00', 'Scheduled'),
('New York',  'London',   'Boeing 777',  '2026-05-02 18:00', '2026-05-03 06:00', 'Scheduled'),
('Paris',     'Cairo',    'Boeing 777',  '2026-05-01 17:30', '2026-05-02 00:00', 'Scheduled'),
('Istanbul',  'Cairo',    'Boeing 737',  '2026-05-02 13:00', '2026-05-02 15:30', 'Scheduled'),
('Frankfurt', 'Cairo',    'Airbus A320', '2026-05-03 17:00', '2026-05-03 23:30', 'Scheduled');

-- ─── TICKETS (80 rows) ───────────────────────────────────────────────────────
-- seatNumber → CHAR(3): '1A' stored as '1A ', '16A' as '16A' — all valid
-- class      → VARCHAR(10): 'First', 'Business', 'Economy' all fit
-- price      → NUMERIC(7,2)

INSERT INTO tickets (passengerID, flightID, seatNumber, class, price) VALUES
-- Flight 1: Cairo → Dubai
(1,  1, '1A',  'First',    900.00),
(2,  1, '2B',  'First',    900.00),
(3,  1, '6A',  'Business', 500.00),
(4,  1, '6B',  'Business', 500.00),
(5,  1, '7C',  'Business', 500.00),
(6,  1, '16A', 'Economy',  250.00),
(7,  1, '16B', 'Economy',  250.00),
(8,  1, '17C', 'Economy',  250.00),
(9,  1, '18D', 'Economy',  250.00),
(10, 1, '19E', 'Economy',  250.00),

-- Flight 2: Cairo → London
(11, 2, '1C',  'First',    900.00),
(12, 2, '3A',  'First',    900.00),
(13, 2, '8A',  'Business', 500.00),
(14, 2, '8B',  'Business', 500.00),
(15, 2, '20A', 'Economy',  250.00),
(16, 2, '20B', 'Economy',  250.00),
(17, 2, '21F', 'Economy',  250.00),
(18, 2, '22C', 'Economy',  250.00),

-- Flight 3: Cairo → Paris
(19, 3, '4A',  'First',    900.00),
(20, 3, '9B',  'Business', 500.00),
(21, 3, '10A', 'Business', 500.00),
(22, 3, '23A', 'Economy',  250.00),
(23, 3, '23B', 'Economy',  250.00),
(24, 3, '24E', 'Economy',  250.00),

-- Flight 4: Cairo → New York
(25, 4, '5A',  'First',    900.00),
(26, 4, '5B',  'First',    900.00),
(27, 4, '11A', 'Business', 500.00),
(28, 4, '11B', 'Business', 500.00),
(29, 4, '12C', 'Business', 500.00),
(30, 4, '25A', 'Economy',  250.00),
(31, 4, '25B', 'Economy',  250.00),
(32, 4, '26D', 'Economy',  250.00),

-- Flight 5: Cairo → Istanbul
(33, 5, '2C',  'First',    900.00),
(34, 5, '13A', 'Business', 500.00),
(35, 5, '27A', 'Economy',  250.00),
(36, 5, '27B', 'Economy',  250.00),
(37, 5, '28F', 'Economy',  250.00),

-- Flight 6: Dubai → Cairo
(38, 6, '1D',  'First',    900.00),
(39, 6, '6D',  'Business', 500.00),
(40, 6, '7E',  'Business', 500.00),
(41, 6, '16C', 'Economy',  250.00),
(42, 6, '17D', 'Economy',  250.00),

-- Flight 7: Dubai → London
(43, 7, '3C',  'First',    900.00),
(44, 7, '4B',  'First',    900.00),
(45, 7, '14A', 'Business', 500.00),
(46, 7, '14B', 'Business', 500.00),
(47, 7, '29A', 'Economy',  250.00),
(48, 7, '29B', 'Economy',  250.00),
(49, 7, '30C', 'Economy',  250.00),

-- Flight 8: Dubai → New York
(50, 8, '1E',  'First',    900.00),
(51, 8, '15A', 'Business', 500.00),
(52, 8, '15B', 'Business', 500.00),
(53, 8, '30A', 'Economy',  250.00),
(54, 8, '30B', 'Economy',  250.00),

-- Flight 9: London → Cairo
(55, 9, '2A',  'First',    900.00),
(56, 9, '9C',  'Business', 500.00),
(57, 9, '18A', 'Economy',  250.00),
(58, 9, '18B', 'Economy',  250.00),
(59, 9, '19F', 'Economy',  250.00),

-- Flight 10: London → New York
(60, 10, '5C', 'First',    900.00),
(61, 10, '10C','Business', 500.00),
(62, 10, '10D','Business', 500.00),
(63, 10, '21A','Economy',  250.00),
(64, 10, '21B','Economy',  250.00),

-- Flight 11: New York → Cairo
(65, 11, '3D', 'First',    900.00),
(66, 11, '13C','Business', 500.00),
(67, 11, '22D','Economy',  250.00),
(68, 11, '22E','Economy',  250.00),

-- Flight 12: New York → London
(69, 12, '4D', 'First',    900.00),
(70, 12, '12D','Business', 500.00),
(1,  12, '23C','Economy',  250.00),
(2,  12, '24A','Economy',  250.00),

-- Flight 13: Paris → Cairo
(3,  13, '1F', 'First',    900.00),
(4,  13, '11C','Business', 500.00),
(5,  13, '26A','Economy',  250.00),
(6,  13, '26B','Economy',  250.00),

-- Flight 14: Istanbul → Cairo
(7,  14, '2D', 'First',    900.00),
(8,  14, '6F', 'Business', 500.00),
(9,  14, '28A','Economy',  250.00),
(10, 14, '28B','Economy',  250.00),

-- Flight 15: Frankfurt → Cairo
(11, 15, '5D', 'First',    900.00),
(12, 15, '15C','Business', 500.00),
(13, 15, '30D','Economy',  250.00),
(14, 15, '30E','Economy',  250.00);