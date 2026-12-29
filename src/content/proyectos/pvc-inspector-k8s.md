---
titulo: "pvc-inspector-k8s"
resumen: "Manifiesto de Kubernetes para mirar dentro de un volumen cuando la aplicación que lo usaba está rota o ya no existe."
estado: "publicado"
ambito: "integrar"
areas: ["devops"]
tecnologias: ["kubernetes"]
repos: ["Ciorraga/pvc-inspector-k8s"]
---

## El problema

Cuando una aplicación falla en Kubernetes, o ya se ha borrado, sus datos pueden seguir en el volumen. Pero sin la aplicación no hay una forma directa de entrar a verlos.

Este manifiesto monta un `PersistentVolumeClaim` existente en un contenedor desechable, sin tener que reconstruir la imagen original.

## Decisiones

- **Solo lectura**, para no modificar por accidente los datos que se quieren revisar.
- **Cero réplicas por defecto.** Se escala únicamente cuando hace falta entrar.
- **Una imagen mínima.** Usa `busybox`: basta con una consola para mirar los ficheros.

## Cómo se usa

Cambia en el manifiesto el espacio de nombres, el nombre del volumen y la ruta de montaje, y aplícalo:

```bash
kubectl apply -f pvc-inspector.yml
```
