const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crime-incident', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    // We update any user named "Admin" to have the "admin" role
    const result = await User.updateMany({ name: 'Admin' }, { role: 'admin' });
    console.log('Updated Admin users roles to admin:', result);
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
