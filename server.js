require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

//  CONEXIÓN AL REPLICA SET
const url = process.env.MONGO_URI;
const client = new MongoClient(url);

const dbName = 'prueba';

// Conectar a Mongo
async function conectar() {
    try {
        await client.connect();
        console.log('Conectado a MongoDB (Replica Set)');
    } catch (error) {
        console.error('Error de conexión:', error);
    }
}
conectar();

// Obtener usuarios
app.get('/usuarios', async (req, res) => {
    const db = client.db(dbName);
    const usuarios = await db.collection('usuarios').find().toArray();
    res.json(usuarios);
});

// Crear usuario
app.post('/usuarios', async (req, res) => {
    try {
        const db = client.db(dbName);
        const nuevo = req.body;

        console.log(" Insertando:", nuevo);

        const result = await db.collection('usuarios').insertOne(nuevo);

        console.log(" Insertado en Atlas:", result);

        res.json(result);

    } catch (error) {
        console.error(" Error al insertar:", error);
        res.status(500).json({ error: "Error al insertar" });
    }
});

// Actualizar usuario
app.put('/usuarios/:id', async (req, res) => {
    const db = client.db(dbName);
    const id = req.params.id;
    const datos = req.body;

    const result = await db.collection('usuarios').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );

    res.json(result);
});

// Eliminar usuario
app.delete('/usuarios/:id', async (req, res) => {
    const db = client.db(dbName);
    const id = req.params.id;

    const result = await db.collection('usuarios').deleteOne(
        { _id: new ObjectId(id) }
    );

    res.json(result);
});

app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});