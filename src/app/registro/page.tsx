"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { input, boton, caja } from "@/lib/estilos";

const campos = [
  { name: "nombre", label: "Nombre", type: "text" },
  { name: "apellido", label: "Apellido", type: "text" },
  { name: "telefono", label: "Teléfono", type: "tel" },
  { name: "fecha_nacimiento", label: "Fecha de nacimiento", type: "date" },
  { name: "email", label: "Email", type: "email" },
  { name: "clave", label: "Contraseña (mínimo 8 caracteres)", type: "password" },
];

export default function Registro() {
  const router = useRouter();
  const [form, setForm] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setMsg("");
    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.clave,
      options: {
        data: {
          nombre: form.nombre,
          apellido: form.apellido,
          telefono: form.telefono,
          fecha_nacimiento: form.fecha_nacimiento,
        },
        emailRedirectTo: `${window.location.origin}/cuenta`,
      },
    });
    setCargando(false);
    if (error) return setMsg(error.message);
    if (data.session) router.push("/cuenta");
    else setMsg("¡Listo! Revisá tu email para confirmar la cuenta.");
  }

  return (
    <form onSubmit={enviar} className={caja}>
      <h1 className="text-2xl font-bold">Crear cuenta</h1>
      {campos.map((c) => (
        <label key={c.name} className="flex flex-col gap-1 text-sm">
          {c.label}
          <input
            className={input}
            name={c.name}
            type={c.type}
            required
            minLength={c.name === "clave" ? 8 : undefined}
            onChange={(e) => setForm({ ...form, [c.name]: e.target.value })}
          />
        </label>
      ))}
      <button className={boton} disabled={cargando}>
        {cargando ? "Creando..." : "Crear cuenta"}
      </button>
      {msg && <p className="text-sm">{msg}</p>}
      <Link href="/login" className="text-center underline">Ya tengo cuenta</Link>
    </form>
  );
}