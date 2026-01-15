
import pool from '../db/index.js';

async function seed() {
    try {
        console.log('Seeding data...');

        // Clear existing data (optional, but good for idempotent seeds)
        await pool.query('TRUNCATE TABLE bookings, users RESTART IDENTITY CASCADE');

        // Insert User
        // Note: In a real app, passwords should be hashed (e.g., using bcrypt). 
        // For this test seed, we are storing plain text or you should integrate hashing if auth is implemented.
        const userResult = await pool.query(`
      INSERT INTO users (username, password) 
      VALUES ($1, $2) 
      RETURNING id
    `, ['johndoe', 'password123']);

        const userId = userResult.rows[0].id;
        console.log(`Created user with ID: ${userId}`);

        // Insert Booking
        await pool.query(`
      INSERT INTO bookings (user_id, car_name, days, rent_per_day, status) 
      VALUES ($1, $2, $3, $4, $5)
    `, [userId, 'Tesla Model 3', 3, 100.00, 'booked']);

        await pool.query(`
      INSERT INTO bookings (user_id, car_name, days, rent_per_day, status) 
      VALUES ($1, $2, $3, $4, $5)
    `, [userId, 'Toyota Camry', 5, 50.00, 'completed']);

        console.log('Seeding completed successfully');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
