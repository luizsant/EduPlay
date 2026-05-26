"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type IconProps = {
  size?: number;
  stroke?: number;
  fill?: string;
  style?: React.CSSProperties;
};

function Icon({
  size = 18,
  stroke = 1.8,
  fill = "none",
  children,
  style,
}: IconProps & { children?: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {children}
    </svg>
  );
}

export const I = {
  Home: (p: IconProps) => (
    <Icon {...p}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </Icon>
  ),
  Book: (p: IconProps) => (
    <Icon {...p}>
      <path d="M4 4h12a3 3 0 013 3v13H7a3 3 0 01-3-3V4z" />
      <path d="M4 17a3 3 0 013-3h12" />
    </Icon>
  ),
  Trophy: (p: IconProps) => (
    <Icon {...p}>
      <path d="M7 4h10v4a5 5 0 01-10 0V4z" />
      <path d="M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" />
      <path d="M9 18h6M12 14v4M10 21h4" />
    </Icon>
  ),
  Medal: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="15" r="5" />
      <path d="M8 3l4 7 4-7M9 3h6" />
    </Icon>
  ),
  User: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
    </Icon>
  ),
  Play: (p: IconProps) => (
    <Icon {...p}>
      <path d="M7 4l13 8-13 8V4z" fill="currentColor" />
    </Icon>
  ),
  Check: (p: IconProps) => (
    <Icon {...p}>
      <path d="M4 12l5 5L20 6" />
    </Icon>
  ),
  Lock: (p: IconProps) => (
    <Icon {...p}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </Icon>
  ),
  Fire: (p: IconProps) => (
    <Icon {...p}>
      <path d="M12 3c2 4 6 5 6 10a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 3 4 4 0-3 0-5 0-7z" />
    </Icon>
  ),
  Search: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5" />
    </Icon>
  ),
  Bell: (p: IconProps) => (
    <Icon {...p}>
      <path d="M6 8a6 6 0 0112 0c0 6 3 8 3 8H3s3-2 3-8" />
      <path d="M10 20a2 2 0 004 0" />
    </Icon>
  ),
  Star: (p: IconProps) => (
    <Icon {...p}>
      <path d="M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
    </Icon>
  ),
  Chevron: (p: IconProps) => (
    <Icon {...p}>
      <path d="M9 6l6 6-6 6" />
    </Icon>
  ),
  Sparkle: (p: IconProps) => (
    <Icon {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
    </Icon>
  ),
  Filter: (p: IconProps) => (
    <Icon {...p}>
      <path d="M3 5h18l-7 9v6l-4-2v-4L3 5z" />
    </Icon>
  ),
  Pause: (p: IconProps) => (
    <Icon {...p}>
      <rect x="6" y="5" width="4" height="14" />
      <rect x="14" y="5" width="4" height="14" />
    </Icon>
  ),
  Volume: (p: IconProps) => (
    <Icon {...p}>
      <path d="M4 9h4l5-4v14l-5-4H4V9zM16 8a5 5 0 010 8M19 5a9 9 0 010 14" />
    </Icon>
  ),
  Maximize: (p: IconProps) => (
    <Icon {...p}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Icon>
  ),
  Caption: (p: IconProps) => (
    <Icon {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 12h3M14 12h3M7 16h3M14 16h3" />
    </Icon>
  ),
  Gear: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2M12 20v2M5 5l1.5 1.5M17.5 17.5L19 19M2 12h2M20 12h2M5 19l1.5-1.5M17.5 6.5L19 5" />
    </Icon>
  ),
  Crown: (p: IconProps) => (
    <Icon {...p}>
      <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8z" />
    </Icon>
  ),
  ArrowUp: (p: IconProps) => (
    <Icon {...p}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </Icon>
  ),
  ArrowDown: (p: IconProps) => (
    <Icon {...p}>
      <path d="M12 5v14M5 12l7 7 7-7" />
    </Icon>
  ),
  Calendar: (p: IconProps) => (
    <Icon {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Icon>
  ),
  Lightning: (p: IconProps) => (
    <Icon {...p}>
      <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" />
    </Icon>
  ),
  Target: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </Icon>
  ),
  Brain: (p: IconProps) => (
    <Icon {...p}>
      <path d="M9 4a3 3 0 00-3 3v1a3 3 0 00-2 5 3 3 0 002 5v1a3 3 0 003 3h6a3 3 0 003-3v-1a3 3 0 002-5 3 3 0 00-2-5V7a3 3 0 00-3-3H9z" />
    </Icon>
  ),
  Compass: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M16 8l-2 6-6 2 2-6 6-2z" />
    </Icon>
  ),
  Note: (p: IconProps) => (
    <Icon {...p}>
      <path d="M5 4h11l4 4v12a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" />
      <path d="M16 4v4h4M8 13h8M8 17h5" />
    </Icon>
  ),
  Bookmark: (p: IconProps) => (
    <Icon {...p}>
      <path d="M6 4h12v17l-6-4-6 4V4z" />
    </Icon>
  ),
  Clock: (p: IconProps) => (
    <Icon {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icon>
  ),
};

