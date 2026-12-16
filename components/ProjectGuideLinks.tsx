import React from 'react';
import { Link } from 'react-router-dom';
import { projectGuides } from '../data/projectGuideSchema';
import '../src/hubs.css';

export const ProjectGuideLinks = () => (
  <section className="studio-shell project-guide-links" aria-label="Guias para contratar a criação do seu site">
    <p className="eyebrow">SUPREMA SITES EXPRESS · GUIAS DE CONTRATAÇÃO</p>
    <h2>Quer alguém para criar seu site?</h2>
    <p>Compare ferramentas, desenvolvedores e propostas. Ao pedir orçamento, informe a cidade ou bairro onde sua empresa atende e o que espera receber pelo site.</p>
    <ul>{projectGuides.map(({ path, label }) => <li key={path}><Link to={path}>{label}<span aria-hidden="true"> →</span></Link></li>)}</ul>
    <p className="project-guide-local"><Link to="/mapa-do-site">Consultar cidades e bairros</Link> · <Link to="/contato">Conversar com a Suprema</Link></p>
  </section>
);
