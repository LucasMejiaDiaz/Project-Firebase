# Incident Vault

Aplicación de Expo y Firebase para CW06: Using Firebase services. Permite crear una cuenta, iniciar y cerrar sesión, consultar incidentes, crear reportes y abrir el detalle de un incidente. Firebase Auth conserva la sesión entre reinicios y Cloud Firestore guarda los reportes en la colección `incidents`.

## Configuración

1. Usa Node.js 24.12.0 o posterior e instala las dependencias con `npm ci`.
2. En Firebase, registra una aplicación web. En **Authentication → Método de acceso**, habilita **Correo electrónico/contraseña**. Crea una base de datos en **Cloud Firestore** y configura las reglas para el acceso autenticado a `incidents`.
3. Copia `.env.example` a `.env.local` y asigna a cada variable el valor correspondiente de **Configuración del proyecto → Tus aplicaciones → Configuración del SDK**. El identificador de medición es opcional. Las variables `EXPO_PUBLIC_` son configuración del cliente. Las claves privadas y credenciales de administrador pertenecen fuera de la app.
4. Ejecuta `npm run web` y abre la URL de Expo. Para usar Android o iOS, ejecuta `npm start` y selecciona la plataforma.

Para comprobar las rutas y los tipos, inicia Expo y ejecuta `npx tsc --noEmit` en otra terminal. Para comprobar el estilo del código, ejecuta `npm run lint`.

- [Configurar Firebase en Expo](https://docs.expo.dev/guides/using-firebase/)
- [Comenzar con Cloud Firestore](https://firebase.google.com/docs/firestore/quickstart)