export function XPBar({
  level = 12,
  xp = 1240,
  xpForNext = 1800,
}: {
  level?: number;
  xp?: number;
  xpForNext?: number;
}) {
  return (
    <div className="ep-xp">
      <div className="ep-xp-level">{level}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div className="ep-xp-bar">
          <div
            className="ep-xp-bar-fill"
            style={{ width: `${(xp / xpForNext) * 100}%` }}
          />
        </div>
        <span className="ep-xp-text">
          {xp.toLocaleString("pt-BR")} / {xpForNext.toLocaleString("pt-BR")} XP
        </span>
      </div>
    </div>
  );
}

export function Streak({ days = 12 }: { days?: number }) {
  return (
    <div className="ep-streak">
      <span style={{ fontSize: 14 }}>🔥</span>
      <span>{days} dias</span>
    </div>
  );
}

type SidebarItem = {
  id: string;
  label: string;
  icon: (p: IconProps) => ReactNode;
  href: string;
};

export function Sidebar({
  active = "home",
  collapsed = false,
}: {
  active?: string;
  collapsed?: boolean;
}) {
  const items: SidebarItem[] = [
    { id: "home", label: "Início", icon: I.Home, href: "/dashboard" },
    { id: "courses", label: "Meus Cursos", icon: I.Book, href: "/player" },
    { id: "ranking", label: "Ranking", icon: I.Trophy, href: "/ranking" },
    {
      id: "achievements",
      label: "Conquistas",
      icon: I.Medal,
      href: "/achievements",
    },
    { id: "profile", label: "Perfil", icon: I.User, href: "/dashboard" },
  ];
  const width = collapsed ? 72 : 240;

  return (
    <aside
      style={{
        width,
        flexShrink: 0,
        height: "100%",
        background: "var(--ep-bg)",
        borderRight: "1px solid var(--ep-line)",
        display: "flex",
        flexDirection: "column",
        padding: "18px 12px",
        transition: "width .2s",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          padding: "4px 8px 18px",
        }}
      >
        <Link href="/" className="ep-logo">
          <div className="ep-logo-mark">
            <svg viewBox="0 0 24 24">
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
          </div>
          {!collapsed && <span>EduPlay</span>}
        </Link>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {items.map((item) => {
          const isActive = item.id === active;
          const IconComp = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`ep-nav-item ${isActive ? "ep-nav-item-active" : ""}`}
              style={{
                padding: collapsed ? "11px 0" : "11px 12px",
                justifyContent: collapsed ? "center" : "flex-start",
              }}
            >
              <IconComp size={18} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      {!collapsed && (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "var(--ep-bg-2)",
            border: "1px solid var(--ep-line)",
            marginBottom: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <I.Sparkle size={14} style={{ color: "var(--ep-purple)" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--ep-text)" }}>
              Plano Pro
            </span>
          </div>
          <div
            style={{
              fontSize: 11,
              color: "var(--ep-text-muted)",
              lineHeight: 1.4,
              marginBottom: 10,
            }}
          >
            Desbloqueie certificados e cursos premium.
          </div>
          <button
            className="ep-btn ep-btn-purple"
            style={{
              width: "100%",
              justifyContent: "center",
              padding: "7px 12px",
              fontSize: 12,
            }}
          >
            Fazer upgrade
          </button>
        </div>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 10px",
          borderRadius: 10,
        }}
      >
        <div className="ep-avatar ep-avatar-blue" style={{ width: 32, height: 32 }}>
          RA
        </div>
        {!collapsed && (
          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Rafael Antunes
            </div>
            <div style={{ fontSize: 11, color: "var(--ep-text-dim)" }}>
              Nível 12 · 1.240 XP
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export function TopBar({
  title,
  subtitle,
  search = true,
}: {
  title: string;
  subtitle?: string;
  search?: boolean;
}) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "18px 28px",
        borderBottom: "1px solid var(--ep-line)",
        background: "var(--ep-bg-1)",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="ep-h2" style={{ fontSize: 20 }}>
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 13,
              color: "var(--ep-text-muted)",
              marginTop: 2,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      {search && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 10,
            background: "var(--ep-bg-2)",
            border: "1px solid var(--ep-line)",
            width: 280,
          }}
        >
          <I.Search size={16} style={{ color: "var(--ep-text-dim)" }} />
          <input
            placeholder="Buscar cursos, professores..."
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--ep-text)",
              fontSize: 13,
              width: "100%",
            }}
          />
        </div>
      )}

      <Streak days={12} />
      <XPBar level={12} xp={1240} xpForNext={1800} />

      <button
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--ep-bg-2)",
          border: "1px solid var(--ep-line)",
          position: "relative",
        }}
      >
        <I.Bell size={17} style={{ color: "var(--ep-text-muted)" }} />
        <span
          style={{
            position: "absolute",
            top: 8,
            right: 9,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "var(--ep-purple)",
            boxShadow: "0 0 0 2px var(--ep-bg-2)",
          }}
        />
      </button>
    </header>
  );
}

