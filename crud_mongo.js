const { MongoClient, ObjectId } = require('mongodb');

//  CONEXIÓN A LA RÉPLICA 
const url = 'mongodb://localhost:27017,localhost:27018,localhost:27019/?replicaSet=RP&directConnection=false';
const client = new MongoClient(url);
const dbName = 'prueba';

async function main() {
    try {
        await client.connect();
        console.log(' Conectado exitosamente');

        const db = client.db(dbName);
        const usuarios = db.collection('usuarios');

        // 🔹 INSERTAR
        const nuevoUsuario = {
            nombre: "Arnold",
            email: "arnold@email.com",
            edad: 25
        };

        const insertResult = await usuarios.insertOne(nuevoUsuario);
        console.log(' Usuario creado:', insertResult.insertedId);

        // 🔹 LEER
        const listaUsuarios = await usuarios.find().toArray();
        console.log(' Lista de usuarios:', listaUsuarios);

        // 🔹 ACTUALIZAR
        await usuarios.updateOne(
            { _id: insertResult.insertedId },
            { $set: { nombre: "Arnold Actualizado" } }
        );
        console.log(' Usuario actualizado');

        // 🔹 BORRAR
        await usuarios.deleteOne({ _id: insertResult.insertedId });
        console.log('🗑 Usuario eliminado');

    } catch (err) {
        console.error(' Error:', err);
    } finally {
        await client.close();
    }
}

main();