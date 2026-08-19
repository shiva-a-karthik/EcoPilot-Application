require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Maintenance = require('./models/Maintenance');
const KnowledgeDocument = require('./models/KnowledgeDocument');
const connectDB = require('./config/db');

// Sample Demo Data
const demoUsers = [
    {
        fullName: 'Admin User',
        email: 'admin@ecopilot.local',
        password: 'AdminPassword123!',
        ownsEV: true,
        primaryUsage: 'Business',
        preferredVehicleType: 'Car',
        city: 'Mumbai',
        role: 'admin'
    },
    {
        fullName: 'Arjun Menon',
        email: 'arjun.menon@demo.ecopilot.local',
        password: 'DemoPass@123',
        ownsEV: true,
        primaryUsage: 'Personal',
        preferredVehicleType: 'Car',
        city: 'Bangalore',
        role: 'user'
    },
    {
        fullName: 'Priya Nair',
        email: 'priya.nair@demo.ecopilot.local',
        password: 'DemoPass@123',
        ownsEV: true,
        primaryUsage: 'Personal',
        preferredVehicleType: 'Scooter',
        city: 'Chennai',
        role: 'user'
    },
    {
        fullName: 'Rahul Varma',
        email: 'rahul.varma@demo.ecopilot.local',
        password: 'DemoPass@123',
        ownsEV: true,
        primaryUsage: 'Family',
        preferredVehicleType: 'Car',
        city: 'Delhi',
        role: 'user'
    },
    {
        fullName: 'Sneha Iyer',
        email: 'sneha.iyer@demo.ecopilot.local',
        password: 'DemoPass@123',
        ownsEV: true,
        primaryUsage: 'Personal',
        preferredVehicleType: 'Car',
        city: 'Pune',
        role: 'user'
    }
];

const demoVehicles = [
    { manufacturer: 'Tata', modelName: 'Nexon EV', registrationNumber: 'KA-01-EV-1234', vehicleType: 'Car', batteryCapacity: 40.5, currentBatteryLevel: 85, estimatedRange: 453 },
    { manufacturer: 'Ather', modelName: '450X', registrationNumber: 'TN-09-EV-5678', vehicleType: 'Scooter', batteryCapacity: 3.7, currentBatteryLevel: 60, estimatedRange: 110 },
    { manufacturer: 'MG', modelName: 'ZS EV', registrationNumber: 'DL-14-EV-9012', vehicleType: 'Car', batteryCapacity: 50.3, currentBatteryLevel: 45, estimatedRange: 461 },
    { manufacturer: 'Hyundai', modelName: 'IONIQ 5', registrationNumber: 'MH-12-EV-3456', vehicleType: 'Car', batteryCapacity: 72.6, currentBatteryLevel: 95, estimatedRange: 631 }
];

const demoMaintenanceTypes = [
    { type: 'General Servicing', status: 'Completed', priority: 'Medium', cost: 1500 },
    { type: 'Battery Health Check', status: 'Scheduled', priority: 'High', cost: 500 },
    { type: 'Brake Pad Replacement', status: 'Due', priority: 'High', cost: 2500 },
    { type: 'Tire Rotation', status: 'Completed', priority: 'Low', cost: 800 }
];

const seedData = async () => {
    try {
        await connectDB();
        
        // Safety check to ensure we are connecting to EcoPilotAppDB
        if (!mongoose.connection.name.includes('EcoPilotAppDB')) {
             throw new Error('Seed script should ONLY be run on EcoPilotAppDB.');
        }

        console.log('Clearing existing collections in EcoPilotAppDB...');
        await User.deleteMany();
        await Vehicle.deleteMany();
        await Maintenance.deleteMany();
        await KnowledgeDocument.deleteMany();

        console.log('Seeding demo users...');
        const createdUsers = [];
        for (const u of demoUsers) {
            const salt = await bcrypt.genSalt(10);
            const passwordHash = await bcrypt.hash(u.password, salt);
            const user = await User.create({
                fullName: u.fullName,
                email: u.email,
                passwordHash,
                ownsEV: u.ownsEV,
                primaryUsage: u.primaryUsage,
                preferredVehicleType: u.preferredVehicleType,
                city: u.city,
                role: u.role
            });
            createdUsers.push(user);
        }

        console.log('Seeding vehicles and maintenance...');
        // Map users to specific vehicles
        // Arjun -> Tata Nexon EV
        // Priya -> Ather 450X
        // Rahul -> MG ZS EV
        // Sneha -> Hyundai IONIQ 5
        
        const arjun = createdUsers.find(u => u.email.includes('arjun'));
        if(arjun) {
            const v = await Vehicle.create({ ...demoVehicles[0], userId: arjun._id });
            await Maintenance.create({ userId: arjun._id, vehicleId: v._id, maintenanceType: demoMaintenanceTypes[0].type, date: new Date(Date.now() - 30*24*60*60*1000), status: demoMaintenanceTypes[0].status, priority: demoMaintenanceTypes[0].priority, estimatedCost: demoMaintenanceTypes[0].cost });
            await Maintenance.create({ userId: arjun._id, vehicleId: v._id, maintenanceType: demoMaintenanceTypes[1].type, date: new Date(Date.now() + 15*24*60*60*1000), status: demoMaintenanceTypes[1].status, priority: demoMaintenanceTypes[1].priority, estimatedCost: demoMaintenanceTypes[1].cost });
        }

        const priya = createdUsers.find(u => u.email.includes('priya'));
        if(priya) {
            const v = await Vehicle.create({ ...demoVehicles[1], userId: priya._id });
            await Maintenance.create({ userId: priya._id, vehicleId: v._id, maintenanceType: demoMaintenanceTypes[2].type, date: new Date(Date.now() + 2*24*60*60*1000), status: demoMaintenanceTypes[2].status, priority: demoMaintenanceTypes[2].priority, estimatedCost: demoMaintenanceTypes[2].cost });
        }

        const rahul = createdUsers.find(u => u.email.includes('rahul'));
        if(rahul) {
            const v = await Vehicle.create({ ...demoVehicles[2], userId: rahul._id });
            await Maintenance.create({ userId: rahul._id, vehicleId: v._id, maintenanceType: demoMaintenanceTypes[3].type, date: new Date(Date.now() - 100*24*60*60*1000), status: demoMaintenanceTypes[3].status, priority: demoMaintenanceTypes[3].priority, estimatedCost: demoMaintenanceTypes[3].cost });
        }

        const sneha = createdUsers.find(u => u.email.includes('sneha'));
        if(sneha) {
            const v = await Vehicle.create({ ...demoVehicles[3], userId: sneha._id });
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error('Error in seed script:', err);
        process.exit(1);
    }
};

seedData();
