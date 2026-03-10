# Proyecto: Obtener code de MercadoLibre con Vercel

Proyecto mínimo para usar **Vercel** como URL de redirect en el flujo de OAuth de la API de **MercadoLibre** y así capturar el parámetro `code`.

## Estructura

- `package.json`: metadatos básicos del proyecto.
- `api/meli-callback.js`: función serverless que recibe el `code` y lo muestra.

## Cómo desplegar en Vercel

1. Instala la CLI de Vercel (si aún no la tienes):
   ```bash
   npm install -g vercel
   ```

2. Desde esta carpeta (`get-gcode`), inicia sesión y despliega:
   ```bash
   vercel
   ```

   - La primera vez te pedirá que te loguees.
   - Acepta las opciones por defecto o ajústalas según tu cuenta/organización.

3. Cuando termine, Vercel te dará una URL parecida a:
   ```text
   https://tu-proyecto.vercel.app
   ```

4. La URL completa de redirect que usará MercadoLibre será:
   ```text
   https://tu-proyecto.vercel.app/api/meli-callback
   ```

## Configuración en MercadoLibre (Redirect URI)

1. Entra a la consola de desarrolladores de MercadoLibre.
2. Ve a tu aplicación (App ID / credenciales).
3. En la sección de **Redirect URI** (o URLs de retorno), agrega:
   ```text
   https://tu-proyecto.vercel.app/api/meli-callback
   ```
4. Guarda los cambios.

## Probar el flujo

1. Construye la URL de autorización de MercadoLibre (ejemplo):
   ```text
   https://auth.mercadolibre.com/authorization?response_type=code&client_id=TU_APP_ID&redirect_uri=https%3A%2F%2Ftu-proyecto.vercel.app%2Fapi%2Fmeli-callback
   ```

2. Abre esa URL en el navegador, loguéate en MercadoLibre y acepta los permisos.
3. MercadoLibre redirigirá a:
   ```text
   https://tu-proyecto.vercel.app/api/meli-callback?code=...&state=...
   ```

4. Verás en pantalla el `code` (y opcionalmente el `state`). Cópialo y úsalo en tu backend para intercambiarlo por el `access_token`.

## Nota

Este proyecto **solo** se encarga de recibir y mostrar el `code`. El intercambio del `code` por el `access_token` debes hacerlo en tu backend (por seguridad), llamando al endpoint de OAuth de MercadoLibre con tu `client_secret`.

