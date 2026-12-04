
import { useEffect, useState } from "react";

import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarDays,
  Clock3,
  GraduationCap,
  MapPin,
  MessageCircle,
  Menu,
  X,
  Award,
  Users,
  Mail,
  Phone,
  Maximize2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import Admin from "./Admin.tsx";

import {
  API,
  MAPA,
  CORREO,
  REDES_SOCIALES,
  enlaceWhatsApp,
  type Curso
} from "./types";

// ======================================
// TIPOS Y NAVEGACION
// ======================================

type Vista =
  | "inicio"
  | "cursos"
  | "nosotros"
  | "contacto"
  | "admin";

const opciones: {
  nombre: string;
  vista: Vista;
}[] = [
  { nombre: "Inicio", vista: "inicio" },
  { nombre: "Cursos", vista: "cursos" },
  { nombre: "Nosotros", vista: "nosotros" },
  { nombre: "Contacto", vista: "contacto" }
];

// ======================================
// FOTOGRAFIAS INSTITUCIONALES
// ======================================

const instalacionesGaleria = [
  {
    id: 1,
    imagen: "/images/instalacion1.jpg",
    categoria: "NUESTRA INSTITUCIÓN",
    titulo: "Ingreso principal",
    descripcion:
      "Entrada principal del Centro de Capacitación Técnica Privado San Agustín S.R.L.",
    posicion: "center 35%"
  },
  {
    id: 2,
    imagen: "/images/instalacion2.jpg",
    categoria: "ESPACIOS DE APRENDIZAJE",
    titulo: "Aulas de capacitación",
    descripcion:
      "Ambientes destinados al desarrollo de clases teóricas y actividades de formación técnica.",
    posicion: "center 45%"
  },
  {
    id: 3,
    imagen: "/images/instalacion3.jpg",
    categoria: "ATENCIÓN INSTITUCIONAL",
    titulo: "Área administrativa",
    descripcion:
      "Espacio destinado a la atención, orientación y gestión de las actividades institucionales.",
    posicion: "center 50%"
  },
  {
    id: 4,
    imagen: "/images/instalacion4.jpg",
    categoria: "FORMACIÓN TÉCNICA",
    titulo: "Capacitación en desarrollo",
    descripcion:
      "Espacios de aprendizaje participativo donde se comparten conocimientos y experiencias.",
    posicion: "center 50%"
  }
];

// ======================================
// DETECTAR PAGINA DESDE URL
// ======================================

function vistaDesdeUrl(): Vista {
  const ruta = window.location.pathname
    .replace(/^\/+|\/+$/g, "");

  if (ruta === "admin") return "admin";
  if (ruta === "cursos") return "cursos";
  if (ruta === "nosotros") return "nosotros";
  if (ruta === "contacto") return "contacto";

  // Compatibilidad con el enlace anterior.
  if (ruta === "instalaciones") return "nosotros";

  return "inicio";
}

// ======================================
// BOTON WHATSAPP
// ======================================

