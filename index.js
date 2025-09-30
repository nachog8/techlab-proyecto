/**
 * Sistema de Gestión de Productos - TechLab
 * Desarrollado por: Ignacio Guridi
 * Proyecto: Desafío Técnico - Talento Tech
 * 
 * Utiliza la API FakeStore para gestionar productos con operaciones CRUD completas
 * 
 * Comandos disponibles:
 * - npm run start GET products
 * - npm run start GET products/<id>
 * - npm run start POST products <title> <price> <category>
 * - npm run start DELETE products/<id>
 */

import { ProductManager } from './src/ProductManager.js';

// Función principal
async function main() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log(`
🌟 Sistema de Gestión de Productos - TechLab 🌟

Comandos disponibles:
• GET products                    - Consultar todos los productos
• GET products/<id>              - Consultar producto específico
• POST products <title> <price> <category> - Crear nuevo producto
• DELETE products/<id>           - Eliminar producto

Ejemplos:
• npm run start GET products
• npm run start GET products/1
• npm run start POST products "T-Shirt Rex" 300 "remeras"
• npm run start DELETE products/1
        `);
        return;
    }

    const [method, endpoint, ...params] = args;
    const productManager = new ProductManager();

    try {
        switch (method.toUpperCase()) {
            case 'GET':
                if (endpoint === 'products') {
                    await productManager.getAllProducts();
                } else if (endpoint.startsWith('products/')) {
                    const productId = endpoint.split('/')[1];
                    await productManager.getProductById(productId);
                } else {
                    console.error('❌ Endpoint no válido para GET');
                }
                break;

            case 'POST':
                if (endpoint === 'products') {
                    if (params.length < 3) {
                        console.error('❌ Faltan parámetros. Uso: POST products <title> <price> <category>');
                        return;
                    }
                    const [title, price, category] = params;
                    await productManager.createProduct(title, price, category);
                } else {
                    console.error('❌ Endpoint no válido para POST');
                }
                break;

            case 'DELETE':
                if (endpoint.startsWith('products/')) {
                    const productId = endpoint.split('/')[1];
                    await productManager.deleteProduct(productId);
                } else {
                    console.error('❌ Endpoint no válido para DELETE');
                }
                break;

            default:
                console.error('❌ Método HTTP no válido. Use: GET, POST, o DELETE');
        }
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// Ejecutar el programa
main();
