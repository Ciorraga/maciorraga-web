---
titulo: "pvc-inspector-k8s"
resumen: "Manifiesto de Kubernetes para mirar dentro de un volumen cuando la aplicación que lo usaba está rota o ya no existe."
estado: "publicado"
areas: ["devops"]
tecnologias: ["kubernetes"]
repos: ["Ciorraga/pvc-inspector-k8s"]
---

Monta un `PersistentVolumeClaim` existente en un contenedor desechable.

## Decisiones

- **Solo lectura**, para no modificar por accidente los datos que se quieren revisar.
- **Cero réplicas por defecto.** Se escala únicamente cuando hace falta entrar.
