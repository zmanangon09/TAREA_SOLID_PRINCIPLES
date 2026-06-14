# Bitácora de Reflexión - SOLID Principles

## 1. Responsabilidad Única (SRP)

**Reflexión:** ¿Qué pasaría si mañana decidimos notificar por WhatsApp en lugar de Email? ¿Cuántas clases tendrías que modificar ahora vs. antes?

*   **Antes:** Tendríamos que modificar directamente la clase `ProductBloc`, la cual ya tenía demasiadas responsabilidades (gestión de inventario y lógica de notificación). Esto aumentaba el riesgo de introducir errores en la lógica de productos al cambiar algo del sistema de notificaciones.
*   **Ahora:** Solo tendríamos que crear una nueva clase (ej. `WhatsAppService`) o modificar la clase `Mailer` (o mejor aún, una abstracción de notificaciones). La clase `ProductBloc` permanece intacta ya que solo delega la función a un servicio especializado.


## 2. Abierto/Cerrado (OCP)

**Reflexión:** Si se detecta una vulnerabilidad en axios y debes migrar a fetch en minutos, ¿qué tan rápido lo harías con este diseño?

*   **Respuesta:** Sería extremadamente rápido. Solo necesitaríamos modificar la clase `HttpClient` para reemplazar la implementación de `axios` por `fetch`. Como todos los servicios (`NewsService`, `PhotosService`) dependen de `HttpClient` y no de `axios` directamente, no tendríamos que tocar ni una sola línea de código en los servicios de negocio.


## 3. Sustitución de Liskov (LSP)

**Reflexión:** Si la reserva adquiere un "Dron", ¿podría tu manager procesarlo sin añadir nuevos if/else?

*   **Respuesta:** Sí, totalmente. Solo tendríamos que crear una nueva clase `Drone` que herede de la clase abstracta `Vehicle` e implemente su método `getDetails()`. El `VehicleManager` está diseñado para trabajar con la abstracción `Vehicle`, por lo que procesará el nuevo objeto `Drone` automáticamente sin necesidad de modificar su lógica interna ni añadir condicionales.


## 4. Segregación de Interfaz (ISP)

**Reflexión:** ¿Cómo evita tu diseño que un "Pingüino" tenga un método fly() que lance errores?

*   **Respuesta:** Mediante la segregación de interfaces. En lugar de tener una interfaz única `Bird` con todos los métodos (`fly`, `swim`, `eat`), creamos interfaces granulares. La clase `Penguin` solo implementa las interfaces `Bird` (para comer) y `SwimmingBird`. Al no implementar la interfaz `FlyingBird`, el método `fly()` no existe para el pingüino, eliminando el riesgo de llamadas accidentales o la necesidad de lanzar excepciones por falta de capacidad.


## 5. Inversión de Dependencias (DIP)

**Reflexión:** ¿Qué tan fácil es inyectar un "MockDatabase" para pruebas unitarias ahora?

*   **Respuesta:** Es sumamente sencillo. Gracias a que `PostService` depende de la abstracción `PostProvider` y recibe la dependencia por el constructor, podemos crear una clase `MockDatabase` en nuestros tests que herede de `PostProvider` y pasarla como argumento al instanciar el servicio. No necesitamos modificar el código de producción para probarlo con datos controlados.

---
