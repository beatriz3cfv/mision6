"use client"; // (useForm, useState) y eventos

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { esquemaConversion } from "@/lib/esquemas";

export default function Conversor({ codigo }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaConversion) });

  const [resultado, setResultado] = useState(null);
  const [errorApi, setErrorApi] = useState("")

  
  async function onSubmit(datos) {
    setResultado(null);
    setErrorApi("");
    try {
      const res = await fetch("/api/convertir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ codigo, cantidad: datos.cantidad }),
      });
      const respuesta = await res.json();
      if (!res.ok) {
        setErrorApi(respuesta.error);
      } else {
        setResultado(respuesta);
      }
    } catch (error) {
      setErrorApi("No se pudo conectar con el servidor");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="border-t border-gray-200 pt-6">
      <label htmlFor="cantidad" className="block font-semibold mb-2">
        Convertir desde euros
      </label>

      <div className="flex gap-2">
        <input id="cantidad" type="number" step="any" placeholder="100" {...register("cantidad")} 
          className="border border-gray-300 rounded-lg px-3 py-2 flex-1"/>
        <button disabled={isSubmitting}
          className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 disabled:opacity-50">
            {isSubmitting ? "Calculando…" : "Convertir"}
        </button>
      </div>

      {errors.cantidad && (<p className="mt-2 text-sm text-red-600">{errors.cantidad.message}</p>)}

      {resultado && (<p className="mt-4 text-lg"> {resultado.cantidad} EUR ={" "} 
        <strong>
          {resultado.resultado} {codigo.toUpperCase()}
          </strong>
        </p>)}
      {errorApi && <p className="mt-4 text-red-600">{errorApi}</p>}
    </form>
  );
}
