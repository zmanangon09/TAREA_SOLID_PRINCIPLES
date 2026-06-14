# Bitácora de Reflexión - SOLID Principles

## 1. Responsabilidad Única (SRP)

**Reflexión:** ¿Qué pasaría si mañana decidimos notificar por WhatsApp en lugar de Email? ¿Cuántas clases tendrías que modificar ahora vs. antes?

*   **Antes:** Tendríamos que modificar directamente la clase `ProductBloc`, la cual ya tenía demasiadas responsabilidades (gestión de inventario y lógica de notificación). Esto aumentaba el riesgo de introducir errores en la lógica de productos al cambiar algo del sistema de notificaciones.
*   **Ahora:** Solo tendríamos que crear una nueva clase (ej. `WhatsAppService`) o modificar la clase `Mailer` (o mejor aún, una abstracción de notificaciones). La clase `ProductBloc` permanece intacta ya que solo delega la función a un servicio especializado.

---
