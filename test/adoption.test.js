import { expect } from 'chai';
import supertest from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// --- Imports Clave de "AdoptMe" ---
// Usamos los SERVICIOS (como pide la arquitectura) para crear datos
import { usersService, petsService, adoptionsService } from '../src/services/index.js';

// Usamos los MODELOS (solo para limpiar la DB)
// (Asegúrate de que estas rutas a los modelos sean correctas)
// Vienen de /src/dao/models/
import userModel from '../src/dao/models/User.js';
import petModel from '../src/dao/models/Pet.js';
import adoptionModel from '../src/dao/models/Adoption.js';
// ------------------------------------

// Configuración
dotenv.config(); // Carga el .env para la URL de Mongo
const BASE_URL = 'http://localhost:8080'; // Asumo que tu app corre en 8080
const requester = supertest(BASE_URL); 

describe('Tests Funcionales - Router de Adopción (AdoptMe)', () => {

    let createdAdoptionId;
    let mockUserId, mockPetId, mockPetId2, mockUserId2; // IDs de prueba

    // --- HOOK: ANTES DE TODOS LOS TESTS ---
    before(async function() {
        // Damos más tiempo al 'before' por si la conexión tarda
        this.timeout(10000); 

        // 1. Conectar a la DB de prueba
        // Asegúrate de tener MONGO_URL en tu .env
        await mongoose.connect(process.env.MONGO_URL); 

        // 2. Limpiar la base de datos
        await userModel.deleteMany({});
        await petModel.deleteMany({});
        await adoptionModel.deleteMany({});

        // 3. Crear datos de prueba (Mocks) USANDO LOS SERVICIOS
        const testUser = await usersService.save({
            first_name: 'Test',
            last_name: 'User',
            email: 'test.user@example.com',
            password: 'hashedpassword123' 
        });
        mockUserId = testUser._id.toString();

        const testUser2 = await usersService.save({
            first_name: 'Another',
            last_name: 'User',
            email: 'another.user@example.com',
            password: 'hashedpassword456'
        });
        mockUserId2 = testUser2._id.toString();

        const testPet1 = await petsService.save({
            name: 'Test Pet 1',
            species: 'Dog',
            age: 2
        });
        mockPetId = testPet1._id.toString();

        const testPet2 = await petsService.save({
            name: 'Test Pet 2',
            species: 'Cat',
            age: 1
        });
        mockPetId2 = testPet2._id.toString();
    });

    // --- HOOK: DESPUÉS DE TODOS LOS TESTS ---
    after(async () => {
        // Limpiamos la DB al final
        await userModel.deleteMany({});
        await petModel.deleteMany({});
        await adoptionModel.deleteMany({});
        // Desconectar de la base de datos
        await mongoose.disconnect();
    });

    // ============================================
    // ===== TESTS GET /api/adoptions =====
    // ============================================

    describe('GET /api/adoptions - Obtener todas las adopciones', () => {
        
        it('Debería retornar status 200 y un array de adopciones (inicialmente vacío)', async () => {
            const { statusCode, body } = await requester.get('/api/adoptions');
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.be.an('array');
        });
    });

    // ============================================
    // ===== TESTS POST /api/adoptions/:uid/:pid =====
    // ============================================

    describe('POST /api/adoptions/:uid/:pid - Crear una nueva adopción', () => {
        
        it('Debería crear una adopción exitosamente con usuario y mascota válidos', async () => {
            const { statusCode, body } = await requester
                .post(`/api/adoptions/${mockUserId}/${mockPetId}`);
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.message).to.equal('Pet adopted');
            
            // Guardamos el ID para tests posteriores
            // Consultamos la adopción creada
            const adoptions = await requester.get('/api/adoptions');
            expect(adoptions.body.payload.length).to.be.greaterThan(0);
            createdAdoptionId = adoptions.body.payload[0]._id;
        });

        it('Debería retornar error 404 si el usuario no existe', async () => {
            const fakeUserId = '000000000000000000000000';
            const { statusCode, body } = await requester
                .post(`/api/adoptions/${fakeUserId}/${mockPetId2}`);
            
            expect(statusCode).to.equal(404);
            expect(body.status).to.equal('error');
            expect(body.error).to.equal('user Not found');
        });

        it('Debería retornar error 404 si la mascota no existe', async () => {
            const fakePetId = '000000000000000000000000';
            const { statusCode, body } = await requester
                .post(`/api/adoptions/${mockUserId2}/${fakePetId}`);
            
            expect(statusCode).to.equal(404);
            expect(body.status).to.equal('error');
            expect(body.error).to.equal('Pet not found');
        });

        it('Debería retornar error 400 si la mascota ya fue adoptada', async () => {
            // La mascota mockPetId ya fue adoptada en el primer test
            const { statusCode, body } = await requester
                .post(`/api/adoptions/${mockUserId2}/${mockPetId}`);
            
            expect(statusCode).to.equal(400);
            expect(body.status).to.equal('error');
            expect(body.error).to.equal('Pet is already adopted');
        });

        it('Debería crear una segunda adopción para la mascota mockPetId2 (no adoptada aún)', async () => {
            const { statusCode, body } = await requester
                .post(`/api/adoptions/${mockUserId2}/${mockPetId2}`);
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.message).to.equal('Pet adopted');
        });
    });

    // ============================================
    // ===== TESTS GET /api/adoptions/:aid =====
    // ============================================

    describe('GET /api/adoptions/:aid - Obtener una adopción por ID', () => {
        
        it('Debería obtener una adopción existente por su ID', async () => {
            expect(createdAdoptionId).to.exist;
            
            const { statusCode, body } = await requester
                .get(`/api/adoptions/${createdAdoptionId}`);
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.have.property('_id');
            expect(body.payload._id).to.equal(createdAdoptionId);
        });

        it('Debería retornar error 404 si la adopción no existe', async () => {
            const fakeAdoptionId = '000000000000000000000000';
            
            const { statusCode, body } = await requester
                .get(`/api/adoptions/${fakeAdoptionId}`);
            
            expect(statusCode).to.equal(404);
            expect(body.status).to.equal('error');
            expect(body.error).to.equal('Adoption not found');
        });

        it('Debería retornar error 404 si el ID no tiene formato válido de MongoDB', async () => {
            const invalidId = 'invalid-id-format';
            
            const { statusCode, body } = await requester
                .get(`/api/adoptions/${invalidId}`);
            
            expect(statusCode).to.equal(404);
            expect(body.status).to.equal('error');
        });
    });

    // ============================================
    // ===== TESTS DE VALIDACIÓN GENERAL =====
    // ============================================

    describe('Validaciones generales de la API de adopciones', () => {
        
        it('GET /api/adoptions debería retornar las adopciones creadas', async () => {
            const { statusCode, body } = await requester.get('/api/adoptions');
            
            expect(statusCode).to.equal(200);
            expect(body.status).to.equal('success');
            expect(body.payload).to.be.an('array');
            expect(body.payload.length).to.equal(2); // Creamos 2 adopciones en los tests
        });

        it('Las adopciones retornadas deben tener la estructura correcta', async () => {
            const { statusCode, body } = await requester.get('/api/adoptions');
            
            expect(statusCode).to.equal(200);
            if (body.payload.length > 0) {
                const adoption = body.payload[0];
                expect(adoption).to.have.property('_id');
                expect(adoption).to.have.property('owner');
                expect(adoption).to.have.property('pet');
            }
        });
    });
});