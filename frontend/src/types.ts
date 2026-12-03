
export type Curso = {
  id: number;
  nombre: string;
  codigo: string;
  area: string;
  duracion: string;
  horas: number;
  descripcion: string;
  modulo: string;
  resolucion: string;
};

export const API =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3001";

export const MAPA =
  "https://maps.app.goo.gl/H9eiPSWaie7krNtz7";

export const CORREO =
  "centrodecapacitacionsanagustin@gmail.com";

export const REDES_SOCIALES = {
  facebook:
    "https://www.facebook.com/share/1CzK8eX9tV/",

  instagram:
    "https://www.instagram.com/centrocapacitacionsanagustin?cnvx=MXY5aGl0ajlhZ3dveA==",

  tiktok:
    "https://www.tiktok.com/@c.capacitacionsanagustin?_r=1&_t=ZS-9BmhIB10dS1"
};

export function enlaceWhatsApp(
  numero: string,
  curso?: string
): string {
  const mensaje = curso
    ? `Hola, quisiera recibir información sobre el curso de ${curso} del Centro de Capacitación San Agustín.`
    : "Hola, quisiera recibir información sobre los cursos del Centro de Capacitación San Agustín.";

  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
