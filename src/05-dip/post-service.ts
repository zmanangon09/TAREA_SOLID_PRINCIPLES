/**
 * cumplimiento del principio de inversión de dependencias (dip)
 * 
 * postservice ya no depende de clases concretas como localdatabaseservice.
 * ahora depende de la abstracción postprovider definida en la capa de datos.
 * esto permite inyectar cualquier proveedor de datos sin modificar el servicio.
 */

import { PostProvider, LocalDatabaseService, JsonDatabaseService } from '../data/local-database';

export class PostService {

    private posts: any[] = [];

    // inyección de la abstracción para desacoplar el código
    constructor(private databaseProvider: PostProvider) {}

    async getPosts() {
        // el servicio confía en el contrato de postprovider
        this.posts = await this.databaseProvider.getFakePosts();
        return this.posts;
    }

}

// ejemplo de uso para la presentación
export const runDIP = async () => {
    const localProvider = new LocalDatabaseService();
    const jsonProvider = new JsonDatabaseService();

    const postServiceLocal = new PostService(localProvider);
    const postServiceJson = new PostService(jsonProvider);

    const postsLocal = await postServiceLocal.getPosts();
    const postsJson = await postServiceJson.getPosts();

    console.log('Posts desde LocalDatabase:', postsLocal);
    console.log('Posts desde JsonDatabase:', postsJson);
};
