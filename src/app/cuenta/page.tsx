"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { boton, caja } from "@/lib/estilos";

type Perfil = {
  nombre: string; apellido: string; telefono: string;
  fecha_nacimiento: string; rol: string;
};

export default function Cuenta() {
  const router = useRouter();
  const [perfil, setPerfil] = useState<Perfil | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return router.push("/login");
      const { data: p } = await supabase
        .from("perfiles").select("*").eq("id", data.user.id).single();
      setPerfil(p);
    });
  }, [router]);

  async function salir() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (!perfil) return <p className={caja}>Cargando...</p>;

  return (
    <main className={caja}>
      <h1 className="text-2xl font-bold">Hola, {perfil.nombre}</h1>
      <p>{perfil.nombre} {perfil.apellido}</p>
      <p>Teléfono: {perfil.telefono}</p>
      <p>Nacimiento: {perfil.fecha_nacimiento}</p>
      <p>Rol: {perfil.rol}</p>
      <button onClick={salir} className={boton}>Cerrar sesión</button>
    </main>
  );
}