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

export function AchievementsScreen() {
  // colors and icons compose into emblem visuals (no fake-art SVGs)
  const badges = [
    { name: 'Primeira Aula', desc: 'Conclua a primeira aula', xp: 10, color: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', icon: I.Play, unlocked: true, date: '14 mai' },
    { name: 'Maratonista', desc: '7 dias seguidos de estudo', xp: 50, color: 'linear-gradient(135deg, #F59E0B, #B45309)', icon: I.Fire, unlocked: true, date: '21 mai' },
    { name: 'Módulo Completo', desc: 'Termine um módulo inteiro', xp: 40, color: 'linear-gradient(135deg, #10B981, #047857)', icon: I.Check, unlocked: true, date: '19 mai' },
    { name: '100 XP', desc: 'Acumule seus primeiros 100 XP', xp: 25, color: 'linear-gradient(135deg, #06B6D4, #0E7490)', icon: I.Lightning, unlocked: true, date: '15 mai' },
    { name: 'Curioso', desc: 'Faça 10 anotações', xp: 20, color: 'linear-gradient(135deg, #EC4899, #9D174D)', icon: I.Note, unlocked: true, date: '17 mai' },
    { name: 'Estudante Foco', desc: 'Assista 3h em um único dia', xp: 35, color: 'linear-gradient(135deg, #7C3AED, #5B21B6)', icon: I.Target, unlocked: true, date: '20 mai' },
    { name: 'Compartilhador', desc: 'Convide um amigo para a plataforma', xp: 30, color: 'linear-gradient(135deg, #14B8A6, #115E59)', icon: I.User, unlocked: true, date: '22 mai' },
    { name: 'Madrugador', desc: 'Estude antes das 7h por 5 dias', xp: 45, color: 'linear-gradient(135deg, #6366F1, #3730A3)', icon: I.Clock, unlocked: true, date: '23 mai' },

    // locked
    { name: 'Disciplinado', desc: '14 dias seguidos · você está a 2', xp: 75, icon: I.Calendar, locked: true, progress: 86 },
    { name: 'Sábio', desc: 'Complete 5 cursos · 3 de 5', xp: 100, icon: I.Brain, locked: true, progress: 60 },
    { name: 'Quiz Master', desc: 'Acerte 50 quizzes · 18 de 50', xp: 80, icon: I.Target, locked: true, progress: 36 },
    { name: 'Polímata', desc: 'Estude 5 áreas distintas · 3 de 5', xp: 120, icon: I.Compass, locked: true, progress: 60 },
    { name: 'Centurião', desc: 'Assista 100 aulas · 38 de 100', xp: 90, icon: I.Play, locked: true, progress: 38 },
    { name: 'Mil XP', desc: 'Acumule 5.000 XP · 1.240 de 5.000', xp: 150, icon: I.Lightning, locked: true, progress: 25 },
    { name: 'Lenda', desc: '30 dias seguidos · você está a 18', xp: 200, icon: I.Crown, locked: true, progress: 40 },
    { name: 'Top 10', desc: 'Entre no top 10 do ranking semanal', xp: 110, icon: I.Trophy, locked: true, progress: 0 },
  ];

  const categories = [
    { name: 'Todas', count: 24, active: true },
    { name: 'Streak', count: 4 },
    { name: 'XP', count: 6 },
    { name: 'Cursos', count: 8 },
    { name: 'Comunidade', count: 3 },
    { name: 'Especiais', count: 3 },
  ];

  return (
    <div className="ep" style={{ display: 'flex' }}>
      <Sidebar active="achievements" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <TopBar title="Conquistas" subtitle="Desbloqueie emblemas conforme você evolui" />

        <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Summary banner */}
          <div style={{
            position: 'relative', overflow: 'hidden',
            padding: '24px 28px', borderRadius: 18,
            background: 'linear-gradient(135deg, rgba(124,58,237,0.18) 0%, rgba(59,130,246,0.12) 60%, transparent 100%), var(--ep-bg-2)',
            border: '1px solid var(--ep-line-soft)',
            display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 28, alignItems: 'center',
          }}>
            <div style={{ position: 'absolute', top: -80, right: -40, width: 280, height: 280, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(124,58,237,0.3), transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ position: 'relative' }}>
              <div className="ep-eyebrow" style={{ marginBottom: 6 }}>Seu progresso</div>
              <h2 className="ep-h1" style={{ fontSize: 28, marginBottom: 12 }}>8 de 24 emblemas conquistados</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ flex: 1, maxWidth: 320 }}>
                  <div className="ep-progress" style={{ height: 10 }}>
                    <div className="ep-progress-fill ep-progress-fill-purple" style={{ width: '33%' }} />
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#C4B5FD', fontVariantNumeric: 'tabular-nums' }}>33%</span>
              </div>
            </div>

            {[
              { v: '8', l: 'Desbloqueadas', i: I.Medal, c: '#A78BFA' },
              { v: '255', l: 'XP de emblemas', i: I.Lightning, c: '#93C5FD' },
              { v: '2', l: 'Próximas (>50%)', i: I.Target, c: '#FDE047' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.c }}>
                  <s.i size={20} />
                </div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
                  <div style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>{s.l}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Featured next achievement */}
          <div className="ep-card" style={{ padding: 22, display: 'flex', alignItems: 'center', gap: 22,
            background: 'linear-gradient(90deg, rgba(124,58,237,0.10), transparent 60%), var(--ep-bg-2)' }}>
            <div style={{
              width: 80, height: 80, borderRadius: 18,
              background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0,
              boxShadow: '0 12px 30px rgba(124,58,237,0.45)', position: 'relative',
            }}>
              <I.Calendar size={34} />
              <div style={{ position: 'absolute', top: -6, right: -6, padding: '2px 7px', borderRadius: 999,
                fontSize: 10, fontWeight: 800, background: 'var(--ep-bg-1)', color: '#FDE047', border: '1px solid rgba(253,224,71,0.4)' }}>
                PRÓXIMA
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <h3 className="ep-h2">Disciplinado</h3>
                <span className="ep-pill ep-pill-purple">+75 XP</span>
              </div>
              <p style={{ color: 'var(--ep-text-muted)', fontSize: 13, marginBottom: 12 }}>
                Estude por <strong style={{ color: 'var(--ep-text)' }}>14 dias seguidos</strong>. Você está em 12 — só mais 2 dias!
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ flex: 1, maxWidth: 360 }}>
                  <div className="ep-progress" style={{ height: 8 }}>
                    <div className="ep-progress-fill ep-progress-fill-purple" style={{ width: '86%' }} />
                  </div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--ep-text-muted)', fontVariantNumeric: 'tabular-nums' }}>12 / 14 dias</span>
              </div>
            </div>
            <button className="ep-btn ep-btn-purple">Estudar hoje</button>
          </div>

          {/* Categories */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((c) => (
              <button key={c.name} className="ep-pill" style={{
                padding: '8px 14px', fontSize: 13,
                background: c.active ? 'var(--ep-blue)' : 'var(--ep-bg-2)',
                color: c.active ? 'white' : 'var(--ep-text-muted)',
                border: '1px solid', borderColor: c.active ? 'var(--ep-blue)' : 'var(--ep-line)',
              }}>
                {c.name}
                <span style={{ opacity: 0.7, fontWeight: 500 }}>{c.count}</span>
              </button>
            ))}
          </div>

          {/* Unlocked grid */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h3 className="ep-h2" style={{ fontSize: 17 }}>Desbloqueadas</h3>
                <span className="ep-pill ep-pill-green">8</span>
              </div>
              <button style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>Ordenar: Mais recentes ↓</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {badges.filter(b => b.unlocked).map((b, i) => (
                <div key={i} className="ep-card ep-card-hover" style={{ padding: 20, textAlign: 'center' }}>
                  <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 12 }}>
                    <div style={{
                      width: 72, height: 72, borderRadius: '50%',
                      background: b.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                      boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                      position: 'relative',
                    }}>
                      <b.icon size={28} />
                      {/* Ring */}
                      <div style={{ position: 'absolute', inset: -4, borderRadius: '50%',
                        border: '2px solid rgba(255,255,255,0.12)', pointerEvents: 'none' }} />
                    </div>
                    <div style={{ position: 'absolute', bottom: -4, right: -4,
                      width: 22, height: 22, borderRadius: '50%', background: 'var(--ep-green)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
                      border: '2px solid var(--ep-bg-2)' }}>
                      <I.Check size={11} stroke={2.8} />
                    </div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{b.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ep-text-muted)', lineHeight: 1.4, marginBottom: 10, minHeight: 30 }}>{b.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, paddingTop: 10, borderTop: '1px solid var(--ep-line)' }}>
                    <span className="ep-pill ep-pill-blue" style={{ padding: '2px 8px', fontSize: 10 }}>+{b.xp} XP</span>
                    <span style={{ fontSize: 10, color: 'var(--ep-text-dim)' }}>· {b.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Locked */}
          <section>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <h3 className="ep-h2" style={{ fontSize: 17 }}>Bloqueadas</h3>
              <span className="ep-pill">16</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {badges.filter(b => b.locked).map((b, i) => (
                <div key={i} className="ep-card" style={{ padding: 20, textAlign: 'center', opacity: 0.88 }}>
                  <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 12 }}>
                    <div style={{
                      width: 72, height: 72, borderRadius: '50%',
                      background: 'var(--ep-bg-3)',
                      border: '1.5px dashed var(--ep-line-soft)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ep-text-dim)',
                      filter: 'grayscale(1)',
                    }}>
                      <b.icon size={26} />
                    </div>
                    <div style={{ position: 'absolute', bottom: -4, right: -4,
                      width: 22, height: 22, borderRadius: '50%', background: 'var(--ep-bg-1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--ep-text-dim)', border: '2px solid var(--ep-bg-2)' }}>
                      <I.Lock size={11} stroke={2.2} />
                    </div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: 'var(--ep-text-muted)' }}>{b.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', lineHeight: 1.4, marginBottom: 12, minHeight: 30 }}>{b.desc}</div>

                  {(b.progress ?? 0) > 0 && (
                    <div className="ep-progress" style={{ height: 4, marginBottom: 8 }}>
                      <div className="ep-progress-fill" style={{ width: `${b.progress}%`,
                        background: (b.progress ?? 0) >= 50 ? 'linear-gradient(90deg, var(--ep-purple), var(--ep-blue))' : 'var(--ep-line-soft)' }} />
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 10, color: 'var(--ep-text-dim)' }}>
                    <span>+{b.xp} XP</span>
                    {(b.progress ?? 0) > 0 && <span style={{ fontVariantNumeric: 'tabular-nums' }}>{b.progress}%</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

