import "./About.css";
import Logo from "../Logo/Logo";
import Icon from "../Icon/Icon";

// Troque SEU-USUARIO pelo seu usuário do GitHub
const LINKS = {
  portfolio: "https://danielwnsite.vercel.app/",
  github: "https://github.com/WnDaniel9",
};
const STACK = ["React", "Vite", "JavaScript", "CSS", "localStorage"];

const GithubMark = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
  </svg>
);

const host = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const About = () => (
  <>
    <section className="about-card glass spot">
      <div className="about-head">
        <Logo size={56} />
        <div>
          <h2>To Do List</h2>
          <span className="sub">Versão: 2.0.1 </span>
        </div>
      </div>
      <h4>Sobre o projeto</h4>
      
      <p>
      O que começou como uma simples lista de tarefas evoluiu para uma aplicação completa de produtividade. A nova versão reúne organização de tarefas, gerenciamento de projetos, agenda, estatísticas e modo foco em uma única experiência.

      Além das funcionalidades, o projeto recebeu uma reformulação visual inspirada no conceito Liquid Glass, com interface moderna, animações e uma paleta de comandos para tornar a navegação mais intuitiva.

      Mais do que uma atualização, este projeto representa minha evolução no desenvolvimento front-end e meu compromisso em transformar ideias em aplicações funcionais, intuitivas e visualmente refinadas.
      </p>
     

      <div className="stack">
        {STACK.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </section>

    <section className="about-card glass spot">
      <h2>Criador:</h2>
      <p className="about-name">Winicius Daniel</p>
      <div className="links">
        <a className="link-card" href={LINKS.portfolio} target="_blank" rel="noopener noreferrer">
          <span className="link-icon">
            <Icon name="folder" size={22} />
          </span>
          <span className="link-text">
            <strong>Portfólio</strong>
            <small>{host(LINKS.portfolio)}</small>
          </span>
          <Icon name="external" size={16} />
        </a>
        <a className="link-card" href={LINKS.github} target="_blank" rel="noopener noreferrer">
          <span className="link-icon">
            <GithubMark />
          </span>
          <span className="link-text">
            <strong>GitHub</strong>
            <small>{host(LINKS.github)}</small>
          </span>
          <Icon name="external" size={16} />
        </a>
      </div>
    </section>
  </>
);

export default About;
