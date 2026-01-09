const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../models/Category');

dotenv.config();

const categories = [
  { name: 'Electronics', icon: 'Laptop' },
  { name: 'Accessories', icon: 'Watch' },
  { name: 'Documents', icon: 'FileText' },
  { name: 'Clothing', icon: 'Shirt' },
  { name: 'Books', icon: 'BookOpen' },
  { name: 'Keys', icon: 'Key' },
  { name: 'Wallets', icon: 'Wallet' },
  { name: 'Other', icon: 'Package' },
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB Connected');

    // Clear existing categories
    await Category.deleteMany();
    console.log('Existing categories removed');

    // Insert new categories
    await Category.insertMany(categories);
    console.log('Categories seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();