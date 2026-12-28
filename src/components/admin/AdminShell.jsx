'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ExternalLink, LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import Icon from '../Icon';
import { LogoMark } from '../ui';
import { NAV } from './lists';

const isActive = (path, it) => (it.exact ? path === it.href : path === it.href || path.startsWith(`${it.href}/`));
const groupOf = (path) => NAV.find((g) => g.items?.some((it) => isActive(path, it)))?.label;

// Full-width admin frame. The sidebar shrinks to icons on a computer (remembered in a cookie,
// so it loads in the right state) and slides in from the left on a phone.
export default function AdminShell({ name, startCollapsed, children }) {
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(startCollapsed);
  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState(() => [groupOf(path)].filter(Boolean));

  useEffect(() => {
    setDrawer(false);
    const g = groupOf(path);
    if (g) setOpen((o) => (o.includes(g) ? o : [...o, g]));
  }, [path]);
  useEffect(() => {
    if (!drawer) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer]);

  const collapse = (v) => {
    setCollapsed(v);
    document.cookie = `admin_nav=${v ? 'small' : 'full'}; path=/admin; max-age=31536000; samesite=lax`;
  };
  const toggleGroup = (label) => {
    if (collapsed && !drawer) { collapse(false); setOpen((o) => (o.includes(label) ? o : [...o, label])); return; }
    setOpen((o) => (o.includes(label) ? o.filter((x) => x !== label) : [...o, label]));
  };
  const link = (it, icon) => (
    <Link key={it.href} href={it.href} title={it.label} className={isActive(path, it) ? 'is-active' : ''} aria-current={isActive(path, it) ? 'page' : undefined}>
      {icon && <Icon name={icon} size={18} />}<span className="nav-text">{it.label}</span>
    </Link>
  );

  return (
    <div className={`admin-shell${collapsed ? ' is-collapsed' : ''}${drawer ? ' is-drawer-open' : ''}`}>
      <div className="admin-mobile-bar">
        <button type="button" className="admin-icon-btn" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer}><Menu size={18} /></button>
        <LogoMark /><strong>BuildSoftTech admin</strong>
      </div>
      <div className="admin-backdrop" onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className="admin-side">
        <div className="admin-side-head">
          <LogoMark />
          <div className="nav-text"><strong>BuildSoftTech</strong><small>Admin</small></div>
          <button type="button" className="admin-icon-btn nav-close" onClick={() => setDrawer(false)} aria-label="Close menu"><X size={16} /></button>
        </div>
        <nav aria-label="Admin">
          {NAV.map((it) => {
            if (!it.items) return link(it, it.icon);
            const isOpen = open.includes(it.label);
            return (
              <div key={it.label} className="nav-group">
                <button type="button" title={it.label} aria-expanded={isOpen} className={groupOf(path) === it.label ? 'has-active' : ''} onClick={() => toggleGroup(it.label)}>
                  <Icon name={it.icon} size={18} /><span className="nav-text">{it.label}</span><ChevronDown size={15} className="nav-chevron" />
                </button>
                {isOpen && <div className="nav-items">{it.items.map((sub) => link(sub))}</div>}
              </div>
            );
          })}
        </nav>
        <div className="admin-side-foot">
          <small className="nav-text">Signed in as {name}</small>
          <a href="/" target="_blank" rel="noreferrer" title="View website"><ExternalLink size={17} /><span className="nav-text">View website</span></a>
          <form action="/auth/signout" method="post"><button type="submit" title="Sign out"><LogOut size={17} /><span className="nav-text">Sign out</span></button></form>
          <button type="button" className="nav-collapse" onClick={() => collapse(!collapsed)} title={collapsed ? 'Expand menu' : 'Collapse menu'}>
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}<span className="nav-text">Collapse menu</span>
          </button>
        </div>
      </aside>
      <section className="admin-main">{children}</section>
    </div>
  );
}
