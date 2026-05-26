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

export function Dashboard() {
  const continueCourses = [
    { title: 'Cálculo I: Limites e Derivadas', prof: 'Profa. Helena Vasconcelos', progress: 64, tag: 'Aula 12 de 24', duration: '38 min', thumbTone: 'blue' },
    { title: 'Direito Constitucional', prof: 'Prof. Marcos Albuquerque', progress: 28, tag: 'Aula 6 de 22', duration: '47 min', thumbTone: 'purple' },
    { title: 'Python: Estruturas de Dados', prof: 'Prof. Lucas Tanaka', progress: 82, tag: 'Aula 20 de 24', duration: '24 min', thumbTone: 'teal' },
    { title: 'Anatomia: Sistema Cardiovascular', prof: 'Profa. Beatriz Carvalho', progress: 12, tag: 'Aula 2 de 18', duration: '52 min', thumbTone: 'rose' },
  ];

  const ranking = [
    { name: 'Marina Ribeiro', xp: 4820, avatar: 'ep-avatar-pink', initials: 'MR' },
    { name: 'João Pedro Lima', xp: 4310, avatar: 'ep-avatar-blue', initials: 'JP' },
    { name: 'Aisha Saldanha', xp: 3940, avatar: 'ep-avatar-purple', initials: 'AS' },
    { name: 'Luiz Kowalski', xp: 3120, avatar: 'ep-avatar-amber', initials: 'LK' },
    { name: 'Rafael Antunes', xp: 1240, avatar: 'ep-avatar-cyan', initials: 'RA', isYou: true },
  ];

  return (
    <div className="ep" style={{ display: 'flex' }}>
      <Sidebar active="home" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <TopBar title="Bom dia, Rafael 👋" subtitle="Você está a 3 aulas da próxima conquista." />

        <div style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, flex: 1 }}>
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Welcome / XP hero card */}
            <div style={{
              position: 'relative', overflow: 'hidden',
              padding: 28, borderRadius: 18,
              background: 'linear-gradient(135deg, rgba(59,130,246,0.18) 0%, rgba(124,58,237,0.18) 100%), var(--ep-bg-2)',
              border: '1px solid var(--ep-line-soft)',
            }}>
              <div style={{ position: 'absolute', top: -60, right: -40, width: 240, height: 240, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,58,237,0.35), transparent 70%)', pointerEvents: 'none' }} />

              <div style={{ display: 'flex', gap: 32, alignItems: 'center', position: 'relative' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <Streak days={12} />
                    <span className="ep-pill ep-pill-blue">
                      <I.Lightning size={12} fill="currentColor" stroke={0} /> Foco do dia
                    </span>
                  </div>
                  <h2 className="ep-h1" style={{ fontSize: 26, marginBottom: 6 }}>
                    Você está em uma maratona de 12 dias!
                  </h2>
                  <p style={{ color: 'var(--ep-text-muted)', fontSize: 14, marginBottom: 20, maxWidth: 480, lineHeight: 1.5 }}>
                    Complete mais 1 aula hoje para manter sua sequência e desbloquear o emblema <strong style={{ color: '#C4B5FD' }}>Disciplinado</strong>.
                  </p>

                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12 }}>
                      <span style={{ color: 'var(--ep-text-muted)' }}>Nível 12 · Estudante Avançado</span>
                      <span style={{ color: 'var(--ep-text)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                        1.240 / 1.800 XP
                      </span>
                    </div>
                    <div className="ep-progress" style={{ height: 10 }}>
                      <div className="ep-progress-fill" style={{ width: '69%',
                        background: 'linear-gradient(90deg, var(--ep-blue), var(--ep-purple))' }} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <Link className="ep-btn ep-btn-primary" href="/player">
                      <I.Play size={12} fill="currentColor" stroke={0} /> Continuar Cálculo I
                    </Link>
                    <button className="ep-btn ep-btn-ghost">Ver meu progresso</button>
                  </div>
                </div>

                {/* Weekly mini chart */}
                <div style={{ width: 220, padding: 16, background: 'rgba(15,23,42,0.5)', borderRadius: 14, border: '1px solid var(--ep-line)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ep-text-muted)', marginBottom: 12,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>XP nesta semana</span>
                    <span style={{ color: '#6EE7B7' }}>+24%</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 60, marginBottom: 8 }}>
                    {[35, 60, 45, 80, 50, 95, 70].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 4,
                        background: i === 5 ? 'linear-gradient(180deg, #A78BFA, #7C3AED)' : 'rgba(59,130,246,0.45)' }} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--ep-text-dim)' }}>
                    {['S','T','Q','Q','S','S','D'].map((d, i) => <span key={i} style={{ width: 14, textAlign: 'center' }}>{d}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Continue learning */}
            <section>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div>
                  <h3 className="ep-h2" style={{ fontSize: 18 }}>Continue assistindo</h3>
                  <div style={{ fontSize: 12, color: 'var(--ep-text-muted)', marginTop: 2 }}>4 cursos em andamento</div>
                </div>
                <button style={{ fontSize: 13, color: 'var(--ep-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Ver todos <I.Chevron size={13} />
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                {continueCourses.map((c, i) => <CourseCard key={i} {...c} />)}
              </div>
            </section>

            {/* Daily missions */}
            <section style={{ padding: 22, borderRadius: 16, background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--ep-purple-soft)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C4B5FD' }}>
                    <I.Target size={16} />
                  </div>
                  <div>
                    <h3 className="ep-h3">Missões diárias</h3>
                    <div style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>Reseta em 7h 24min</div>
                  </div>
                </div>
                <span className="ep-pill ep-pill-purple">2 de 3</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { t: 'Assistir 1 aula de Cálculo I', done: true, xp: 20 },
                  { t: 'Fazer 5 anotações em qualquer curso', done: true, xp: 15 },
                  { t: 'Completar um quiz com 80% de acerto', done: false, xp: 40, progress: 60 },
                ].map((m, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '12px 14px', borderRadius: 10,
                    background: m.done ? 'rgba(16,185,129,0.06)' : 'var(--ep-bg-3)',
                    border: '1px solid', borderColor: m.done ? 'rgba(16,185,129,0.18)' : 'var(--ep-line)',
                  }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                      background: m.done ? 'var(--ep-green)' : 'transparent',
                      border: m.done ? 'none' : '1.5px solid var(--ep-line-soft)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                    }}>
                      {m.done && <I.Check size={14} stroke={2.5} />}
                    </div>
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 500,
                      color: m.done ? 'var(--ep-text-muted)' : 'var(--ep-text)',
                      textDecoration: m.done ? 'line-through' : 'none' }}>{m.t}</div>
                    {m.progress !== undefined && (
                      <div style={{ width: 80 }}>
                        <div className="ep-progress" style={{ height: 4 }}>
                          <div className="ep-progress-fill" style={{ width: `${m.progress}%` }} />
                        </div>
                      </div>
                    )}
                    <span className="ep-pill ep-pill-blue" style={{ padding: '3px 8px' }}>+{m.xp} XP</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Mini ranking */}
            <section style={{ padding: 20, borderRadius: 16, background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <I.Trophy size={16} style={{ color: 'var(--ep-gold)' }} />
                <h3 className="ep-h3">Ranking da semana</h3>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ep-text-muted)', marginBottom: 16 }}>Top 5 alunos · Atualiza dom 23:59</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {ranking.map((p, i) => {
                  const place = i + 1;
                  const medalColor = place === 1 ? 'var(--ep-gold)' : place === 2 ? 'var(--ep-silver)' : place === 3 ? '#FB923C' : null;
                  return (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 10px', borderRadius: 10,
                      background: p.isYou ? 'linear-gradient(90deg, rgba(59,130,246,0.18), rgba(124,58,237,0.08))' : 'transparent',
                      border: p.isYou ? '1px solid rgba(59,130,246,0.35)' : '1px solid transparent',
                    }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                        background: medalColor || 'var(--ep-bg-3)',
                        color: medalColor ? '#0F172A' : 'var(--ep-text-muted)',
                        fontSize: 11, fontWeight: 800,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>{place}</div>
                      <div className={`ep-avatar ${p.avatar}`} style={{ width: 30, height: 30, fontSize: 11 }}>{p.initials}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {p.name} {p.isYou && <span style={{ color: '#93C5FD', fontSize: 11 }}>(você)</span>}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', fontVariantNumeric: 'tabular-nums' }}>
                          {p.xp.toLocaleString('pt-BR')} XP
                        </div>
                      </div>
                      {place <= 3 && medalColor && <I.Medal size={14} style={{ color: medalColor }} />}
                    </div>
                  );
                })}
              </div>

              <Link className="ep-btn ep-btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 16, padding: '9px', fontSize: 13 }} href="/ranking">
                Ver ranking completo
              </Link>
            </section>

            {/* Recent achievements */}
            <section style={{ padding: 20, borderRadius: 16, background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <I.Medal size={16} style={{ color: 'var(--ep-purple)' }} />
                  <h3 className="ep-h3">Últimas conquistas</h3>
                </div>
                <span style={{ fontSize: 12, color: 'var(--ep-text-muted)', fontVariantNumeric: 'tabular-nums' }}>8/24</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
                {[
                  { color: 'linear-gradient(135deg, #F59E0B, #B45309)', icon: I.Fire },
                  { color: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', icon: I.Lightning },
                  { color: 'linear-gradient(135deg, #7C3AED, #5B21B6)', icon: I.Brain },
                  { color: 'var(--ep-bg-3)', icon: I.Lock, locked: true },
                ].map((b, i) => (
                  <div key={i} style={{
                    aspectRatio: '1', borderRadius: 10,
                    background: b.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: b.locked ? 'var(--ep-text-dim)' : 'white',
                    border: b.locked ? '1px dashed var(--ep-line-soft)' : 'none',
                  }}>
                    <b.icon size={20} />
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, color: 'var(--ep-text-muted)', marginBottom: 8 }}>Próxima: <strong style={{ color: 'var(--ep-text)' }}>Sábio</strong> (5 cursos completos)</div>
              <div className="ep-progress"><div className="ep-progress-fill ep-progress-fill-purple" style={{ width: '60%' }} /></div>
              <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', marginTop: 4 }}>3 de 5 cursos</div>
              <Link className="ep-btn ep-btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 16, padding: '9px', fontSize: 13 }} href="/achievements">
                Ver todas as conquistas
              </Link>
            </section>

            {/* Upcoming */}
            <section style={{ padding: 20, borderRadius: 16, background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <I.Calendar size={16} style={{ color: '#93C5FD' }} />
                <h3 className="ep-h3">Próximas ao vivo</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--ep-line)' }}>
                <div style={{ width: 44, textAlign: 'center', padding: '6px 0', borderRadius: 8, background: 'var(--ep-bg-3)' }}>
                  <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1 }}>27</div>
                  <div style={{ fontSize: 10, color: 'var(--ep-text-dim)', textTransform: 'uppercase' }}>mai</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Aula ao vivo: Integrais</div>
                  <div style={{ fontSize: 11, color: 'var(--ep-text-muted)' }}>19h00 · Profa. Helena</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0' }}>
                <div style={{ width: 44, textAlign: 'center', padding: '6px 0', borderRadius: 8, background: 'var(--ep-bg-3)' }}>
                  <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1 }}>30</div>
                  <div style={{ fontSize: 10, color: 'var(--ep-text-dim)', textTransform: 'uppercase' }}>mai</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Simulado Direito Constitucional</div>
                  <div style={{ fontSize: 11, color: 'var(--ep-text-muted)' }}>20h00 · Prof. Marcos</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

