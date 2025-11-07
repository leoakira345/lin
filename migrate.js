// migrate.js - Migrate existing file data to MongoDB
require('dotenv').config();
const path = require('path');
const { connectDB, migrateFromFiles } = require('./db');

async function runMigration() {
    try {
        console.log('\n' + '='.repeat(60));
        console.log('  🔄 CHATTY MIRROR - DATA MIGRATION');
        console.log('='.repeat(60));
        console.log('\nThis will migrate your existing file-based data to MongoDB.');
        console.log('Existing MongoDB data will NOT be deleted.\n');
        
        // Connect to MongoDB
        console.log('📡 Connecting to MongoDB...');
        await connectDB();
        console.log('✅ Connected successfully!\n');
        
        // Get data directory
        const DATA_DIR = path.join(__dirname, 'data');
        console.log(`📂 Looking for data in: ${DATA_DIR}\n`);
        
        // Run migration
        console.log('🔄 Starting migration...\n');
        const result = await migrateFromFiles(DATA_DIR);
        
        // Display results
        console.log('\n' + '='.repeat(60));
        console.log('  ✅ MIGRATION COMPLETED SUCCESSFULLY!');
        console.log('='.repeat(60));
        console.log('\n📊 Migration Summary:');
        console.log(`   👤 Users migrated: ${result.users}`);
        console.log(`   👥 Friendships migrated: ${result.friendships}`);
        console.log(`   💬 Messages migrated: ${result.messages}`);
        console.log('\n' + '='.repeat(60));
        console.log('\n✨ Your data is now safely stored in MongoDB!');
        console.log('🚀 You can now deploy to Render without losing data.\n');
        
        process.exit(0);
        
    } catch (error) {
        console.error('\n' + '='.repeat(60));
        console.error('  ❌ MIGRATION FAILED');
        console.error('='.repeat(60));
        console.error('\n💥 Error:', error.message);
        console.error('\n🔍 Troubleshooting:');
        console.error('   1. Check MONGODB_URI in .env file');
        console.error('   2. Verify MongoDB is running');
        console.error('   3. Ensure internet connection (for Atlas)');
        console.error('   4. Check if data folder exists\n');
        console.error('Full error:', error);
        console.error('\n' + '='.repeat(60) + '\n');
        
        process.exit(1);
    }
}

// Run migration
console.log('\n🚀 Starting migration process...\n');
runMigration();