/**
 * Lo que trae el módulo base de backend-common-toolkit, función a función.
 * Los ejemplos siguen su README y su código. Si `salida` es una frase y no código, lleva `prosa`.
 */
export const funciones: { nombre: string; texto: string; entrada: string; salida: string; prosa?: boolean }[] = [
  {
    nombre: 'Errores', texto: 'Lanzas una excepción y el cliente recibe siempre el mismo formato.',
    entrada: 'throw new ResourceNotFoundException(\n    "USR0001", "User not found");',
    salida: '{\n  "status": 404,\n  "code": "USR0001",\n  "message": "User not found"\n}',
  },
  {
    nombre: 'Validación', texto: 'Anotaciones para contraseñas y UUID, y un validador de imágenes.',
    entrada: 'public record FindUserRequest(\n    @ValidUuid String userId) {}',
    salida: '{\n  "status": 400,\n  "code": "GEN0001",\n  "message": "userId: Invalid UUID"\n}',
  },
  {
    nombre: 'API Keys', texto: 'Acceso entre servicios con una clave, sin escribir el filtro.',
    entrada: 'backend-toolkit.security.api-key:\n  enabled: true\n  api-key: ${API_KEY}\n  api-key-username: internal-client\n  api-key-authorities: [ROLE_READ]',
    salida: 'Una petición con esa clave en la cabecera X-API-KEY entra identificada y con el permiso ROLE_READ.', prosa: true,
  },
  {
    nombre: 'Cifrado', texto: 'Para guardar datos sensibles sin dejarlos legibles.',
    entrada: 'String secreto = EncryptionUtil\n    .encrypt("my-secret-token", clave);\n\nEncryptionUtil.decrypt(secreto, clave);',
    salida: 'Un texto en Base64, cifrado con AES/GCM, que puedes guardar tal cual en la base de datos.', prosa: true,
  },
  {
    nombre: 'Paginación', texto: 'Todas las listas se devuelven con la misma forma.',
    entrada: 'PaginationUtils\n    .createPaginatedDto(clientes, 0, 20);',
    salida: '{\n  "elements": [ … ],\n  "pagination": {\n    "pageNumber": 0,\n    "pageSize": 20,\n    "totalElements": 134\n  }\n}',
  },
  {
    nombre: 'CORS y OpenAPI', texto: 'Se encienden desde la configuración, solo si los necesitas.',
    entrada: 'backend-toolkit:\n  openapi:\n    enabled: true\n    title: "API de clientes"\n  security.cors:\n    enabled: true\n    allowed-origin-patterns: "https://example.com"',
    salida: 'La API queda documentada y acepta llamadas desde ese origen, sin clases de configuración.', prosa: true,
  },
  {
    nombre: 'Ficheros públicos', texto: 'Da la URL de un fichero. Sirve con enlaces directos, CloudFront o Edge Services.',
    entrada: 'AssetDelivery delivery = new DirectAssetDelivery(\n    key -> "https://cdn.example.com/" + key);\n\ndelivery.getFileUrlByKey("users/avatar.png");',
    salida: 'https://cdn.example.com/users/avatar.png',
  },
  {
    nombre: 'Trazas HTTP', texto: 'Para ver qué se habla con otros servicios.',
    entrada: 'WebClient.builder()\n    .filter(WebClientLoggingFilter.logRequest())\n    .filter(WebClientLoggingFilter.logResponse())\n    .build();',
    salida: 'Cada petición y cada respuesta quedan registradas en el log, en nivel TRACE.', prosa: true,
  },
];
