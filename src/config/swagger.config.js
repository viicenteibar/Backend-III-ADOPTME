import swaggerJSDoc from 'swagger-jsdoc';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import YAML from 'yaml';

// Lógica para __dirname en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Definimos la ruta base del proyecto
const projectBasePath = path.join(__dirname, '..');

// Cargar esquemas YAML desde los archivos de documentación
const loadYamlSchemas = () => {
    const schemasPath = path.join(projectBasePath, 'docs');
    const schemas = {};

    // Leer User.yaml
    const userYamlPath = path.join(schemasPath, 'User.yaml');
    if (fs.existsSync(userYamlPath)) {
        const userYaml = YAML.parse(fs.readFileSync(userYamlPath, 'utf8'));
        if (userYaml.components?.schemas?.User) {
            schemas.User = userYaml.components.schemas.User;
        }
    }

    // Leer Pet.yaml
    const petYamlPath = path.join(schemasPath, 'Pet.yaml');
    if (fs.existsSync(petYamlPath)) {
        const petYaml = YAML.parse(fs.readFileSync(petYamlPath, 'utf8'));
        if (petYaml.components?.schemas?.Pet) {
            schemas.Pet = petYaml.components.schemas.Pet;
        }
    }

    // Leer Adoption.yaml
    const adoptionYamlPath = path.join(schemasPath, 'Adoption.yaml');
    if (fs.existsSync(adoptionYamlPath)) {
        const adoptionYaml = YAML.parse(fs.readFileSync(adoptionYamlPath, 'utf8'));
        if (adoptionYaml.components?.schemas) {
            schemas.Adoption = adoptionYaml.components.schemas.Adoption;
            schemas.NewAdoption = adoptionYaml.components.schemas.NewAdoption;
        }
    }

    return schemas;
};

const loadedSchemas = loadYamlSchemas();

const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: 'Documentación API - Proyecto AdoptMe',
            version: '1.0.0',
            description: 'Backend API para plataforma de adopción de mascotas',
        },
        servers: [
            {
                url: 'http://localhost:8080',
                description: 'Servidor de desarrollo',
            },
        ],
        components: {
            schemas: loadedSchemas,
        },
    },
    apis: [`${projectBasePath}/routes/*.js`],
};

export const specs = swaggerJSDoc(swaggerOptions);