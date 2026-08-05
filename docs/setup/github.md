# GitHub — CODAFUTBOL

## 1. Repositorio oficial

CODAFUTBOL utiliza GitHub como repositorio central del código fuente.

Repositorio oficial:

https://github.com/Maybave/codafutbol

Rama principal:

`main`

---

## 2. Configuración local

El proyecto utiliza Git para el control de versiones.

Repositorio remoto configurado:

`origin`

La rama local `main` realiza seguimiento de:

`origin/main`

---

## 3. Primer respaldo oficial

Primer commit oficial del proyecto:

`269a03b`

Mensaje del commit:

`chore: initial CODAFUTBOL project backup`

Este commit representa el primer punto de respaldo completo del proyecto en GitHub.

---

## 4. Estado inicial del repositorio

El proyecto fue subido correctamente a GitHub mediante:

```bash
git push -u origin main
```

Después del envío, Git confirmó:

```text
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

Esto confirma que la copia local y la rama remota estaban sincronizadas en ese momento.

---

## 5. Flujo de trabajo entre computadores

CODAFUTBOL puede desarrollarse desde diferentes computadores.

Antes de comenzar una sesión de trabajo:

```bash
git pull
```

Esto permite descargar los cambios realizados desde otro computador.

Durante el desarrollo se realizan los cambios necesarios.

Antes de guardar una nueva versión:

```bash
git status
```

Después de verificar los cambios:

```bash
git add .
```

Crear el commit:

```bash
git commit -m "tipo: descripción del cambio"
```

Enviar los cambios a GitHub:

```bash
git push
```

---

## 6. Flujo estándar

El flujo recomendado es:

```text
GitHub
   ↓
git pull
   ↓
Trabajo local
   ↓
git status
   ↓
git add .
   ↓
git commit
   ↓
git push
   ↓
GitHub
```

---

## 7. Regla para trabajar desde dos computadores

Antes de comenzar a trabajar en cualquier computador:

```bash
git pull
```

Al finalizar una sesión de trabajo:

```bash
git status
git add .
git commit -m "tipo: descripción"
git push
```

No se debe comenzar una sesión de trabajo sobre una copia local desactualizada cuando existen cambios pendientes en GitHub.

---

## 8. Seguridad de variables y credenciales

Nunca se deben subir al repositorio:

- `.env.local`
- contraseñas
- tokens
- claves privadas
- claves de API
- credenciales de bases de datos
- certificados privados
- secretos de servicios externos

El archivo `.env.local` está excluido mediante `.gitignore`.

También se excluyen:

- `node_modules`
- `.next`

Estas carpetas se generan localmente y no forman parte del código fuente que debe almacenarse en GitHub.

---

## 9. Variables de entorno

Las variables de entorno necesarias para ejecutar CODAFUTBOL deben existir localmente en cada computador.

Archivo utilizado localmente:

`.env.local`

Este archivo no debe ser enviado a GitHub.

Cada computador de desarrollo debe disponer de su propia configuración local de variables de entorno.

---

## 10. Preparación de un computador nuevo

Para obtener CODAFUTBOL en otro computador:

```bash
git clone https://github.com/Maybave/codafutbol.git
```

Después se debe:

1. Instalar las herramientas necesarias.
2. Abrir el proyecto en Visual Studio Code.
3. Instalar las dependencias del proyecto.
4. Configurar las variables de entorno locales.
5. Verificar la conexión con los servicios utilizados por CODAFUTBOL.
6. Ejecutar las pruebas correspondientes antes de realizar cambios.

---

## 11. Control de cambios

Cada cambio importante debe realizarse mediante un commit identificable.

Los mensajes de commit deben describir claramente el cambio realizado.

Ejemplos:

```bash
git commit -m "feat: agregar validación de personas"
```

```bash
git commit -m "fix: corregir consulta de personas"
```

```bash
git commit -m "docs: actualizar documentación de GitHub"
```

```bash
git commit -m "chore: actualizar configuración"
```

---

## 12. Conflictos

Si Git informa que existen conflictos al ejecutar:

```bash
git pull
```

no se deben sobrescribir los archivos ni utilizar comandos destructivos sin revisar primero el conflicto.

Se debe:

1. Identificar los archivos afectados.
2. Revisar los cambios locales.
3. Revisar los cambios provenientes de GitHub.
4. Resolver el conflicto de forma controlada.
5. Verificar que el proyecto continúe funcionando.
6. Crear el commit correspondiente.
7. Enviar nuevamente los cambios a GitHub.

---

## 13. Regla de respaldo

GitHub es el repositorio central del código fuente de CODAFUTBOL.

Ningún computador individual debe considerarse como la única copia válida del proyecto.

El objetivo es mantener:

```text
PC personal
      ↕
   GitHub
      ↕
PC oficina
```

---

## 14. Regla de seguridad

Antes de realizar un `git push`, se debe verificar que no se estén incluyendo:

- credenciales
- contraseñas
- tokens
- claves privadas
- archivos `.env`
- información sensible
- archivos temporales innecesarios

Cuando exista duda sobre un archivo, se debe revisar antes de incluirlo en el commit.

---

## 15. Estado del proyecto al crear esta documentación

El repositorio fue inicializado correctamente.

Estado inicial:

- Git inicializado: sí
- Rama principal: `main`
- Repositorio remoto: `origin`
- GitHub configurado: sí
- Primer commit: `269a03b`
- Código enviado a GitHub: sí
- `.env.local` excluido: sí
- `node_modules` excluido: sí
- `.next` excluido: sí
- Working tree limpio: sí

Este documento registra el procedimiento inicial de control de versiones y sincronización de CODAFUTBOL.