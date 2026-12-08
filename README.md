## Conversor y observatorio de divisas
Página con 9 tipos de monedas gracias a la API de Frankfurter que se actualizan cada hora.

## Autopsia

### 1. El conversor llama a mi propia API aunque la página ya conoce el tipo de cambio
La ficha `/divisas/[codigo]` obtiene el tipo en el servidor y lo
muestra ("1 EUR = 1.0856 USD"). Aun así, el conversor no multiplica en el
navegador: envía la cantidad a `POST /api/convertir`, que vuelve a pedir el
tipo, valida y calcula.

Pero cada conversión cuesta un viaje de red que se podría evitar.

Alternativa descartada: pasar `tipo.rate` como prop a `Conversor` y
calcular en el cliente, sin API. Sería más rápido y con menos código, pero:
- La lógica y la validación quedarían solo en el navegador, donde el usuario
  puede saltárselas;
- La conversión dejaría de ser un servicio reutilizable (cualquier cliente puede
  llamar a `/api/convertir`, no solo esta página);

El coste extra es pequeño, así que la API reutiliza la respuesta cacheada.

### 2. React Hook Form + Zod para un formulario de un solo campo
El conversor usa `useForm` con `zodResolver`, y el Route Handler
valida el cuerpo con el mismo esquema (`esquemaConversion.safeParse`).

Para un único input, React Hook Form es demasiado.

La primera versión usaba `useActionState` + `useFormStatus` y validaba en el servidor con `if`
manuales. Funcionaba, pero:
- En el cliente solo existía el `required` del navegador, así que un −5 llegaba
  hasta la API para que lo rechazara.
- Las reglas estaban escritas en el servidor y no se compartían con el formulario.

Con Zod hay una sola fuente de verdad. El mismo esquema valida en el cliente y en el servidor.

El problema es que convierte a número cualquier cosa antes de validar. Quedará como caso cuando añada los tests.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
