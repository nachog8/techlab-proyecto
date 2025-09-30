/**
 * ProductManager - Clase para gestionar productos usando la API FakeStore
 * Implementa todas las operaciones CRUD para productos
 */

export class ProductManager {
    constructor() {
        this.baseUrl = 'https://fakestoreapi.com';
    }

    /**
     * Obtiene todos los productos de la API
     */
    async getAllProducts() {
        try {
            console.log('🔄 Consultando todos los productos...');
            
            const response = await fetch(`${this.baseUrl}/products`);
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            
            const products = await response.json();
            
            console.log(`\n✅ Se encontraron ${products.length} productos:\n`);
            
            products.forEach((product, index) => {
                console.log(`${index + 1}. ${product.title}`);
                console.log(`   💰 Precio: $${product.price}`);
                console.log(`   📂 Categoría: ${product.category}`);
                console.log(`   ⭐ Rating: ${product.rating?.rate || 'N/A'} (${product.rating?.count || 0} reseñas)`);
                console.log(`   🆔 ID: ${product.id}`);
                console.log('');
            });
            
        } catch (error) {
            console.error('❌ Error al obtener productos:', error.message);
        }
    }

    /**
     * Obtiene un producto específico por su ID
     * @param {string} productId - ID del producto a consultar
     */
    async getProductById(productId) {
        try {
            console.log(`🔄 Consultando producto con ID: ${productId}...`);
            
            const response = await fetch(`${this.baseUrl}/products/${productId}`);
            
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error(`Producto con ID ${productId} no encontrado`);
                }
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            
            const product = await response.json();
            
            console.log('\n✅ Producto encontrado:\n');
            console.log(`📦 ${product.title}`);
            console.log(`💰 Precio: $${product.price}`);
            console.log(`📂 Categoría: ${product.category}`);
            console.log(`📝 Descripción: ${product.description}`);
            console.log(`🖼️ Imagen: ${product.image}`);
            console.log(`⭐ Rating: ${product.rating?.rate || 'N/A'} (${product.rating?.count || 0} reseñas)`);
            console.log(`🆔 ID: ${product.id}`);
            
        } catch (error) {
            console.error('❌ Error al obtener producto:', error.message);
        }
    }

    /**
     * Crea un nuevo producto
     * @param {string} title - Título del producto
     * @param {string} price - Precio del producto
     * @param {string} category - Categoría del producto
     */
    async createProduct(title, price, category) {
        try {
            console.log('🔄 Creando nuevo producto...');
            
            // Validar que el precio sea un número
            const numericPrice = parseFloat(price);
            if (isNaN(numericPrice)) {
                throw new Error('El precio debe ser un número válido');
            }
            
            const newProduct = {
                title: title,
                price: numericPrice,
                description: `Producto creado: ${title}`,
                image: 'https://via.placeholder.com/300x300?text=New+Product',
                category: category
            };
            
            const response = await fetch(`${this.baseUrl}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newProduct)
            });
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            
            const createdProduct = await response.json();
            
            console.log('\n✅ Producto creado exitosamente:\n');
            console.log(`📦 ${createdProduct.title}`);
            console.log(`💰 Precio: $${createdProduct.price}`);
            console.log(`📂 Categoría: ${createdProduct.category}`);
            console.log(`🆔 ID: ${createdProduct.id}`);
            
        } catch (error) {
            console.error('❌ Error al crear producto:', error.message);
        }
    }

    /**
     * Elimina un producto por su ID
     * @param {string} productId - ID del producto a eliminar
     */
    async deleteProduct(productId) {
        try {
            console.log(`🔄 Eliminando producto con ID: ${productId}...`);
            
            const response = await fetch(`${this.baseUrl}/products/${productId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error(`Producto con ID ${productId} no encontrado`);
                }
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            
            const deletedProduct = await response.json();
            
            console.log('\n✅ Producto eliminado exitosamente:\n');
            console.log(`📦 ${deletedProduct.title}`);
            console.log(`🆔 ID: ${deletedProduct.id}`);
            
        } catch (error) {
            console.error('❌ Error al eliminar producto:', error.message);
        }
    }
}