function WhatsApp({
  numero,
  curso,
  texto = "Consultar por WhatsApp"
}: {
  numero: string;
  curso?: string;
  texto?: string;
}) {
  return (
    <a
      className="btn btn-whatsapp"
      href={enlaceWhatsApp(numero, curso)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={18} />
      {texto}
    </a>
  );
}

// ======================================
// REDES SOCIALES
// ======================================

function RedesSociales() {
  return (
    <div className="social-links">

      <a
        className="social-link facebook"
        href={REDES_SOCIALES.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook de San Agustín"
        title="Facebook"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V2.2C17.3 2 16.2 2 15 2c-3 0-5 1.8-5 5v2H7v4h3v8z"
          />
        </svg>

        <span>Facebook</span>
      </a>

      <a
        className="social-link instagram"
        href={REDES_SOCIALES.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram de San Agustín"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">

          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />

          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />

          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
          />

        </svg>

        <span>Instagram</span>
      </a>

      <a
        className="social-link tiktok"
        href={REDES_SOCIALES.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok de San Agustín"
        title="TikTok"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">

          <path
            fill="currentColor"
            d="M14 2h4c.2 3 1.8 4.5 4 5v4c-2.3 0-4.2-.8-5-1.5V17a6 6 0 1 1-6-6v4a2 2 0 1 0 2 2V2z"
          />

        </svg>

        <span>TikTok</span>
      </a>

    </div>
  );
}

// ======================================
// GALERIA DE INSTALACIONES
// ======================================

function GaleriaInstalaciones() {
  const [imagenActiva, setImagenActiva] =
    useState<number | null>(null);

  const total = instalacionesGaleria.length;

  function anterior() {
    setImagenActiva(actual =>
      actual === null
        ? null
        : (actual - 1 + total) % total
    );
  }

  function siguiente() {
    setImagenActiva(actual =>
      actual === null
        ? null
        : (actual + 1) % total
    );
  }

  useEffect(() => {
    if (imagenActiva === null) return;

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function manejarTeclado(e: KeyboardEvent) {

      if (e.key === "Escape") {
        setImagenActiva(null);
      }

      if (e.key === "ArrowLeft") {
        setImagenActiva(actual =>
          actual === null
            ? null
            : (actual - 1 + total) % total
        );
      }

      if (e.key === "ArrowRight") {
        setImagenActiva(actual =>
          actual === null
            ? null
            : (actual + 1) % total
        );
      }
    }

    window.addEventListener(
      "keydown",
      manejarTeclado
    );

    return () => {
      document.body.style.overflow =
        overflowAnterior;

      window.removeEventListener(
        "keydown",
        manejarTeclado
      );
    };

  }, [imagenActiva, total]);

  const fotografia =
    imagenActiva !== null
      ? instalacionesGaleria[imagenActiva]
      : null;

  return (
    <>

      <div className="gallery-cards">

        {instalacionesGaleria.map((item, indice) => (

          <article
            className="facility-card"
            key={item.id}
          >

            <div className="facility-image-wrapper">

              <button
                type="button"
                className="facility-photo-button"
                onClick={() =>
                  setImagenActiva(indice)
                }
                aria-label={`Ampliar fotografía: ${item.titulo}`}
              >

                <img
                  src={item.imagen}
                  alt={item.titulo}
                  loading="lazy"
                  style={{
                    objectPosition: item.posicion
                  }}
                />

                <div className="facility-photo-shade" />

                <span className="facility-photo-index">
                  {String(item.id).padStart(2, "0")}
                </span>

                <span className="facility-expand">
                  <Maximize2 size={19} />
                </span>

              </button>

            </div>

            <div className="facility-content">

              <span className="eyebrow">
                {item.categoria}
              </span>

              <h3>{item.titulo}</h3>

              <div className="facility-gold-line" />

              <p>{item.descripcion}</p>

              <button
                type="button"
                className="text-action facility-view"
                onClick={() =>
                  setImagenActiva(indice)
                }
              >
                Ver fotografía completa
                <ArrowRight size={17} />
              </button>

            </div>

          </article>

        ))}

      </div>

      {/* VISOR DE FOTOGRAFIAS */}

      {fotografia && imagenActiva !== null && (

        <div
          className="gallery-modal"
          onClick={() => setImagenActiva(null)}
          role="dialog"
          aria-modal="true"
          aria-label={fotografia.titulo}
        >

          <button
            type="button"
            className="gallery-close"
            onClick={() => setImagenActiva(null)}
            aria-label="Cerrar fotografía"
            autoFocus
          >
            <X size={27} />
          </button>

          <button
            type="button"
            className="gallery-arrow gallery-prev"
            aria-label="Fotografía anterior"
            onClick={e => {
              e.stopPropagation();
              anterior();
            }}
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="gallery-modal-content"
            onClick={e => e.stopPropagation()}
          >

            <img
              src={fotografia.imagen}
              alt={fotografia.titulo}
            />

            <div className="gallery-caption">

              <span>
                {imagenActiva + 1} de {total}
              </span>

              <h3>{fotografia.titulo}</h3>

              <p>{fotografia.descripcion}</p>

            </div>

          </div>

          <button
            type="button"
            className="gallery-arrow gallery-next"
            aria-label="Siguiente fotografía"
            onClick={e => {
              e.stopPropagation();
              siguiente();
            }}
          >
            <ChevronRight size={30} />
          </button>

        </div>

      )}

    </>
  );
}

// ======================================
// APLICACION PRINCIPAL
// ======================================

export default function App() {

  const [vista, setVista] =
    useState<Vista>(vistaDesdeUrl);

  const [menu, setMenu] =
    useState(false);

  const [cursos, setCursos] =
    useState<Curso[]>([]);

  const [cursoDetalle, setCursoDetalle] =
    useState<Curso | null>(null);

  const [whatsapp, setWhatsapp] =
    useState("59172235222");

  const [error, setError] =
    useState("");

  // ======================================
  // OBTENER CURSOS
  // ======================================

  async function obtenerCursos() {
    try {
      const respuesta =
        await fetch(`${API}/api/cursos`);

      if (!respuesta.ok) {
        throw new Error();
      }

      const datos: Curso[] =
        await respuesta.json();

      setCursos(datos);
      setError("");

    } catch {
      setError(
        "No se pudieron cargar los cursos. Revisa el servidor."
      );
    }
  }

  // ======================================
  // OBTENER WHATSAPP
  // ======================================

  async function obtenerWhatsApp() {
    try {
      const respuesta =
        await fetch(`${API}/api/configuracion`);

      if (!respuesta.ok) {
        throw new Error();
      }

      const datos: { whatsapp: string } =
        await respuesta.json();

      if (datos.whatsapp) {
        setWhatsapp(datos.whatsapp);
      }

    } catch {
      console.info(
        "No se pudo obtener la configuración."
      );
    }
  }

  useEffect(() => {

    void obtenerCursos();
    void obtenerWhatsApp();

    // Redireccionar el antiguo enlace de instalaciones.

    function corregirRuta() {
      const ruta = window.location.pathname
        .replace(/^\/+|\/+$/g, "");

      if (ruta === "instalaciones") {
        window.history.replaceState(
          {},
          "",
          "/nosotros"
        );
      }
    }

    corregirRuta();

    const volver = () => {
      corregirRuta();
      setVista(vistaDesdeUrl());
      setCursoDetalle(null);
      setMenu(false);
    };

    window.addEventListener(
      "popstate",
      volver
    );

    return () => {
      window.removeEventListener(
        "popstate",
        volver
      );
    };

  }, []);

  // ======================================
  // NAVEGACION
  // ======================================

  function navegar(nueva: Vista) {

    const ruta =
      nueva === "inicio" ? "/" : `/${nueva}`;

    window.history.pushState(
      {},
      "",
      ruta
    );

    setVista(nueva);
    setCursoDetalle(null);
    setMenu(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function abrirDetalle(curso: Curso) {

    setVista("cursos");
    setCursoDetalle(curso);
    setMenu(false);

    window.history.pushState(
      {},
      "",
      "/cursos"
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // ======================================
  // TARJETAS DE CURSOS
  // ======================================

  function catalogo(lista: Curso[]) {

    return (

      <div className="courses-grid">

        {lista.map(curso => (

          <article
            className="course-card"
            key={curso.id}
          >

            <div className="course-top">

              <strong>
                {String(curso.id).padStart(2, "0")}
              </strong>

              <span>{curso.area}</span>

            </div>

            <div className="course-content">

              <span className="eyebrow">
                CURSO DE CAPACITACIÓN
              </span>

              <h3>{curso.nombre}</h3>

              <p>{curso.descripcion}</p>

              <div className="course-meta">

                <span>
                  <Clock3 size={16} />
                  {curso.horas} horas
                </span>

                <span>
                  <CalendarDays size={16} />
                  {curso.duracion}
                </span>

              </div>

              <button
                className="text-action"
                onClick={() =>
                  abrirDetalle(curso)
                }
              >
                Ver detalles
                <ArrowRight size={17} />
              </button>

            </div>

          </article>

        ))}

      </div>

    );
  }

  // ======================================
  // ADMINISTRADOR
  // ======================================

  if (vista === "admin") {

    return (
      <Admin
        cursos={cursos}
        whatsapp={whatsapp}
        recargarCursos={obtenerCursos}
        recargarWhatsApp={obtenerWhatsApp}
        volver={() => navegar("inicio")}
      />
    );

  }

  return (

    <>

      {/* ==================================
          BARRA DE NAVEGACION
          ================================== */}

      <header className="header">

        <div className="container navbar">

          <button
            className="brand"
            onClick={() =>
              navegar("inicio")
            }
            aria-label="Ir a Inicio"
          >

            <img
              src="/images/logo.png"
              alt="Centro San Agustín"
            />

          </button>

          <button
            className="menu-button"
            onClick={() => setMenu(!menu)}
            aria-label="Abrir o cerrar menú"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>

          <nav
            className={
              menu
                ? "navigation open"
                : "navigation"
            }
          >

            {opciones.map(opcion => (

              <button
                key={opcion.vista}
                className={
                  vista === opcion.vista
                    ? "nav-link active"
                    : "nav-link"
                }
                onClick={() =>
                  navegar(opcion.vista)
                }
              >
                {opcion.nombre}
              </button>

            ))}

            <WhatsApp
              numero={whatsapp}
              texto="Consultar"
            />

          </nav>

        </div>

      </header>

      {/* ==================================
          INICIO
          ================================== */}

      {vista === "inicio" && (

        <main>

          <section className="hero">

            <div className="hero-overlay" />

            <div className="container hero-content">

              <span className="eyebrow light">
                FORMA TU FUTURO
              </span>

              <h1>
                Capacitación que te impulsa
                a llegar <em>más lejos.</em>
              </h1>

              <p>
                Descubre nuevas oportunidades con
                los cursos del Centro de Capacitación
                Técnica Privado San Agustín S.R.L.
              </p>

              <div className="button-group">

                <button
                  className="btn btn-gold"
                  onClick={() =>
                    navegar("cursos")
                  }
                >
                  Ver nuestros cursos
                  <ArrowRight size={18} />
                </button>

                <WhatsApp numero={whatsapp} />

              </div>

            </div>

          </section>

          {/* SOBRE NOSOTROS */}

          <section className="section">

            <div className="container intro-grid">

              <img
                className="institution-photo"
                src="/images/instalacion1.jpg"
                alt="Ingreso principal del centro"
              />

              <div>

                <span className="eyebrow">
                  SOBRE NOSOTROS
                </span>

                <h2 className="display-heading">
                  Comprometidos con tu desarrollo
                </h2>

                <p>
                  Somos un centro privado de capacitación
                  técnica ubicado en Quillacollo,
                  Cochabamba, Bolivia.
                </p>

                <p>
                  Nuestra formación está dirigida a jóvenes
                  y personas adultas que buscan actualizar
                  sus conocimientos y habilidades.
                </p>

                <button
                  className="btn btn-wine"
                  onClick={() =>
                    navegar("nosotros")
                  }
                >
                  Conocer más
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>

          </section>

          {/* OFERTA ACADEMICA */}

          <section className="section soft-section">

            <div className="container">

              <div className="section-heading">

                <span className="eyebrow">
                  OFERTA ACADÉMICA
                </span>

                <h2>
                  Nuestros programas de capacitación
                </h2>

                <p>
                  Conoce las oportunidades de formación
                  del Centro San Agustín.
                </p>

              </div>

              {error && (
                <p className="notice">{error}</p>
              )}

              {catalogo(cursos.slice(0, 6))}

              <div className="center">

                <button
                  className="btn btn-wine"
                  onClick={() =>
                    navegar("cursos")
                  }
                >
                  Ver todos los cursos
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>

          </section>

          {/* POR QUE ELEGIRNOS */}

          <section className="section">

            <div className="container">

              <div className="section-heading">

                <span className="eyebrow">
                  NUESTRA FORMACIÓN
                </span>

                <h2>¿Por qué elegirnos?</h2>

              </div>

              <div className="benefits">

                <div>

                  <GraduationCap />

                  <h3>Formación técnica</h3>

                  <p>
                    Programas para desarrollar competencias.
                  </p>

                </div>

                <div>

                  <BookOpen />

                  <h3>Aprendizaje práctico</h3>

                  <p>
                    Integración de conocimientos y práctica.
                  </p>

                </div>

                <div>

                  <Users />

                  <h3>Crecimiento personal</h3>

                  <p>
                    Desarrollo de habilidades y capacidades.
                  </p>

                </div>

                <div>

                  <Award />

                  <h3>Oportunidades</h3>

                  <p>
                    Preparación orientada al ámbito laboral.
                  </p>

                </div>

              </div>

            </div>

          </section>

          {/* LLAMADO A LA ACCION */}

          <section className="cta">

            <div className="container cta-inner">

              <div>

                <span className="eyebrow light">
                  TU FUTURO COMIENZA HOY
                </span>

                <h2>
                  ¿Listo para dar el siguiente paso?
                </h2>

              </div>

              <div>

                <p>
                  Conoce nuestros cursos y consulta
                  directamente por WhatsApp.
                </p>

                <WhatsApp
                  numero={whatsapp}
                  texto="Quiero más información"
                />

              </div>

            </div>

          </section>

        </main>

      )}

      {/* ==================================
          CURSOS
          ================================== */}

      {vista === "cursos" && !cursoDetalle && (

        <main>

          <section className="page-banner">

            <div className="container">

              <span className="eyebrow">
                OFERTA ACADÉMICA
              </span>

              <h1>Todos nuestros cursos</h1>

              <p>
                Nueve programas de capacitación
                técnica para tu desarrollo.
              </p>

            </div>

          </section>

          <section className="section">

            <div className="container">

              {error && (
                <p className="notice">{error}</p>
              )}

              {catalogo(cursos)}

            </div>

          </section>

        </main>

      )}

      {/* ==================================
          DETALLES DEL CURSO
          ================================== */}

      {vista === "cursos" && cursoDetalle && (

        <main>

          <section className="detail-banner">

            <div className="container">

              <button
                className="text-action"
                onClick={() =>
                  setCursoDetalle(null)
                }
              >
                ← Volver a todos los cursos
              </button>

              <span className="eyebrow">
                CURSO DE CAPACITACIÓN
              </span>

              <h1>{cursoDetalle.nombre}</h1>

              <p>{cursoDetalle.descripcion}</p>

              <WhatsApp
                numero={whatsapp}
                curso={cursoDetalle.nombre}
                texto="Consultar este curso"
              />

            </div>

          </section>

          <section className="section">

            <div className="container details-grid">

              <article>

                <h2 className="display-heading">
                  Información del programa
                </h2>

                <p>{cursoDetalle.descripcion}</p>

                <h3>¿Qué aprenderás?</h3>

                <ul className="learning-list">

                  {cursoDetalle.modulo
                    .split(/\n|;/)
                    .map(texto => texto.trim())
                    .filter(Boolean)
                    .map((texto, i) => (

                      <li key={i}>
                        {texto}
                      </li>

                    ))}

                </ul>

                <h3>Solicita información</h3>

                <p>
                  Consulta horarios, costos, requisitos
                  y próximas fechas por WhatsApp.
                </p>

                <WhatsApp
                  numero={whatsapp}
                  curso={cursoDetalle.nombre}
                />

              </article>

              <aside className="information-card">

                <h3>Datos del curso</h3>

                <p>
                  <b>Área:</b> {cursoDetalle.area}
                </p>

                <p>
                  <b>Duración:</b> {cursoDetalle.duracion}
                </p>

                <p>
                  <b>Carga horaria:</b>{" "}
                  {cursoDetalle.horas} horas
                </p>

                <p>
                  <b>Régimen:</b> Modular
                </p>

                {cursoDetalle.codigo && (

                  <p>
                    <b>Código:</b>{" "}
                    {cursoDetalle.codigo}
                  </p>

                )}

                <p>
                  <b>Resolución:</b>{" "}
                  {cursoDetalle.resolucion || "Por confirmar"}
                </p>

              </aside>

            </div>

          </section>

        </main>

      )}

      {/* ==================================
          NOSOTROS E INSTALACIONES
          ================================== */}

      {vista === "nosotros" && (

        <main>

          {/* TITULO INSTITUCIONAL */}

          <section className="page-banner">

            <div className="container">

              <span className="eyebrow">
                NUESTRA INSTITUCIÓN
              </span>

              <h1 className="institution-name">
                Centro de Capacitación Técnica Privado
                San Agustín S.R.L.
              </h1>

              <p>
                Comprometidos con la formación técnica.
              </p>

            </div>

          </section>

          {/* QUIENES SOMOS */}

          <section className="section">

            <div className="container intro-grid">

              <img
                className="institution-photo"
                src="/images/instalacion2.jpg"
                alt="Aula del Centro San Agustín"
              />

              <div>

                <span className="eyebrow">
                  QUIÉNES SOMOS
                </span>

                <h2 className="display-heading">
                  Formación para nuevas oportunidades
                </h2>

                <p>
                  El Centro de Capacitación Técnica
                  Privado San Agustín S.R.L. se encuentra
                  en Quillacollo, Cochabamba.
                </p>

                <p>
                  Ofrecemos capacitación orientada al
                  fortalecimiento de conocimientos,
                  habilidades y competencias laborales.
                </p>

              </div>

            </div>

          </section>

          {/* MISION Y VISION */}

          <section className="section soft-section">

            <div className="container mission-grid">

              <article className="mission">

                <span className="eyebrow">
                  01 — MISIÓN
                </span>

                <h2>Misión</h2>

                <p>
                  Brindar oportunidades de capacitación
                  técnica mediante procesos educativos
                  integrales, teórico-prácticos e
                  innovadores, que fortalezcan los
                  conocimientos, habilidades y capacidades
                  de las y los participantes para
                  desenvolverse en diferentes ámbitos
                  laborales y productivos. Promovemos
                  el desarrollo de iniciativas
                  emprendedoras, la inserción laboral
                  y la generación de oportunidades
                  económicas, contribuyendo a la
                  superación personal, el bienestar
                  familiar y una mejor calidad de vida.
                </p>

              </article>

              <article className="mission">

                <span className="eyebrow">
                  02 — VISIÓN
                </span>

                <h2>Visión</h2>

                <p>
                  Ser una institución líder en el
                  departamento de Cochabamba, reconocida
                  por la calidad y excelencia de su
                  formación técnica, la innovación
                  educativa y la pertinencia de sus
                  programas, formando técnicos
                  competentes, emprendedores y con
                  valores humanos, capaces de generar
                  oportunidades laborales y contribuir
                  al desarrollo productivo y
                  socioeconómico de la región y del país.
                </p>

              </article>

            </div>

          </section>

          {/* OBJETIVO INSTITUCIONAL */}

          <section className="section">

            <div className="container">

              <div className="institution-objective">

                <span className="eyebrow">
                  NUESTRO PROPÓSITO
                </span>

                <h2 className="display-heading">
                  Objetivo institucional
                </h2>

                <p>
                  Ofrecer oportunidades de aprendizaje a
                  través de programas de capacitación
                  técnica, sustentados en metodologías
                  prácticas e innovadoras y en el uso de
                  herramientas tecnológicas, que
                  fortalezcan los conocimientos y
                  habilidades de las y los participantes,
                  permitiéndoles desenvolverse con
                  seguridad, creatividad y competencia en
                  los ámbitos laboral y productivo e
                  impulsar iniciativas emprendedoras y
                  alcanzar su superación personal.
                </p>

                <p>
                  Nuestro propósito es que cada persona
                  que forme parte de nuestra institución
                  encuentre en la educación una oportunidad
                  para descubrir sus capacidades,
                  fortalecer sus talentos, construir un
                  futuro con mayores posibilidades y
                  contribuir positivamente a su familia,
                  su comunidad y la sociedad.
                </p>

              </div>

            </div>

          </section>

          {/* VALORES INSTITUCIONALES */}

          <section className="section soft-section">

            <div className="container">

              <div className="section-heading">

                <span className="eyebrow">
                  NUESTROS PRINCIPIOS
                </span>

                <h2>Valores institucionales</h2>

              </div>

              <div className="institution-values">

                <article className="value-card">

                  <span>01</span>

                  <Users size={32} />

                  <h3>Respeto y empatía</h3>

                  <p>
                    Reconocemos la dignidad, las
                    capacidades y las diferencias de
                    cada persona, promoviendo una
                    convivencia basada en el respeto,
                    la solidaridad y el trato humano.
                  </p>

                </article>

                <article className="value-card">

                  <span>02</span>

                  <Award size={32} />

                  <h3>Responsabilidad y compromiso</h3>

                  <p>
                    Asumimos con dedicación y
                    responsabilidad nuestra labor
                    educativa, cumpliendo nuestros
                    compromisos y trabajando por una
                    formación que genere oportunidades
                    reales.
                  </p>

                </article>

                <article className="value-card">

                  <span>03</span>

                  <BookOpen size={32} />

                  <h3>Excelencia e innovación</h3>

                  <p>
                    Promovemos la mejora continua,
                    la creatividad y la actualización
                    de conocimientos, incorporando
                    nuevas metodologías y tecnologías
                    para fortalecer el aprendizaje.
                  </p>

                </article>

                <article className="value-card">

                  <span>04</span>

                  <GraduationCap size={32} />

                  <h3>
                    Superación y espíritu emprendedor
                  </h3>

                  <p>
                    Impulsamos la iniciativa, la
                    perseverancia y la confianza en
                    las propias capacidades para
                    transformar los conocimientos
                    adquiridos en oportunidades de
                    crecimiento personal, laboral
                    y económico.
                  </p>

                </article>

              </div>

            </div>

          </section>

          {/* ==================================
              INSTALACIONES DENTRO DE NOSOTROS
              ================================== */}

          <section
            className="section"
            id="instalaciones"
          >

            <div className="container">

              <div className="section-heading">

                <span className="eyebrow">
                  INFRAESTRUCTURA
                </span>

                <h2>Nuestras instalaciones</h2>

                <p>
                  Conoce los espacios que forman parte
                  de nuestro centro de capacitación técnica,
                  destinados al aprendizaje y al desarrollo
                  de nuestros participantes.
                </p>

                <div className="gallery-heading-line" />

              </div>

              {/* ESTADISTICAS */}

              <div className="stats">

                <div>

                  <strong>2.550 m²</strong>

                  <span>
                    Superficie del terreno
                  </span>

                </div>

                <div>

                  <strong>4.080 m²</strong>

                  <span>
                    Superficie construida
                  </span>

                </div>

                <div>

                  <strong>4</strong>

                  <span>Plantas</span>

                </div>

                <div>

                  <strong>28</strong>

                  <span>Aulas de 6 × 10 m</span>

                </div>

              </div>

              {/* GALERIA RESPONSIVE */}

              <GaleriaInstalaciones />

              <p className="gallery-hint">

                <Maximize2 size={15} />

                Selecciona una fotografía para verla
                en tamaño completo.

              </p>

            </div>

          </section>

          {/* AMBIENTES E INFRAESTRUCTURA */}

          <section className="section soft-section">

            <div className="container">

              <div className="section-heading">

                <span className="eyebrow">
                  AMBIENTES
                </span>

                <h2>Nuestra infraestructura</h2>

                <p>
                  Espacios destinados a la formación
                  y las actividades institucionales.
                </p>

              </div>

              <div className="facilities">

                {[
                  "28 aulas",
                  "Gabinete de computación",
                  "Gabinete de gastronomía",
                  "Laboratorios de Química y Física",
                  "Administración",
                  "Sala de padres de familia",
                  "Cancha deportiva multifuncional"
                ].map(nombre => (

                  <div key={nombre}>

                    <Building2 size={21} />

                    <span>{nombre}</span>

                  </div>

                ))}

              </div>

            </div>

          </section>

        </main>

      )}

      {/* ==================================
          CONTACTO
          ================================== */}

      {vista === "contacto" && (

        <main>

          <section className="page-banner">

            <div className="container">

              <span className="eyebrow">
                CONTACTO
              </span>

              <h1>Estamos para orientarte</h1>

              <p>
                Toda consulta se realiza directamente
                por WhatsApp.
              </p>

            </div>

          </section>

          <section className="section">

            <div className="container contact-grid">

              <div>

                <span className="eyebrow">
                  CONTÁCTANOS
                </span>

                <h2 className="display-heading">
                  Hablemos de tu próximo curso
                </h2>

                <div className="contact-items">

                  <p>

                    <MapPin />

                    <span>
                      Calle Rafael Pavón S/N entre
                      Av. Suárez Miranda y 23 de Marzo,
                      Zona Central, Quillacollo.
                    </span>

                  </p>

                  <p>

                    <Phone />

                    <span>
                      WhatsApp: +{whatsapp}
                    </span>

                  </p>

                  <p>

                    <Mail />

                    <span className="contact-email">
                      {CORREO}
                    </span>

                  </p>

                </div>

                <WhatsApp numero={whatsapp} />

                {/* REDES SOCIALES */}

                <div className="contact-social">

                  <span className="eyebrow">
                    REDES SOCIALES
                  </span>

                  <h3>
                    Síguenos en nuestras redes sociales
                  </h3>

                  <p>
                    Conoce nuestras novedades y actividades.
                  </p>

                  <RedesSociales />

                </div>

              </div>

              {/* UBICACION */}

              <div className="contact-card">

                <MapPin size={43} />

                <h3>Visítanos en Quillacollo</h3>

                <p>
                  Encuentra nuestra ubicación
                  mediante Google Maps.
                </p>

                <a
                  className="btn btn-wine"
                  href={MAPA}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver ubicación
                  <ArrowRight size={18} />
                </a>

              </div>

            </div>

          </section>

        </main>

      )}

      {/* ==================================
          PIE DE PAGINA
          ================================== */}

      <footer className="footer">

        <div className="container footer-grid">

          <div>

            <img
              src="/images/logo.png"
              alt="San Agustín"
              className="footer-logo"
            />

            <p>
              Centro de Capacitación Técnica
              Privado San Agustín S.R.L.
            </p>

          </div>

          {/* MENU SIMPLIFICADO */}

          <div>

            <h3>Explora</h3>

            {opciones.map(opcion => (

              <button
                key={opcion.vista}
                onClick={() =>
                  navegar(opcion.vista)
                }
              >
                {opcion.nombre}
              </button>

            ))}

          </div>

          <div>

            <h3>Ubicación</h3>

            <p>
              Quillacollo, Cochabamba, Bolivia
            </p>

            <p>{CORREO}</p>

          </div>

          <div>

            <h3>¿Necesitas información?</h3>

            <p>
              Comunícate directamente con el centro.
            </p>

            <WhatsApp numero={whatsapp} />

            <div className="footer-social">

              <h3>Síguenos</h3>

              <RedesSociales />

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          © {new Date().getFullYear()}{" "}
          Centro San Agustín S.R.L.

        </div>

      </footer>

      {/* ==================================
          WHATSAPP FLOTANTE
          ================================== */}

      <a
        className="whatsapp-floating"
        href={enlaceWhatsApp(
          whatsapp,
          cursoDetalle?.nombre
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
      >

        <MessageCircle size={28} />

        <span>¿Te ayudamos?</span>

      </a>

    </>

  );
}
