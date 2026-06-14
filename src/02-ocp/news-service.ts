/**
 * cumplimiento del principio de abierto/cerrado (ocp)
 * 
 * el código ahora está cerrado para modificación pero abierto para extensión.
 * usamos la clase httpclient como un adaptador que abstrae la librería externa.
 * si queremos cambiar axios por fetch u otra librería, solo modificamos httpclient
 * sin tener que alterar newsService o photosService.
 */

import { HttpClient } from './http-client';

export class NewsService {

    // se inyecta la abstracción del cliente http
    constructor(private httpClient: HttpClient) {}

    async getLatestNews() {
        console.log('Obteniendo noticias de la reserva biológica...');
        // el servicio no sabe qué librería se usa internamente, cumpliendo ocp
        const { data } = await this.httpClient.get('https://jsonplaceholder.typicode.com/posts');
        return data;
    }

}

export class PhotosService {

    constructor(private httpClient: HttpClient) {}

    async getGallery() {
        console.log('Obteniendo galería de fotos de la reserva...');
        const { data } = await this.httpClient.get('https://jsonplaceholder.typicode.com/photos');
        return data;
    }

}

// ejemplo de uso para la presentación
export const runOCP = async () => {
    const httpClient = new HttpClient();
    const newsService = new NewsService(httpClient);
    const photosService = new PhotosService(httpClient);

    const news = await newsService.getLatestNews();
    const photos = await photosService.getGallery();

    console.log('Noticias cargadas:', news.length);
    console.log('Fotos cargadas:', photos.length);
};
