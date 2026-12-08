import { NextResponse } from "next/server";
import { buscarMoneda } from "@/lib/monedas";
import { getTipo } from "@/lib/frankfurter";

// POST
export async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch (error) {
        return NextResponse.json(
        { error: "El cuerpo debe ser JSON" },
        { status: 400 }
        );
    }
    const { codigo, cantidad } = body;

    if (typeof cantidad !== "number" || !(cantidad > 0)) {
        return NextResponse.json(
        { error: "La cantidad debe ser un número mayor que 0" },
        { status: 400 }
        );
    }

    const moneda = buscarMoneda(codigo);
    if (!moneda) {
        return NextResponse.json(
        { error: "Moneda no soportada" },
        { status: 404 }
        );
    }

    // API falla
    try {
        const tipo = await getTipo(moneda.codigo);
        const resultado = Math.round(cantidad * tipo.rate * 100) / 100;

        // 200
        return NextResponse.json({
        codigo: moneda.codigo,
        cantidad,
        tipo: tipo.rate,
        fecha: tipo.date,
        resultado,
        });
    } catch (error) {
        return NextResponse.json(
        { error: "Servicio de tipos de cambio no disponible" },
        { status: 503 }
        );
    }
}
