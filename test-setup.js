const mongoose = require('mongoose');
const axios = require('axios');

// Test MongoDB connection
async function testMongoDB() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/destitute-app';
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connection successful');
    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
  }
}

// Test server endpoints
async function testServer() {
  try {
    const baseURL = 'http://localhost:5000';
    
    // Test if server is running
    const response = await axios.get(`${baseURL}/api/destitutes`);
    console.log('✅ Server is running and responding');
    console.log('✅ API endpoint working');
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Server is not running. Please start the server first.');
    } else {
      console.log('⚠️ Server response:', error.message);
    }
  }
}

// Main test function
async function runTests() {
  console.log('🧪 Running setup tests...\n');
  
  console.log('1. Testing MongoDB connection...');
  await testMongoDB();
  
  console.log('\n2. Testing server endpoints...');
  await testServer();
  
  console.log('\n📋 Setup Instructions:');
  console.log('1. Make sure MongoDB is running');
  console.log('2. Create a .env file with your configuration');
  console.log('3. Run: npm install');
  console.log('4. Run: npm run dev');
  console.log('5. Open http://localhost:3000 in your browser');
}

runTests(); 