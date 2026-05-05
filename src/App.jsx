import './index.css';

const projects = [
  {
    title: 'Sistema de Tickets de Soporte TI',
    description:
      'Aplicación web para simular una mesa de ayuda interna. Permite registrar solicitudes, asignar prioridades, cambiar estados, buscar y filtrar incidencias.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'LocalStorage'],
    github: 'https://github.com/emiliano1234567890/sistema-tickets-soporte-ti',
    demo: 'https://sistema-tickets-soporte-ti.vercel.app/',
  },
  {
    title: 'Sistema de Inventario Web',
    description:
      'Sistema web para registrar, editar, eliminar y consultar productos de inventario, con control de existencias y clasificación automática de stock.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'LocalStorage'],
    github: 'https://github.com/emiliano1234567890/sistema-inventario-web',
    demo: 'https://sistema-inventario-web-ashen.vercel.app/',
  },
];

const skills = [
  'Java',
  'JavaScript',
  'PHP',
  'Python',
  'C++',
  'HTML',
  'CSS',
  'React',
  'MySQL',
  'SQL Server',
  'Git',
  'GitHub',
  'Vite',
  'XAMPP',
  'NetBeans',
  'VS Code',
];

function App() {
  return (
    <main className="portfolio">
      <header className="header">
        <nav className="nav">
          <strong>Ángel Emiliano Reyes Rodríguez</strong>
          <div>
            <a href="#projects">Proyectos</a>
            <a href="#skills">Tecnologías</a>
            <a href="#contact">Contacto</a>
          </div>
        </nav>

        <section className="hero">
          <div className="hero-content">
            <span className="label">Estudiante de Ingeniería en Sistemas Computacionales</span>
            <h1>Desarrollador Entry / Jr enfocado en desarrollo web y soporte TI</h1>
            <p>
              Soy estudiante del Instituto Tecnológico de Iguala. Me interesa
              desarrollarme profesionalmente en áreas de tecnologías de la
              información, desarrollo web, soporte técnico y bases de datos.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Ver proyectos
              </a>
              <a href="mailto:emiliano.reyes.dev@gmail.com" className="secondary-button">
                Contactarme
              </a>
            </div>
          </div>

          <div className="profile-card">
            <h2>Perfil</h2>
            <p>
              Busco una oportunidad como practicante, becario o desarrollador
              Entry/Jr para aplicar mis conocimientos, aprender de proyectos
              reales y seguir creciendo profesionalmente.
            </p>

            <div className="profile-info">
              <span>Ubicación</span>
              <strong>Iguala de la Independencia, Guerrero</strong>
            </div>

            <div className="profile-info">
              <span>Formación</span>
              <strong>Ingeniería en Sistemas Computacionales</strong>
            </div>

            <div className="profile-info">
              <span>Disponibilidad</span>
              <strong>Prácticas / Entry / Jr</strong>
            </div>
          </div>
        </section>
      </header>

      <section className="section" id="about">
        <div className="section-title">
          <span>Sobre mí</span>
          <h2>Perfil profesional</h2>
        </div>

        <p className="about-text">
          Cuento con conocimientos en desarrollo web, programación, bases de
          datos y soporte técnico básico. He desarrollado proyectos personales
          utilizando React, JavaScript, HTML, CSS y LocalStorage, aplicando
          manejo de formularios, operaciones CRUD, búsqueda, filtros, control de
          versiones con Git y despliegue de aplicaciones en Vercel.
        </p>
      </section>

      <section className="section" id="projects">
        <div className="section-title">
          <span>Portafolio</span>
          <h2>Proyectos destacados</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Ver demo
                </a>
                <a href={project.github} target="_blank" rel="noreferrer">
                  Ver GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-title">
          <span>Conocimientos</span>
          <h2>Tecnologías y herramientas</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section education-section">
        <div className="section-title">
          <span>Formación académica</span>
          <h2>Estudios</h2>
        </div>

        <div className="education-card">
          <h3>Instituto Tecnológico de Iguala</h3>
          <p>Ingeniería en Sistemas Computacionales</p>
          <span>Octavo semestre · Fecha estimada de término: agosto - diciembre 2027</span>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-title">
          <span>Contacto</span>
          <h2>Datos de contacto</h2>
        </div>

        <div className="contact-grid">
          <a href="mailto:emiliano.reyes.dev@gmail.com">emiliano.reyes.dev@gmail.com</a>
          <a href="tel:7811076308">7811076308</a>
          <a href="https://github.com/emiliano1234567890" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;