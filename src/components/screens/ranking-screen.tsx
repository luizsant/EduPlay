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

export function RankingScreen() {
  const top10 = [
    { p: 1, name: 'Marina Ribeiro',     course: 'Medicina · 4º ano',         xp: 4820, delta: '+12', streak: 28, avatar: 'ep-avatar-pink',   initials: 'MR', medal: 'gold' },
    { p: 2, name: 'João Pedro Lima',    course: 'Engenharia · 3º ano',       xp: 4310, delta: '+8',  streak: 21, avatar: 'ep-avatar-blue',   initials: 'JP', medal: 'silver' },
    { p: 3, name: 'Aisha Saldanha',     course: 'Direito · 2º ano',          xp: 3940, delta: '+15', streak: 19, avatar: 'ep-avatar-purple', initials: 'AS', medal: 'bronze' },
    { p: 4, name: 'Luiz Kowalski',      course: 'ADS · 4º semestre',         xp: 3120, delta: '+4',  streak: 14, avatar: 'ep-avatar-amber',  initials: 'LK' },
    { p: 5, name: 'Beatriz Hoffmann',   course: 'Psicologia · 5º semestre',  xp: 2880, delta: '-2',  streak: 11, avatar: 'ep-avatar-green',  initials: 'BH' },
    { p: 6, name: 'Carlos Eduardo Sá',  course: 'Administração · 3º sem',    xp: 2540, delta: '+6',  streak: 9,  avatar: 'ep-avatar-cyan',   initials: 'CE' },
    { p: 7, name: 'Fernanda Okabe',     course: 'Arquitetura · 6º sem',      xp: 2310, delta: '+1',  streak: 16, avatar: 'ep-avatar-pink',   initials: 'FO' },
    { p: 8, name: 'Diego Ramírez',      course: 'Engenharia Elétrica',       xp: 2140, delta: '+9',  streak: 7,  avatar: 'ep-avatar-blue',   initials: 'DR' },
    { p: 9, name: 'Larissa do Amaral',  course: 'Enfermagem · 3º sem',       xp: 1980, delta: '-4',  streak: 5,  avatar: 'ep-avatar-purple', initials: 'LA' },
    { p: 10, name: 'Henrique Salles',   course: 'Ciências Contábeis',        xp: 1820, delta: '+2',  streak: 8,  avatar: 'ep-avatar-amber',  initials: 'HS' },
  ];

  const you = { p: 24, name: 'Rafael Antunes', course: 'Direito · 2º ano', xp: 1240, delta: '+5', streak: 12, avatar: 'ep-avatar-cyan', initials: 'RA' };

  const medalGradient: Record<string, string> = {
    gold:   'linear-gradient(135deg, #FDE047, #CA8A04)',
    silver: 'linear-gradient(135deg, #E5E7EB, #6B7280)',
    bronze: 'linear-gradient(135deg, #FCA471, #92400E)',
  };
  const medalRing: Record<string, string> = {
    gold: 'rgba(250,204,21,0.4)',
    silver: 'rgba(203,213,225,0.35)',
    bronze: 'rgba(180,83,9,0.4)',
  };

  return (
    <div className="ep" style={{ display: 'flex' }}>
      <Sidebar active="ranking" />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <TopBar title="Ranking" subtitle="Compita com outros estudantes e suba na tabela" />

        <div style={{ padding: '28px 32px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Filters + meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'inline-flex', padding: 4, background: 'var(--ep-bg-2)', border: '1px solid var(--ep-line)', borderRadius: 10 }}>
                {['Semana','Mês','Geral'].map((f, i) => (
                  <button key={f} style={{
                    padding: '8px 16px', borderRadius: 7, fontSize: 13, fontWeight: 600,
                    background: i === 0 ? 'var(--ep-bg-3)' : 'transparent',
                    color: i === 0 ? 'var(--ep-text)' : 'var(--ep-text-muted)',
                    boxShadow: i === 0 ? 'inset 0 0 0 1px var(--ep-line-soft)' : 'none',
                  }}>{f}</button>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ep-text-muted)' }}>
                <I.Clock size={13} />
                Reseta em <strong style={{ color: 'var(--ep-text)' }}>2d 14h 32min</strong>
              </div>
              <div style={{ flex: 1 }} />
              <button className="ep-btn ep-btn-ghost" style={{ padding: '8px 12px', fontSize: 13 }}>
                <I.Filter size={13} /> Filtrar por curso
              </button>
            </div>

            {/* Podium */}
            <div style={{
              position: 'relative', padding: '32px 28px 22px', borderRadius: 18,
              background:
                'radial-gradient(ellipse at center top, rgba(250,204,21,0.10), transparent 60%),' +
                'linear-gradient(180deg, var(--ep-bg-2), var(--ep-bg-1))',
              border: '1px solid var(--ep-line)', overflow: 'hidden',
            }}>
              {/* sparkles */}
              <div style={{ position: 'absolute', top: 20, left: 40, color: 'rgba(250,204,21,0.4)' }}><I.Sparkle size={14} /></div>
              <div style={{ position: 'absolute', top: 60, right: 60, color: 'rgba(124,58,237,0.4)' }}><I.Sparkle size={10} /></div>
              <div style={{ position: 'absolute', top: 110, left: '60%', color: 'rgba(59,130,246,0.4)' }}><I.Sparkle size={12} /></div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', alignItems: 'end', gap: 16 }}>
                {/* 2nd */}
                {[1, 0, 2].map((idx) => {
                  const p = top10[idx];
                  const heights: Record<number, number> = { 0: 130, 1: 100, 2: 80 };
                  const order = idx === 0 ? 1 : idx === 1 ? 0 : 2;
                  return (
                    <div key={p.p} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', order }}>
                      {idx === 0 && <I.Crown size={26} style={{ color: 'var(--ep-gold)', marginBottom: 4, filter: 'drop-shadow(0 0 8px rgba(250,204,21,0.5))' }} />}

                      <div style={{ position: 'relative', marginBottom: 12 }}>
                        <div className={`ep-avatar ${p.avatar}`} style={{
                          width: idx === 0 ? 88 : 68, height: idx === 0 ? 88 : 68, fontSize: idx === 0 ? 26 : 20,
                          border: `3px solid transparent`, backgroundImage: `var(--av), ${medalGradient[p.medal ?? 'gold']}`,
                          boxShadow: `0 8px 24px ${medalRing[p.medal ?? 'gold']}`,
                        }}>{p.initials}</div>
                        <div style={{
                          position: 'absolute', bottom: -6, right: -6,
                          width: 28, height: 28, borderRadius: '50%',
                          background: medalGradient[p.medal ?? 'gold'],
                          color: '#0F172A', fontWeight: 800, fontSize: 13,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          border: '3px solid var(--ep-bg-2)',
                        }}>{p.p}</div>
                      </div>

                      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2, textAlign: 'center' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ep-text-muted)', marginBottom: 10, textAlign: 'center' }}>{p.course}</div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                        <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--ep-text)', fontVariantNumeric: 'tabular-nums' }}>
                          {p.xp.toLocaleString('pt-BR')}
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--ep-text-muted)', fontWeight: 600 }}>XP</span>
                      </div>

                      {/* pedestal */}
                      <div style={{
                        width: '100%', height: heights[idx], borderRadius: '10px 10px 0 0',
                        background: `linear-gradient(180deg, ${medalGradient[p.medal ?? 'gold'].split(',')[1].trim()} 0%, transparent 220%), var(--ep-bg-3)`,
                        border: '1px solid var(--ep-line-soft)', borderBottom: 'none',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 28, fontWeight: 800, color: 'rgba(255,255,255,0.85)',
                        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08)`,
                      }}>
                        {p.p === 1 ? '1º' : p.p === 2 ? '2º' : '3º'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Full table */}
            <div className="ep-card">
              {/* table head */}
              <div style={{
                display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 90px 60px',
                gap: 16, padding: '12px 20px',
                borderBottom: '1px solid var(--ep-line)',
                fontSize: 11, fontWeight: 600, color: 'var(--ep-text-dim)',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>
                <span>Posição</span>
                <span>Aluno</span>
                <span style={{ textAlign: 'right' }}>XP semanal</span>
                <span style={{ textAlign: 'right' }}>Variação</span>
                <span style={{ textAlign: 'right' }}>Streak</span>
                <span></span>
              </div>

              {/* rows */}
              <div>
                {top10.map((p) => (
                  <div key={p.p} style={{
                    display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 90px 60px',
                    gap: 16, padding: '14px 20px', alignItems: 'center',
                    borderBottom: '1px solid var(--ep-line)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {p.medal ? (
                        <div style={{
                          width: 30, height: 30, borderRadius: '50%',
                          background: medalGradient[p.medal],
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 800, color: '#0F172A',
                          boxShadow: `0 0 0 3px ${medalRing[p.medal]}`,
                        }}>{p.p}</div>
                      ) : (
                        <span style={{ width: 30, textAlign: 'center', fontSize: 14, fontWeight: 700, color: 'var(--ep-text-muted)', fontVariantNumeric: 'tabular-nums' }}>{p.p}</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className={`ep-avatar ${p.avatar}`} style={{ width: 34, height: 34, fontSize: 12 }}>{p.initials}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--ep-text-muted)' }}>{p.course}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                      {p.xp.toLocaleString('pt-BR')}
                      <span style={{ fontSize: 11, color: 'var(--ep-text-dim)', fontWeight: 500, marginLeft: 3 }}>XP</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 3,
                        fontSize: 12, fontWeight: 700,
                        padding: '3px 8px', borderRadius: 6,
                        color: p.delta.startsWith('+') ? '#6EE7B7' : '#FCA5A5',
                        background: p.delta.startsWith('+') ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
                        fontVariantNumeric: 'tabular-nums',
                      }}>
                        {p.delta.startsWith('+') ? <I.ArrowUp size={11} stroke={2.5} /> : <I.ArrowDown size={11} stroke={2.5} />}
                        {p.delta.replace('+','').replace('-','')}
                      </span>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: 13, fontWeight: 600, color: '#FDBA74', fontVariantNumeric: 'tabular-nums' }}>
                      🔥 {p.streak}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <button style={{ width: 28, height: 28, borderRadius: 6, color: 'var(--ep-text-dim)' }}>
                        <I.Chevron size={14} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Separator */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', fontSize: 11, color: 'var(--ep-text-dim)' }}>
                  <div style={{ flex: 1, height: 1, background: 'var(--ep-line)' }} />
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>· · · ·  13 alunos à frente  · · · ·</span>
                  <div style={{ flex: 1, height: 1, background: 'var(--ep-line)' }} />
                </div>

                {/* You */}
                <div style={{
                  display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 90px 60px',
                  gap: 16, padding: '14px 20px', alignItems: 'center',
                  background: 'linear-gradient(90deg, rgba(59,130,246,0.18), rgba(124,58,237,0.08))',
                  borderTop: '1px solid rgba(59,130,246,0.4)', borderBottom: '1px solid rgba(59,130,246,0.4)',
                  position: 'relative',
                }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: 'var(--ep-blue)' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 30, textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#93C5FD', fontVariantNumeric: 'tabular-nums' }}>{you.p}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className={`ep-avatar ${you.avatar}`} style={{ width: 34, height: 34, fontSize: 12, boxShadow: '0 0 0 3px rgba(59,130,246,0.35)' }}>{you.initials}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                        {you.name}
                        <span className="ep-pill ep-pill-blue" style={{ padding: '2px 7px', fontSize: 10 }}>VOCÊ</span>
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ep-text-muted)' }}>{you.course}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
                    {you.xp.toLocaleString('pt-BR')}
                    <span style={{ fontSize: 11, color: 'var(--ep-text-dim)', fontWeight: 500, marginLeft: 3 }}>XP</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 700,
                      padding: '3px 8px', borderRadius: 6, color: '#6EE7B7', background: 'rgba(16,185,129,0.12)',
                      fontVariantNumeric: 'tabular-nums',
                    }}>
                      <I.ArrowUp size={11} stroke={2.5} />{you.delta.replace('+','')}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 13, fontWeight: 600, color: '#FDBA74', fontVariantNumeric: 'tabular-nums' }}>
                    🔥 {you.streak}
                  </div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Your position card */}
            <div style={{
              padding: 22, borderRadius: 16,
              background: 'linear-gradient(135deg, rgba(59,130,246,0.20), rgba(124,58,237,0.14)), var(--ep-bg-2)',
              border: '1px solid rgba(59,130,246,0.3)',
            }}>
              <div className="ep-eyebrow" style={{ marginBottom: 10 }}>Sua posição</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                  #{you.p}
                </span>
                <span style={{ fontSize: 13, color: '#6EE7B7', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <I.ArrowUp size={13} stroke={2.5} /> 5 posições
                </span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--ep-text-muted)', marginBottom: 16, lineHeight: 1.5 }}>
                Você precisa de <strong style={{ color: 'var(--ep-text)' }}>+580 XP</strong> para entrar no <strong style={{ color: '#FDE047' }}>Top 20</strong> esta semana.
              </div>
              <div className="ep-progress" style={{ marginBottom: 18 }}>
                <div className="ep-progress-fill" style={{ width: '68%' }} />
              </div>
              <button className="ep-btn ep-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <I.Play size={12} fill="currentColor" stroke={0} /> Estudar agora
              </button>
            </div>

            {/* Top performers stats */}
            <div className="ep-card" style={{ padding: 20 }}>
              <h3 className="ep-h3" style={{ marginBottom: 14 }}>Esta semana</h3>
              {[
                { l: 'XP total distribuído', v: '342.180', i: I.Lightning, c: '#C4B5FD' },
                { l: 'Alunos participantes', v: '8.402', i: I.User, c: '#93C5FD' },
                { l: 'Aulas concluídas', v: '24.738', i: I.Play, c: '#6EE7B7' },
                { l: 'Conquistas desbloqueadas', v: '1.840', i: I.Medal, c: '#FDBA74' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 3 ? '1px solid var(--ep-line)' : 'none' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--ep-bg-3)', color: s.c,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <s.i size={15} />
                  </div>
                  <div style={{ flex: 1, fontSize: 13, color: 'var(--ep-text-muted)' }}>{s.l}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* Reward */}
            <div className="ep-card" style={{ padding: 20, background: 'linear-gradient(135deg, rgba(250,204,21,0.1), transparent 60%), var(--ep-bg-2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <I.Trophy size={16} style={{ color: 'var(--ep-gold)' }} />
                <h3 className="ep-h3">Recompensa semanal</h3>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ep-text-muted)', lineHeight: 1.5, marginBottom: 12 }}>
                Os top 3 desta semana ganham:
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { p: '1º', r: '+500 XP · Emblema dourado', c: 'var(--ep-gold)' },
                  { p: '2º', r: '+300 XP · Emblema prateado', c: 'var(--ep-silver)' },
                  { p: '3º', r: '+150 XP · Emblema bronze', c: '#FB923C' },
                ].map((r, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                    <span style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--ep-bg-3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: r.c, fontWeight: 800, fontSize: 11 }}>
                      {r.p}
                    </span>
                    <span style={{ color: 'var(--ep-text-muted)' }}>{r.r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

