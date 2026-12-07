"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { input, boton, caja } from "@/lib/estilos";

export default function NuevaClave() {
  const router = useRouter();
  const [listo, setListo] = useState(false);
  const [clave, setClave] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setListo(true);
    });
  }, []);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: clave });
    if (error) setMsg(error.message);
    else router.push("/cuenta");
  }

  if (!listo) return <p className={caja}>Abrí esta página desde el enlace que te llegó por email.</p>;

  return (
    <form onSubmit={enviar} className={caja}>
      <h1 className="text-2xl font-bold">Nueva contraseña</h1>
      <input className={input} type="password" minLength={8} required placeholder="Nueva contraseña"
        onChange={(e) => setClave(e.target.value)} />
      <button className={boton}>Guardar</button>
      {msg && <p className="text-sm text-red-600">{msg}</p>}
    </form>
  );
}