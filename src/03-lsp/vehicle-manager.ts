/**
 * cumplimiento del principio de sustitución de liskov (lsp)
 * 
 * todas las clases de vehículos extienden de la clase abstracta vehicle.
 * vehiclemanager ahora puede tratar a cualquier vehículo de forma uniforme.
 * cualquier subclase de vehicle puede sustituir a la clase base sin romper el programa
 * y sin necesidad de usar condicionales instanceof.
 */

export abstract class Vehicle {
    constructor(public model: string) {}
    // contrato obligatorio para todas las subclases
    abstract getDetails(): string;
}

export class Tesla extends Vehicle {
    getDetails() { return `${this.model}: Carga eléctrica al 100%`; }
}
export class Audi extends Vehicle {
    getDetails() { return `${this.model}: Tracción Quattro activada`; }
}
export class Toyota extends Vehicle {
    getDetails() { return `${this.model}: Motor híbrido listo`; }
}
export class Honda extends Vehicle {
    getDetails() { return `${this.model}: VTEC activado`; }
}
export class Ford extends Vehicle {
    getDetails() { return `${this.model}: Built Tough`; }
}

export class VehicleManager {

    /**
     * cumple lsp: el método acepta una lista de la clase base vehicle
     * y confía en que todas las subclases implementan correctamente getdetails.
     */
    static printVehicleDetails( vehicles: Vehicle[] ) {
        
        vehicles.forEach( vehicle => {
            console.log(vehicle.constructor.name, vehicle.getDetails());
        });
    }

}

// ejemplo de uso para la presentación
export const runLSP = () => {
    const vehicles = [
        new Tesla('Model 3'),
        new Audi('A4'),
        new Toyota('Corolla'),
        new Honda('Civic'),
        new Ford('F-150'),
    ];

    VehicleManager.printVehicleDetails(vehicles);
};
