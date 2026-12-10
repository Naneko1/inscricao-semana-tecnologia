import { ToastContainer } from 'react-toastify';
import FormInscricao from './components/FormInscricao';
import './App.css';

export default function App() {
  return (
    <main className="pagina">
      <div className="fundo-decorativo fundo-decorativo--um" />
      <div className="fundo-decorativo fundo-decorativo--dois" />
      <header className="cabecalho">
        <a className="marca" href="#inicio" aria-label="TechWeek 2026 - início">
          <span className="marca-icone">T<span>W</span></span>
          <span>TECH<span className="marca-destaque">WEEK</span><small>2026 · SENAI</small></span>
        </a>
        <span className="cabecalho-status"><i /> INSCRIÇÕES ABERTAS</span>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-conteudo">
          <span className="sobretitulo"><span /> UMA SEMANA PARA IR ALÉM DO CÓDIGO</span>
          <h1>Seu próximo passo<br />começa <em>aqui.</em></h1>
          <p>Uma semana de oficinas práticas, novas ideias e muita tecnologia. Escolha sua trilha e venha construir o futuro com a gente.</p>
          <div className="hero-detalhes">
            <div><span className="detalhe-icone">⌘</span><span><strong>TechWeek 2026</strong><small>Semana de oficinas de programação</small></span></div>
            <div><span className="detalhe-icone">↗</span><span><strong>Aprenda fazendo</strong><small>Do primeiro componente à API</small></span></div>
          </div>
        </div>
        <div className="hero-card">
          <div className="card-orbita orbita-um" /><div className="card-orbita orbita-dois" />
          <span className="card-tag">EVENTO DE TECNOLOGIA</span>
          <div className="card-simbolo">&lt;<b>/</b>&gt;</div>
          <div className="card-linha" />
          <strong>IDEIAS VIRAM<br /><span>EXPERIÊNCIAS.</span></strong>
          <small>CODE · CREATE · CONNECT</small>
          <span className="card-numero">26</span>
        </div>
      </section>

      <section className="form-section" aria-labelledby="titulo-form">
        <div className="form-intro">
          <span className="secao-numero">01 / SUA INSCRIÇÃO</span>
          <h2 id="titulo-form">Garanta sua <em>vaga.</em></h2>
          <p>Preencha seus dados. É rápido e você já fica mais perto da sua próxima experiência.</p>
        </div>
        <FormInscricao />
      </section>

      <footer className="rodape">
        <span>TECHWEEK <b>2026</b></span>
        <span>Feito para quem transforma curiosidade em conhecimento.</span>
        <span>SENAI · MARACANÃ</span>
      </footer>
      <ToastContainer position="top-right" autoClose={3200} theme="colored" newestOnTop />
    </main>
  );
}
