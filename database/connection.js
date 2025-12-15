const mongoose = require('mongoose');

class DatabaseConnection {
    async connect(uri) {
        try {
            await mongoose.connect(uri);
            console.log('Connected to MongoDB');
        } catch (error) {
            console.error('Database connection failed:', error.message);
            process.exit(1);
        }
    }

    async disconnect() {
        try {
            await mongoose.connection.close();
            console.log('Database disconnected');
        } catch (error) {
            console.error('Error disconnecting from database:', error);
        }
    }
}

module.exports = new DatabaseConnection();