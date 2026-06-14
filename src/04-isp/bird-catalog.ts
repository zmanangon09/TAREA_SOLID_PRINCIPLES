/**
 * cumplimiento del principio de segregación de interfaz (isp)
 * 
 * hemos dividido la interfaz bird que era demasiado grande en interfaces pequeñas.
 * las aves ahora solo implementan los comportamientos que realmente poseen.
 * esto evita que el avestruz o el pingüino tengan que implementar lógica de vuelo.
 */

interface Bird {
    eat(): void;
}

// interfaz específica para aves que vuelan
interface FlyingBird {
    fly(): void;
}

// interfaz específica para aves que nadan
interface SwimmingBird {
    swim(): void;
}

export class Toucan implements Bird, FlyingBird {
    public eat() { console.log('El Tucán está comiendo frutas.'); }
    public fly() { console.log('El Tucán vuela sobre la selva.'); }
}

export class Hummingbird implements Bird, FlyingBird {
    public eat() { console.log('El Colibrí busca néctar.'); }
    public fly() { console.log('El Colibrí aletea rápidamente.'); }
}

// cumple isp: el avestruz no implementa flyingbird
export class Ostrich implements Bird, SwimmingBird {
    public eat() { console.log('El Avestruz come hierbas.'); }
    public swim() { console.log('El Avestruz puede nadar si es necesario.'); }
}

// cumple isp: el pingüino implementa solo lo que le corresponde
export class Penguin implements Bird, SwimmingBird {
    public eat() { console.log('El Pingüino come peces.'); }
    public swim() { console.log('El Pingüino nada en aguas frías.'); }
}

// ejemplo de uso para la presentación
export const runISP = () => {
    const toucan = new Toucan();
    const hummingbird = new Hummingbird();
    const ostrich = new Ostrich();
    const penguin = new Penguin();

    toucan.fly();
    hummingbird.eat();
    ostrich.eat();
    penguin.swim();
};
