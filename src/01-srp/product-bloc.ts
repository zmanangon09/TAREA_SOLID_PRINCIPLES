
interface Product {
    id: number;
    name: string;
}

/**
 * cumplimiento del principio de responsabilidad única (srp)
 * 
 * ahora las responsabilidades están claramente separadas en clases distintas.
 * productservice se encarga únicamente de la persistencia de datos.
 * mailer se encarga exclusivamente del envío de notificaciones.
 * productbloc actúa como un orquestador que no conoce los detalles internos de cada servicio.
 */

// clase encargada únicamente de la lógica de persistencia
class ProductService {
    private products: Product[] = [];

    loadProduct(id: number) {
        console.log(`Cargando producto con ID: ${id} desde el inventario del parque...`);
        return this.products.find(p => p.id === id);
    }

    saveProduct(product: Product) {
        console.log(`Guardando el producto ${product.name} en la base de datos de la reserva...`);
        this.products.push(product);
    }
}

// clase encargada exclusivamente de la infraestructura de correos
class Mailer {
    notifyCustomer(email: string, message: string) {
        console.log(`[Mailer] Enviando correo a ${email}: ${message}`);
    }
}

export class ProductBloc {
    private productService: ProductService;
    private mailer: Mailer;

    // inyección de servicios para mantener la clase enfocada en su rol de controlador
    constructor(productService: ProductService, mailer: Mailer) {
        this.productService = productService;
        this.mailer = mailer;
    }

    loadProduct(id: number) {
        return this.productService.loadProduct(id);
    }

    saveProduct(product: Product) {
        this.productService.saveProduct(product);
    }

    notifyCustomer(email: string, message: string) {
        this.mailer.notifyCustomer(email, message);
    }
}

// ejemplo de uso para la presentación
export const runSRP = () => {
    const productService = new ProductService();
    const mailer = new Mailer();
    const productBloc = new ProductBloc(productService, mailer);

    productBloc.saveProduct({ id: 1, name: 'Gorra de la Reserva' });
    productBloc.loadProduct(1);
    productBloc.notifyCustomer('visitante@ejemplo.com', 'Gracias por su compra en la tienda de la reserva.');
};
