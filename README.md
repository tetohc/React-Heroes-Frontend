# Heroes-Frontend 

Frontend en **React** para la aplicación de búsqueda y gestión de héroes y villanos.  
Este proyecto consume la API [`Heroes-Backend`](https://github.com/tetohc/Nest-Heroes-Backend.git).

## Tecnologías principales

| Tecnología | Descripción |
|------------|-------------|
| [React](https://react.dev/) | Librería para construir interfaces de usuario. |
| [TypeScript](https://www.typescriptlang.org/) | Añade tipado estático a JavaScript para mayor seguridad y claridad en el código. |
| [TanStack Query](https://tanstack.com/query/latest) | Manejo de datos y peticiones al servidor. |
| [React Router](https://reactrouter.com/) | Navegación entre páginas y manejo de filtros en la URL. |
| [TailwindCSS](https://tailwindcss.com/) | Estilos y diseño adaptable. |
| [Vite](https://vitejs.dev/) | Herramienta de desarrollo rápido y ligero para aplicaciones web. |



## Funcionalidades

- **Búsqueda por nombre**: héroes, villanos, poderes, equipos.
- **Filtros avanzados**:
  - Afiliación de equipo
  - Categoría (Héroe / Villano)
  - Universo (DC / Marvel)
  - Estado (Activo / Inactivo)
  - Fuerza mínima (slider de 0 a 10)
- **Filtros guardados en la dirección web**: al aplicar filtros, estos se reflejan en la barra del navegador, lo que permite compartir el enlace y mantener la búsqueda al recargar la página. 
- **Conexión directa con el servidor**: el frontend se comunica con la API para obtener los resultados filtrados. 
- **Diseño adaptable**: la interfaz funciona bien tanto en computadoras como en dispositivos móviles.


##  Instalación y uso

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tetohc/React-Heroes-Frontend.git
   cd Heroes-Frontend
    ```

2. Instalar dependencias:
    ```bash
    npm install
    ```

3. Configurar la dirección del servidor (API):
Crea un archivo llamado .env en la raíz del proyecto y agrega la dirección donde está corriendo tu API.
Por ejemplo, si el backend está en tu computadora en el puerto 3000:
    ```bash
    VITE_API_URL=http://localhost:3000
    ```
    Si lo tienes desplegado en otro servidor, reemplaza http://localhost:3000 por la URL correspondiente.
    
4. Ejecutar en desarrollo:
    ```bash
    npm run dev
    ```