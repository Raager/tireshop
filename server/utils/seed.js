require('dotenv').config();
const { sequelize, Tire, User } = require('../models');

const tiresSeedData = [
  {
    brand: 'Michelin',
    model: 'Pilot Sport 4S',
    width: 245,
    height: 40,
    diameter: 18,
    season: 'summer',
    price: 189.99,
    stock: 24,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    description: 'High performance summer tire designed for sports cars. Exceptional grip in dry and wet conditions with outstanding longevity.',
  },
  {
    brand: 'Michelin',
    model: 'Crossclimate 2',
    width: 225,
    height: 55,
    diameter: 17,
    season: 'all-season',
    price: 155.00,
    stock: 32,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    description: 'All-season tire with outstanding wet and winter performance. Certified for severe snow service.',
  },
  {
    brand: 'Continental',
    model: 'WinterContact TS 870',
    width: 205,
    height: 55,
    diameter: 16,
    season: 'winter',
    price: 112.50,
    stock: 48,
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80',
    description: 'Superior winter tire offering maximum safety on snow and ice. Advanced silica compound maintains flexibility in cold temperatures.',
  },
  {
    brand: 'Continental',
    model: 'PremiumContact 7',
    width: 225,
    height: 45,
    diameter: 17,
    season: 'summer',
    price: 138.75,
    stock: 20,
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80',
    description: 'Premium summer tire with innovative tread design for superior braking and handling. Fuel efficient and long-lasting.',
  },
  {
    brand: 'Bridgestone',
    model: 'Potenza Sport',
    width: 255,
    height: 35,
    diameter: 19,
    season: 'summer',
    price: 215.00,
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?w=400&q=80',
    description: 'Ultra-high performance summer tire for sports and prestige vehicles. Asymmetric tread pattern for optimal wet and dry grip.',
  },
  {
    brand: 'Bridgestone',
    model: 'Blizzak LM005',
    width: 215,
    height: 60,
    diameter: 16,
    season: 'winter',
    price: 98.90,
    stock: 56,
    imageUrl: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?w=400&q=80',
    description: 'Advanced winter tire with NanoPro-Tech compound for superior snow and ice traction. Excellent steering precision in winter conditions.',
  },
  {
    brand: 'Pirelli',
    model: 'P Zero',
    width: 275,
    height: 30,
    diameter: 20,
    season: 'summer',
    price: 289.99,
    stock: 8,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80',
    description: 'Iconic high performance tire, the choice of Ferrari and Lamborghini. Maximum performance in dry conditions with impressive wet grip.',
  },
  {
    brand: 'Pirelli',
    model: 'Scorpion Verde All Season',
    width: 235,
    height: 65,
    diameter: 17,
    season: 'all-season',
    price: 127.00,
    stock: 40,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80',
    description: 'Versatile all-season SUV tire with eco-friendly compound. Low rolling resistance for improved fuel efficiency across all conditions.',
  },
  {
    brand: 'Goodyear',
    model: 'Eagle F1 Asymmetric 6',
    width: 235,
    height: 45,
    diameter: 18,
    season: 'summer',
    price: 162.50,
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    description: 'Flagship summer tire with ActiveBraking Technology for shorter stopping distances. Excellent water evacuation for hydroplaning resistance.',
  },
  {
    brand: 'Goodyear',
    model: 'UltraGrip Performance 3',
    width: 195,
    height: 65,
    diameter: 15,
    season: 'winter',
    price: 87.25,
    stock: 60,
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80',
    description: 'Reliable winter tire with 3D BIS technology for enhanced grip on ice. Strong performance in slush, snow, and wet winter roads.',
  },
  {
    brand: 'Nokian',
    model: 'Hakkapeliitta 10',
    width: 205,
    height: 55,
    diameter: 16,
    season: 'winter',
    price: 142.00,
    stock: 30,
    imageUrl: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?w=400&q=80',
    description: 'Finnish engineered ice tire with two types of studs for unparalleled ice performance. Exceptional braking on icy surfaces.',
  },
  {
    brand: 'Nokian',
    model: 'Seasonproof',
    width: 215,
    height: 55,
    diameter: 17,
    season: 'all-season',
    price: 118.99,
    stock: 35,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80',
    description: 'Nordic all-season tire built for extreme weather conditions. M+S and 3PMSF rated for safe driving in heavy snow.',
  },
  {
    brand: 'Dunlop',
    model: 'Sport Maxx RT2',
    width: 225,
    height: 40,
    diameter: 18,
    season: 'summer',
    price: 134.00,
    stock: 22,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    description: 'High performance summer tire with Multi-Radius Technology for outstanding cornering stability and water dispersal.',
  },
  {
    brand: 'Dunlop',
    model: 'Winter Sport 5',
    width: 215,
    height: 50,
    diameter: 17,
    season: 'winter',
    price: 103.50,
    stock: 44,
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=80',
    description: 'Versatile winter tire combining dry, wet, and snow performance. Intelligent tread compound responds to temperature changes.',
  },
  {
    brand: 'Hankook',
    model: 'Ventus S1 Evo3',
    width: 245,
    height: 35,
    diameter: 19,
    season: 'summer',
    price: 149.99,
    stock: 16,
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80',
    description: 'Korean performance summer tire with improved compound and sipe technology for excellent wet braking and handling precision.',
  },
  {
    brand: 'Hankook',
    model: 'Winter i*cept RS3',
    width: 195,
    height: 60,
    diameter: 15,
    season: 'winter',
    price: 79.00,
    stock: 50,
    imageUrl: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?w=400&q=80',
    description: 'Reliable budget winter tire with multi-angle sipes for snow and ice traction. Good value for money with solid all-round winter performance.',
  },
];

const usersSeedData = [
  {
    name: 'Admin User',
    email: 'admin@tireshop.com',
    password: 'admin123',
    phone: '+1-555-0100',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    phone: '+1-555-0101',
    role: 'user',
  },
];

async function seed() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection established.');

    console.log('Syncing models...');
    await sequelize.sync({ force: true });
    console.log('Tables created.');

    console.log('Seeding users...');
    // Use individual User.create() so beforeCreate hook fires and hashes passwords
    for (const userData of usersSeedData) {
      await User.create(userData);
    }
    console.log(`${usersSeedData.length} users created.`);

    console.log('Seeding tires...');
    await Tire.bulkCreate(tiresSeedData);
    console.log(`${tiresSeedData.length} tires created.`);

    console.log('\n✅ Seed completed successfully!');
    console.log(`   Users: ${usersSeedData.length}`);
    console.log(`   Tires: ${tiresSeedData.length}`);
    console.log('\n🔐 Admin credentials:');
    console.log('   Email:    admin@tireshop.com');
    console.log('   Password: admin123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();
