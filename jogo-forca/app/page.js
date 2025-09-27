import Link from "next/link";
import estilos from "./Portfolio.module.css"


export default function Home() {
  return (
    <main className={estilos.container}>
      <section className={estilos.topo}>
        <h1 className={estilos.titulo}>Olá, eu sou <span className={estilos.destaque}>João Carlos</span></h1>
        <p className={estilos.subtitulo}>
          Estudante de Ciência da Computação e entusiasta da área de tecnologia
        </p>
        <div className={estilos.acoes}>
          <a className={estilos.botaoPrincipal} href="#projetos">Ver projetos</a>
          <Link className={estilos.botaoSecundario} href="/forca">Jogar Forca</Link>
        </div>
      </section>

      <section className={estilos.sobre} id="sobre">
        <h2>Sobre mim</h2>
        <p>
          No momento, estou estudoando tecnologias que focam em frontend como:  JS/React/Next, HTML e CSS. 
          
        </p>
      </section>

      <section className={estilos.projetos} id="projetos">
        <h2>Projetos em destaque</h2>

        <div className={estilos.gradeProjetos}>
          <article className={estilos.cartaoProjeto}>
            <h3>Jogo da Forca (React/Next)</h3>
            <p>Implementação completa com teclado virtual e estados de vitória/derrota.</p>
            <Link className={estilos.linkProjeto} href="/forca">Abrir projeto</Link>
          </article>

          

          <article className={estilos.cartaoProjeto}>
            <h3>Agenda Web</h3>
            <p>To-dos por data, integração com API e layout responsivo.</p>
            <a className={estilos.linkProjeto} href="https://site-agenda-p-web.vercel.app/" >Saiba mais</a>
          </article>
        </div>
      </section>

      <section className={estilos.contato} id="contato">
        <h2>Contato</h2>
        <ul className={estilos.listaContato}>
          
          <li><a href="https://github.com/joao-carlos-pires" target="_blank">GitHub</a></li>
          
        </ul>
      </section>
    </main>
  );
}
