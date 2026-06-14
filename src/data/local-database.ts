/**
 * base para el cumplimiento de dip
 * 
 * definimos una clase abstracta que sirve como contrato para los proveedores.
 * esto permite que las capas superiores dependan de esta interfaz y no de las clases.
 */

export abstract class PostProvider {
    abstract getFakePosts(): Promise<any[]>;
}

// implementación concreta que extiende la abstracción
export class LocalDatabaseService extends PostProvider {
    async getFakePosts() {
        return [
            { id: 1, title: 'Avistamiento de Jaguar', body: 'Se reportó un jaguar cerca del río.' },
            { id: 2, title: 'Nuevas Orquídeas', body: 'Han florecido las especies raras en el jardín botánico.' }
        ];
    }
}

// otra implementación que cumple con el mismo contrato
export class JsonDatabaseService extends PostProvider {
    async getFakePosts() {
        return [
            { id: 1, title: 'JSON Post 1', body: 'Contenido desde JSON' },
            { id: 2, title: 'JSON Post 2', body: 'Otro contenido desde JSON' }
        ];
    }
}