export function AchievementToast({
  title = "Maratonista",
  sub = "7 dias seguidos de estudo!",
  style,
}: {
  title?: string;
  sub?: string;
  style?: CSSProperties;
}) {
  return (
    <div className="ep-toast" style={style}>
      <div className="ep-toast-icon">
        <I.Medal size={20} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            opacity: 0.85,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          Conquista desbloqueada
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>{title}</div>
        <div style={{ fontSize: 12, opacity: 0.85, marginTop: 1 }}>{sub}</div>
      </div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          padding: "3px 8px",
          borderRadius: 6,
          background: "rgba(255,255,255,0.2)",
        }}
      >
        +50 XP
      </div>
    </div>
  );
}

const thumbTones: Record<string, string> = {
  blue: "linear-gradient(135deg, #1E2A4A 0%, #2A1E4E 100%)",
  purple: "linear-gradient(135deg, #2D1B4E 0%, #1B2A5C 100%)",
  teal: "linear-gradient(135deg, #163A3F 0%, #1F2A5C 100%)",
  rose: "linear-gradient(135deg, #3F1639 0%, #2A1B4E 100%)",
  amber: "linear-gradient(135deg, #3F2A16 0%, #2A1E4E 100%)",
  green: "linear-gradient(135deg, #163F2A 0%, #1E2A4A 100%)",
};

export function CourseCard({
  title,
  prof,
  progress,
  tag,
  duration,
  thumbTone = "blue",
}: {
  title: string;
  prof: string;
  progress?: number;
  tag: string;
  duration?: string;
  thumbTone?: string;
}) {
  return (
    <Link href="/player" className="ep-card ep-card-hover" style={{ cursor: "pointer" }}>
      <div
        className="ep-thumb"
        style={{
          borderRadius: 0,
          background: `repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 12px, rgba(255,255,255,0) 12px 24px), ${thumbTones[thumbTone] ?? thumbTones.blue}`,
        }}
      >
        {duration && <div className="ep-thumb-duration">{duration}</div>}
        <span className="ep-thumb-tag">{tag}</span>
        <div className="ep-thumb-play">
          <svg viewBox="0 0 24 24">
            <path d="M7 4l13 8-13 8V4z" />
          </svg>
        </div>
      </div>
      <div style={{ padding: "14px 16px 16px" }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.3,
            color: "var(--ep-text)",
            marginBottom: 4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 12, color: "var(--ep-text-muted)", marginBottom: 12 }}>
          {prof}
        </div>
        {progress !== undefined && (
          <>
            <div className="ep-progress" style={{ marginBottom: 6 }}>
              <div className="ep-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 11,
                color: "var(--ep-text-dim)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <span>{progress}% concluído</span>
              <span>{Math.round(progress / 10)}/10 aulas</span>
            </div>
          </>
        )}
      </div>
    </Link>
  );
}
