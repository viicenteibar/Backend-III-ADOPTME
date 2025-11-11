# Dockerfile para AdoptMe Backend API
# Utiliza Node.js como imagen base

# ==========================================
# ETAPA 1: Builder
# ==========================================
FROM node:18-alpine AS builder

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar archivos de definición de dependencias
COPY package*.json ./

# Instalar dependencias (incluidas devDependencies para la construcción si es necesario)
RUN npm ci

# Copiar el resto del código fuente
COPY . .

# ==========================================
# ETAPA 2: Runtime
# ==========================================
FROM node:18-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar desde la etapa builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app .

# Crear variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=8080

# Exponer el puerto en el que corre la aplicación
EXPOSE 8080

# Verificar que los archivos se copiaron correctamente
RUN ls -la

# Comando para iniciar la aplicación
CMD ["npm", "start"]

# Etiquetas de metadatos
LABEL maintainer="AdoptMe Team"
LABEL version="1.0"
LABEL description="Backend API for AdoptMe - Pet Adoption Platform"
