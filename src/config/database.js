const mongoose = require('mongoose');

const connectDb = async() => {
    await mongoose.connect('mongodb+srv://devarchanabanga_db_user:QDwlJ04omiz4fntL@nodejscluster.xtylnac.mongodb.net/devConnect');
}

module.exports = connectDb;



