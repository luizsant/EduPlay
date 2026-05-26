'use client';

import Link from "next/link";
import {
  I,
  XPBar,
  Streak,
  Sidebar,
  TopBar,
  AchievementToast,
  CourseCard,
} from "@/components/eduplay/ui";

export function LandingPage() {
  const courses = [
    { title: 'Cálculo I: Limites, Derivadas e Aplicações', prof: 'Profa. Helena Vasconcelos', progress: 64, tag: 'Exatas · Matemática', duration: '12h 40m', thumbTone: 'blue' },
    { title: 'Direito Constitucional para Iniciantes', prof: 'Prof. Marcos Albuquerque', progress: 28, tag: 'Direito · Constitucional', duration: '18h 10m', thumbTone: 'purple' },
    { title: 'Programação em Python: do zero ao avançado', prof: 'Prof. Lucas Tanaka', progress: 82, tag: 'TI · Programação', duration: '24h 05m', thumbTone: 'teal' },
    { title: 'Anatomia Humana: Sistema Cardiovascular', prof: 'Profa. Beatriz Carvalho', progress: 12, tag: 'Saúde · Anatomia', duration: '9h 30m', thumbTone: 'rose' },
    { title: 'Marketing Digital e Estratégia de Conteúdo', prof: 'Prof. Diego Ferraz', tag: 'Negócios · Marketing', duration: '6h 50m', thumbTone: 'amber' },
    { title: 'Microeconomia Aplicada à Tomada de Decisão', prof: 'Profa. Sofia Reinaldo', tag: 'Economia · Micro', duration: '14h 20m', thumbTone: 'green' },
    { title: 'Língua Portuguesa: Redação para o ENEM e Vestibulares', prof: 'Profa. Camila Brito', tag: 'Humanas · Redação', duration: '8h 15m', thumbTone: 'purple' },
    { title: 'Estatística e Probabilidade para Ciência de Dados', prof: 'Prof. André Hauser', tag: 'Exatas · Estatística', duration: '16h 00m', thumbTone: 'blue' },
  ];

  return (
    <div className="ep" style={{ overflow: 'auto', height: '100%' }}>
      {/* Header */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', gap: 24,
        padding: '18px 56px',
        background: 'rgba(15,23,42,0.78)', backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--ep-line)',
      }}>
        <Link href="/" className="ep-logo" style={{ cursor: 'pointer' }}>
          <div className="ep-logo-mark"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5z"/></svg></div>
          <span>EduPlay</span>
        </Link>

        <nav style={{ display: 'flex', gap: 26, marginLeft: 24, fontSize: 14, color: 'var(--ep-text-muted)' }}>
          <a style={{ color: 'var(--ep-text)', fontWeight: 600 }}>Cursos</a>
          <a>Trilhas</a>
          <a>Para empresas</a>
          <a>Professores</a>
          <a>Comunidade</a>
        </nav>

        <div style={{ flex: 1 }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10,
          background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)', width: 280 }}>
          <I.Search size={16} style={{ color: 'var(--ep-text-dim)' }} />
          <input placeholder="O que você quer aprender hoje?" style={{
            background: 'transparent', border: 'none', outline: 'none', color: 'var(--ep-text)',
            fontSize: 13, width: '100%',
          }} />
        </div>

        <Link className="ep-btn ep-btn-ghost" href="/dashboard">Entrar</Link>
        <Link className="ep-btn ep-btn-primary" href="/dashboard">Cadastrar grátis</Link>
      </header>

      {/* Hero */}
      <section style={{ padding: '72px 56px 56px', position: 'relative', overflow: 'hidden' }}>
        {/* decorative orbs */}
        <div style={{ position: 'absolute', top: -120, right: -80, width: 420, height: 420, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.25), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 80, right: 280, width: 280, height: 280, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.22), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 56, alignItems: 'center', position: 'relative' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px 6px 6px',
              borderRadius: 999, background: 'var(--ep-bg-3)', border: '1px solid var(--ep-line-soft)',
              fontSize: 12, fontWeight: 600, color: 'var(--ep-text-muted)', marginBottom: 24 }}>
              <span className="ep-pill ep-pill-purple" style={{ padding: '2px 8px' }}>Novo</span>
              Trilhas de carreira com mentoria ao vivo
              <I.Chevron size={12} />
            </div>

            <h1 style={{ fontSize: 64, lineHeight: 1.04, letterSpacing: '-0.035em', fontWeight: 800, margin: '0 0 20px' }}>
              Aprenda no seu ritmo,<br />
              evolua no seu <span style={{
                background: 'linear-gradient(135deg, #60A5FA, #C4B5FD)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>tempo.</span>
            </h1>

            <p style={{ fontSize: 17, color: 'var(--ep-text-muted)', lineHeight: 1.55, maxWidth: 520, margin: '0 0 32px' }}>
              Mais de 2.400 videoaulas de ensino superior em uma plataforma com gamificação,
              ranking semanal e conquistas que mantêm você focado até a graduação.
            </p>

            <div style={{ display: 'flex', gap: 12, marginBottom: 36 }}>
              <Link className="ep-btn ep-btn-primary" href="/dashboard" style={{ padding: '14px 22px', fontSize: 15 }}>
                Começar gratuitamente <I.Chevron size={14} />
              </Link>
              <Link className="ep-btn ep-btn-ghost" href="/player" style={{ padding: '14px 22px', fontSize: 15 }}>
                <I.Play size={13} /> Ver demo (2 min)
              </Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex' }}>
                {['ep-avatar-blue','ep-avatar-purple','ep-avatar-green','ep-avatar-amber'].map((c, i) => (
                  <div key={i} className={`ep-avatar ${c}`} style={{ width: 32, height: 32, marginLeft: i ? -10 : 0, border: '2px solid var(--ep-bg-1)' }}>
                    {['MR','AS','JP','LK'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ display: 'flex', gap: 2, color: 'var(--ep-gold)', marginBottom: 2 }}>
                  {[0,1,2,3,4].map(i => <I.Star key={i} size={13} fill="currentColor" stroke={0} />)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>
                  <strong style={{ color: 'var(--ep-text)' }}>4.9/5</strong> · 18.420 avaliações
                </div>
              </div>
            </div>
          </div>

          {/* Hero visual: stacked course preview */}
          <div style={{ position: 'relative', height: 460 }}>
            {/* back card */}
            <div className="ep-card" style={{
              position: 'absolute', top: 30, right: 60, width: 320, transform: 'rotate(4deg)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)', opacity: 0.85,
            }}>
              <div className="ep-thumb" style={{ borderRadius: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, rgba(255,255,255,0) 12px 24px), linear-gradient(135deg, #2D1B4E, #1B2A5C)' }}>
                <span className="ep-thumb-tag">Direito Constitucional</span>
              </div>
              <div style={{ padding: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Princípios fundamentais</div>
                <div style={{ fontSize: 11, color: 'var(--ep-text-muted)', marginTop: 2 }}>Prof. Marcos Albuquerque</div>
              </div>
            </div>

            {/* main card */}
            <Link href="/player" className="ep-card" style={{
              position: 'absolute', top: 10, left: 30, width: 360,
              boxShadow: '0 30px 80px rgba(0,0,0,0.5)', cursor: 'pointer',
            }}>
              <div className="ep-thumb" style={{ borderRadius: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, rgba(255,255,255,0) 12px 24px), linear-gradient(135deg, #1E2A4A, #2A1E4E)' }}>
                <div className="ep-thumb-duration">12h 40m</div>
                <span className="ep-thumb-tag">Aula 04/24 · em andamento</span>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                  width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.95)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8V4z" fill="#0F172A"/></svg>
                </div>
              </div>
              <div style={{ padding: '16px 18px 18px' }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Cálculo I: Limites e Derivadas</div>
                <div style={{ fontSize: 12, color: 'var(--ep-text-muted)', marginTop: 3, marginBottom: 14 }}>
                  Profa. Helena Vasconcelos · USP
                </div>
                <div className="ep-progress" style={{ marginBottom: 6 }}>
                  <div className="ep-progress-fill" style={{ width: '64%' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ep-text-dim)' }}>
                  <span>64% concluído</span>
                  <span>Próxima: Regra da cadeia</span>
                </div>
              </div>
            </Link>

            {/* floating gamification chip */}
            <div style={{
              position: 'absolute', bottom: 40, right: 0, padding: '14px 16px',
              background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)', borderRadius: 14,
              display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'linear-gradient(135deg, var(--ep-blue), var(--ep-purple))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800,
              }}>12</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ep-text)' }}>Nível 12 · Estudante</div>
                <div style={{ fontSize: 11, color: 'var(--ep-text-muted)' }}>1.240 / 1.800 XP até o próximo</div>
              </div>
            </div>

            <AchievementToast title="Maratonista" sub="7 dias seguidos!" style={{
              position: 'absolute', top: 0, right: 0, transform: 'rotate(-3deg)',
            }} />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{
        margin: '0 56px 56px', padding: '28px 36px', borderRadius: 20,
        background: 'linear-gradient(135deg, var(--ep-bg-2), var(--ep-bg-3))',
        border: '1px solid var(--ep-line)',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24,
      }}>
        {[
          { v: '124.530', l: 'Alunos ativos', i: I.User },
          { v: '320+', l: 'Cursos completos', i: I.Book },
          { v: '2.480', l: 'Videoaulas em HD', i: I.Play },
          { v: '94%', l: 'Taxa de conclusão', i: I.Target },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16,
            paddingRight: 24, borderRight: i < 3 ? '1px solid var(--ep-line)' : 'none' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12,
              background: i % 2 ? 'var(--ep-purple-soft)' : 'var(--ep-blue-soft)',
              color: i % 2 ? '#C4B5FD' : '#93C5FD',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <s.i size={20} />
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
              <div style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>{s.l}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Featured courses grid */}
      <section style={{ padding: '0 56px 64px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div className="ep-eyebrow" style={{ marginBottom: 8 }}>Em destaque</div>
            <h2 className="ep-h1" style={{ fontSize: 32 }}>Cursos para você continuar</h2>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['Todos','Exatas','Humanas','Saúde','TI','Negócios'].map((c, i) => (
              <button key={c} className="ep-pill" style={{
                padding: '8px 14px', fontSize: 13,
                background: i === 0 ? 'var(--ep-blue)' : 'var(--ep-bg-2)',
                color: i === 0 ? 'white' : 'var(--ep-text-muted)',
                border: '1px solid', borderColor: i === 0 ? 'var(--ep-blue)' : 'var(--ep-line)',
              }}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {courses.map((c, i) => <CourseCard key={i} {...c} />)}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 56px', borderTop: '1px solid var(--ep-line)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        color: 'var(--ep-text-dim)', fontSize: 13,
      }}>
        <div className="ep-logo" style={{ fontSize: 15 }}>
          <div className="ep-logo-mark" style={{ width: 24, height: 24 }}><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5z"/></svg></div>
          <span>EduPlay</span>
          <span style={{ color: 'var(--ep-text-dim)', marginLeft: 12, fontWeight: 400 }}>© 2026 · Aprendizado para o ensino superior</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          <a>Sobre</a><a>Termos</a><a>Privacidade</a><a>Ajuda</a><a>Contato</a>
        </div>
      </footer>
    </div>
  );
};

