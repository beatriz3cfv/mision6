import { z } from "zod";

// Convertir a número antes de validar
export const esquemaConversion = z.object({
    cantidad: z.coerce.number().positive("La cantidad debe ser mayor que 0"),
});