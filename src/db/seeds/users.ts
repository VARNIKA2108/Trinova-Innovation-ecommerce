import { db } from '@/db';
import { users } from '@/db/schema';

async function main() {
    const sampleUsers = [
        {
            email: 'test1@example.com',
            password: 'password123',
            name: 'Test User 1',
            phone: '+1-555-0101',
            address: '123 Main Street, Springfield, IL 62701',
            createdAt: new Date().toISOString(),
        },
        {
            email: 'test2@example.com',
            password: 'password456',
            name: 'Test User 2',
            phone: '+1-555-0102',
            address: '456 Oak Avenue, Chicago, IL 60601',
            createdAt: new Date().toISOString(),
        },
        {
            email: 'test3@example.com',
            password: 'password789',
            name: 'Test User 3',
            phone: '+1-555-0103',
            address: '789 Pine Road, Aurora, IL 60505',
            createdAt: new Date().toISOString(),
        }
    ];

    await db.insert(users).values(sampleUsers);
    
    console.log('✅ Users seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});