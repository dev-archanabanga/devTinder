//ran independently node src/database/test_userDb.js

const {MongoClient} = require('mongodb');

const url = "mongodb+srv://devarchanabanga_db_user:QDwlJ04omiz4fntL@nodejscluster.xtylnac.mongodb.net/";

const client = new MongoClient(url);

const dbName = "devConnect";

async function main() {
    await client.connect();
    console.log("Sucessfully conected to the database");
    const db = client.db(dbName);
    const collection = db.collection('user');

    //Read collection data
    const findResult = await collection.find({}).toArray();
    console.log("Found documemts => ", findResult);

    //Insert data
    const data = {
            "firstName": 'Anya',
            "lastName": 'Banga'
    };

    const insertResult = await collection.insertOne(data);
    console.log("Insert Result => ", insertResult);

    //Read collection data
    const newResult = await collection.find({}).toArray();
    console.log("Found documemts => ", newResult);

    return 'done';
}

main().
    then(console.log).
    catch(console.err).
    finally(() => client.close());

