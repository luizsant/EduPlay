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

export function PlayerScreen() {
  const lessons = [
    { n: 1, title: 'Introdução aos limites', dur: '08:24', done: true },
    { n: 2, title: 'Limites laterais e indeterminações', dur: '14:02', done: true },
    { n: 3, title: 'Continuidade de funções', dur: '11:48', done: true },
    { n: 4, title: 'Definição de derivada · taxa de variação', dur: '18:30', done: true, active: true },
    { n: 5, title: 'Regras de derivação básicas', dur: '16:12', done: false },
    { n: 6, title: 'Regra da cadeia', dur: '12:55', done: false },
    { n: 7, title: 'Derivadas de funções trigonométricas', dur: '13:20', done: false },
    { n: 8, title: 'Aplicações: otimização', dur: '21:40', done: false },
  ];

  return (
    <div className="ep" style={{ display: 'flex' }}>
      <Sidebar active="courses" collapsed />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        {/* slim top bar */}
        <header style={{
          display: 'flex', alignItems: 'center', gap: 16,
          padding: '14px 28px', borderBottom: '1px solid var(--ep-line)',
        }}>
          <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ep-text-muted)', fontSize: 13, padding: '6px 10px', borderRadius: 8 }}>
            <I.Chevron size={14} style={{ transform: 'rotate(180deg)' }} />
            Voltar
          </Link>
          <div style={{ width: 1, height: 22, background: 'var(--ep-line)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--ep-text-muted)' }}>
            <span>Exatas</span>
            <I.Chevron size={11} />
            <span>Matemática</span>
            <I.Chevron size={11} />
            <span style={{ color: 'var(--ep-text)' }}>Cálculo I</span>
          </div>
          <div style={{ flex: 1 }} />
          <Streak days={12} />
          <XPBar level={12} xp={1240} xpForNext={1800} />
        </header>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 380px', overflow: 'hidden' }}>
          {/* Player + below */}
          <div style={{ overflow: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Video player */}
            <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden',
              aspectRatio: '16/9', background: '#000',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              {/* "video" stripes */}
              <div style={{ position: 'absolute', inset: 0,
                background: 'radial-gradient(circle at 30% 40%, rgba(59,130,246,0.18), transparent 60%), radial-gradient(circle at 70% 60%, rgba(124,58,237,0.16), transparent 60%), repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 14px, transparent 14px 28px), linear-gradient(135deg, #0a1024, #1a0d2e)' }} />

              <div style={{ position: 'absolute', top: 16, left: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 6,
                  background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', fontSize: 11, fontWeight: 600, color: 'white' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444' }} /> AULA 04 / 24
                </span>
              </div>
              <div style={{ position: 'absolute', top: 16, right: 18,
                fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>
                [drop video here · 16:9]
              </div>

              {/* Center play */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: 88, height: 88, borderRadius: '50%',
                background: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }}>
                <svg width="30" height="30" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8V4z" fill="#0F172A"/></svg>
              </div>

              {/* Controls bar */}
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0,
                padding: '14px 18px 14px',
                background: 'linear-gradient(180deg, transparent, rgba(0,0,0,0.85))' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: 'white', fontVariantNumeric: 'tabular-nums', minWidth: 40 }}>08:42</span>
                  <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.2)', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '47%',
                      borderRadius: 2, background: 'var(--ep-blue)' }} />
                    <div style={{ position: 'absolute', left: '47%', top: '50%', transform: 'translate(-50%,-50%)',
                      width: 12, height: 12, borderRadius: '50%', background: 'white',
                      boxShadow: '0 0 0 4px rgba(59,130,246,0.35)' }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontVariantNumeric: 'tabular-nums', minWidth: 40, textAlign: 'right' }}>18:30</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'white' }}>
                  <I.Pause size={18} />
                  <I.Volume size={18} style={{ opacity: 0.85 }} />
                  <div style={{ width: 60, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.25)' }}>
                    <div style={{ width: '70%', height: '100%', borderRadius: 2, background: 'white' }} />
                  </div>
                  <span style={{ fontSize: 12, padding: '3px 9px', borderRadius: 4, border: '1px solid rgba(255,255,255,0.25)', fontWeight: 600 }}>1.25×</span>
                  <div style={{ flex: 1 }} />
                  <I.Caption size={18} style={{ opacity: 0.85 }} />
                  <I.Gear size={18} style={{ opacity: 0.85 }} />
                  <I.Maximize size={18} style={{ opacity: 0.85 }} />
                </div>
              </div>

              {/* +10 XP toast */}
              <div style={{
                position: 'absolute', top: 90, right: 24,
                padding: '10px 14px 10px 12px', borderRadius: 12,
                background: 'linear-gradient(135deg, var(--ep-blue), var(--ep-purple))',
                color: 'white', display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 16px 40px rgba(124,58,237,0.45)',
                animation: 'epFloat 3s ease-in-out infinite',
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <I.Lightning size={16} fill="white" stroke={0} />
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.1 }}>+10 XP</div>
                  <div style={{ fontSize: 11, opacity: 0.9 }}>Aula concluída!</div>
                </div>
              </div>
            </div>

            {/* Course meta */}
            <div>
              <div className="ep-eyebrow" style={{ marginBottom: 8 }}>Cálculo I · Módulo 2 de 6</div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
                <div>
                  <h1 className="ep-h1" style={{ fontSize: 24, marginBottom: 8 }}>
                    Definição de derivada e taxa de variação
                  </h1>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'var(--ep-text-muted)', fontSize: 13 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="ep-avatar ep-avatar-pink" style={{ width: 26, height: 26, fontSize: 10 }}>HV</div>
                      Profa. Helena Vasconcelos
                    </div>
                    <span style={{ color: 'var(--ep-line-soft)' }}>·</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><I.Clock size={13} /> 18:30 min</span>
                    <span style={{ color: 'var(--ep-line-soft)' }}>·</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><I.Star size={13} fill="var(--ep-gold)" stroke={0} /> 4.9 · 2.310 avaliações</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="ep-btn ep-btn-ghost" style={{ padding: '9px 14px' }}>
                    <I.Bookmark size={14} /> Salvar
                  </button>
                  <button className="ep-btn ep-btn-primary" style={{ padding: '9px 16px' }}>
                    Próxima aula <I.Chevron size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Module progress */}
            <div className="ep-card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--ep-text-muted)' }}>Módulo 2 · Derivadas</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>4 de 8 aulas concluídas</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ep-text-muted)', fontSize: 12 }}>
                    <I.Lightning size={13} style={{ color: 'var(--ep-purple)' }} fill="currentColor" stroke={0} /> +40 XP no módulo
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--ep-text)', fontVariantNumeric: 'tabular-nums' }}>50%</div>
                </div>
              </div>
              <div className="ep-progress" style={{ height: 8 }}>
                <div className="ep-progress-fill" style={{ width: '50%' }} />
              </div>
            </div>

            {/* Tabs + Notes */}
            <div>
              <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--ep-line)', marginBottom: 18 }}>
                {[
                  { l: 'Anotações', icon: I.Note, active: true },
                  { l: 'Material complementar', icon: I.Bookmark },
                  { l: 'Discussão (84)', icon: I.User },
                  { l: 'Quiz', icon: I.Target },
                ].map((t, i) => (
                  <button key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '12px 0', fontSize: 13, fontWeight: 600,
                    color: t.active ? 'var(--ep-text)' : 'var(--ep-text-muted)',
                    borderBottom: t.active ? '2px solid var(--ep-blue)' : '2px solid transparent',
                    marginBottom: -1,
                  }}>
                    <t.icon size={14} /> {t.l}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 18 }}>
                {/* Notes editor */}
                <div className="ep-card" style={{ padding: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <I.Note size={15} style={{ color: 'var(--ep-blue)' }} />
                      <span style={{ fontSize: 13, fontWeight: 600 }}>Suas anotações</span>
                      <span className="ep-pill" style={{ padding: '2px 8px', fontSize: 11 }}>Sincronizado · 12:32</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', fontVariantNumeric: 'tabular-nums' }}>328 / 2000 caracteres</div>
                  </div>

                  <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ep-text)' }}>
                    <p style={{ margin: '0 0 12px' }}>
                      <span style={{ color: 'var(--ep-text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, marginRight: 6 }}>03:24</span>
                      Derivada como <strong style={{ background: 'rgba(124,58,237,0.25)', padding: '0 4px', borderRadius: 3 }}>limite da taxa de variação média</strong> quando Δx → 0.
                    </p>
                    <p style={{ margin: '0 0 12px' }}>
                      <span style={{ color: 'var(--ep-text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, marginRight: 6 }}>07:10</span>
                      Notação: f'(x), df/dx, Dx f(x) — Leibniz vs Newton.
                    </p>
                    <p style={{ margin: '0 0 12px' }}>
                      <span style={{ color: 'var(--ep-text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, marginRight: 6 }}>12:48</span>
                      Interpretação geométrica: <strong style={{ background: 'rgba(59,130,246,0.25)', padding: '0 4px', borderRadius: 3 }}>coeficiente angular da reta tangente</strong> no ponto.
                    </p>
                    <p style={{ margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--ep-text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: 11 }}>—</span>
                      <span style={{ color: 'var(--ep-text-dim)', fontStyle: 'italic' }}>Continue digitando…</span>
                      <span style={{ width: 2, height: 16, background: 'var(--ep-blue)', animation: 'epBlink 1s infinite' }} />
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--ep-line)' }}>
                    {['B','I','U'].map(s => (
                      <button key={s} style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--ep-bg-3)', fontSize: 12, fontWeight: s === 'B' ? 800 : s === 'I' ? 500 : 500, fontStyle: s === 'I' ? 'italic' : 'normal', textDecoration: s === 'U' ? 'underline' : 'none', color: 'var(--ep-text-muted)' }}>{s}</button>
                    ))}
                    <div style={{ width: 1, height: 18, background: 'var(--ep-line)', margin: '0 4px' }} />
                    <button style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--ep-bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ep-text-muted)' }}>
                      <I.Clock size={13} />
                    </button>
                    <div style={{ flex: 1 }} />
                    <button className="ep-btn ep-btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>Exportar PDF</button>
                  </div>
                </div>

                {/* Mini quick-actions / streak nudge */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="ep-card" style={{ padding: 14, background: 'linear-gradient(135deg, rgba(249,115,22,0.14), rgba(124,58,237,0.08))', border: '1px solid rgba(249,115,22,0.25)' }}>
                    <div style={{ fontSize: 24, marginBottom: 4 }}>🔥</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ep-text)' }}>Mantenha o streak!</div>
                    <div style={{ fontSize: 11, color: 'var(--ep-text-muted)', marginTop: 3, lineHeight: 1.4 }}>
                      Mais 1 aula hoje garante seu 13º dia consecutivo.
                    </div>
                  </div>
                  <div className="ep-card" style={{ padding: 14 }}>
                    <div className="ep-eyebrow" style={{ marginBottom: 8, fontSize: 10 }}>Avalie esta aula</div>
                    <div style={{ display: 'flex', gap: 4, color: 'var(--ep-gold)' }}>
                      {[0,1,2,3,4].map(i => <I.Star key={i} size={18} fill={i < 4 ? 'currentColor' : 'none'} stroke={i < 4 ? 0 : 1.8} />)}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', marginTop: 8 }}>2.310 avaliações</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: lesson list */}
          <aside style={{
            background: 'var(--ep-bg)', borderLeft: '1px solid var(--ep-line)',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}>
            <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--ep-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <h3 className="ep-h3">Conteúdo do curso</h3>
                <span className="ep-pill" style={{ padding: '2px 8px', fontSize: 11 }}>6 módulos · 84 aulas</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ep-text-muted)', marginBottom: 8 }}>
                <span>Progresso geral</span>
                <span style={{ color: 'var(--ep-text)', fontWeight: 600 }}>64%</span>
              </div>
              <div className="ep-progress"><div className="ep-progress-fill" style={{ width: '64%' }} /></div>
            </div>

            <div style={{ flex: 1, overflow: 'auto', padding: '12px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <I.Chevron size={12} style={{ transform: 'rotate(90deg)' }} />
                  <span style={{ fontWeight: 700, color: 'var(--ep-text)' }}>Módulo 2 · Derivadas</span>
                </div>
                <span style={{ color: 'var(--ep-text-muted)', fontVariantNumeric: 'tabular-nums' }}>4/8</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {lessons.map((l) => (
                  <button key={l.n} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 10px', borderRadius: 8, textAlign: 'left',
                    background: l.active ? 'rgba(59,130,246,0.12)' : 'transparent',
                    border: l.active ? '1px solid rgba(59,130,246,0.35)' : '1px solid transparent',
                  }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                      background: l.done ? 'var(--ep-green)' : 'var(--ep-bg-3)',
                      color: l.done ? 'white' : 'var(--ep-text-dim)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700,
                    }}>
                      {l.done ? <I.Check size={13} stroke={2.5} /> : l.n}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: l.active ? 600 : 500,
                        color: l.active ? 'var(--ep-text)' : l.done ? 'var(--ep-text-muted)' : 'var(--ep-text)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {l.title}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--ep-text-dim)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
                        <I.Clock size={11} /> {l.dur}
                        {l.active && <span style={{ color: '#93C5FD', fontWeight: 600 }}>· assistindo</span>}
                      </div>
                    </div>
                    {l.active && <div style={{ width: 4, height: 32, borderRadius: 2, background: 'var(--ep-blue)' }} />}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 10px 8px', fontSize: 12, marginTop: 8, borderTop: '1px solid var(--ep-line)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ep-text-muted)' }}>
                  <I.Chevron size={12} style={{ transform: 'rotate(0deg)' }} />
                  <span>Módulo 3 · Aplicações</span>
                </div>
                <span style={{ color: 'var(--ep-text-dim)', fontVariantNumeric: 'tabular-nums' }}>0/12</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 10px', fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ep-text-muted)' }}>
                  <I.Chevron size={12} />
                  <span>Módulo 4 · Integrais</span>
                </div>
                <span style={{ color: 'var(--ep-text-dim)', fontVariantNumeric: 'tabular-nums' }}>0/14</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <style>{`
        @keyframes epFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes epBlink { 50% { opacity: 0; } }
      `}</style>
    </div>
  );
};

