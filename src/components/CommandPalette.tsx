'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  FolderGit2,
  FileText,
  Download,
  Github,
  Linkedin,
  MessageCircle,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Compass,
  Printer,
} from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO, PROJECTS } from '@/data/portfolioData';
import { useSound } from '@/components/SoundSystem';

interface CommandItem {
  id: string;
  group: 'SECTIONS' | 'PROJECTS' | 'ACTIONS';
  label: string;
  subtitle: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { isMuted, toggleMute, playClick, playHover } = useSound();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => {
          const next = !prev;
          if (next) setQuery('');
          return next;
        });
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    const onOpenEvent = () => {
      setQuery('');
      setSelectedIdx(0);
      setIsOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('portfolio:open-command-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('portfolio:open-command-palette', onOpenEvent);
    };
  }, [isOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = NAV_LINKS.map((link) => ({
      id: `section-${link.href}`,
      group: 'SECTIONS',
      label: `Jump to ${link.label}`,
      subtitle: link.href,
      keywords: `section nav ${link.label} ${link.href}`,
      icon: <Compass className="w-4 h-4 text-red-primary" />,
      run: () => {
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('portfolio:section-wipe'));
        const el = document.querySelector(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectItems: CommandItem[] = PROJECTS.map((proj) => ({
      id: `project-${proj.id}`,
      group: 'PROJECTS',
      label: `${proj.number}. ${proj.title}`,
      subtitle: `${proj.category} • ${proj.technologies.slice(0, 3).join(', ')}`,
      keywords: `project ${proj.title} ${proj.category} ${proj.technologies.join(' ')}`,
      icon: <FolderGit2 className="w-4 h-4 text-red-primary" />,
      run: () => {
        setIsOpen(false);
        window.dispatchEvent(new CustomEvent('portfolio:section-wipe'));
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        window.dispatchEvent(new CustomEvent('portfolio:open-project', { detail: proj.id }));
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-preview-cv',
        group: 'ACTIONS',
        label: 'Preview Curriculum Vitae (In-Page)',
        subtitle: 'Open interactive CV & PDF viewer modal',
        keywords: 'resume cv preview view read',
        icon: <FileText className="w-4 h-4 text-red-primary" />,
        run: () => {
          setIsOpen(false);
          window.dispatchEvent(new CustomEvent('portfolio:open-resume'));
        },
      },
      {
        id: 'action-print-cv',
        group: 'ACTIONS',
        label: 'Open Printable Resume (/resume)',
        subtitle: 'Clean print & save-as-PDF resume page',
        keywords: 'resume print pdf page route',
        icon: <Printer className="w-4 h-4 text-red-primary" />,
        run: () => {
          setIsOpen(false);
          window.open('/resume', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-download-pdf',
        group: 'ACTIONS',
        label: 'Download Resume PDF',
        subtitle: 'Aditya_Moitra_Resume.pdf (30.9 KB)',
        keywords: 'download resume pdf file',
        icon: <Download className="w-4 h-4 text-red-primary" />,
        run: () => {
          setIsOpen(false);
          const a = document.createElement('a');
          a.href = PERSONAL_INFO.resumePath;
          a.download = 'Aditya_Moitra_Resume.pdf';
          a.click();
        },
      },
      {
        id: 'action-whatsapp',
        group: 'ACTIONS',
        label: 'Message on WhatsApp',
        subtitle: PERSONAL_INFO.phone,
        keywords: 'whatsapp chat message phone contact',
        icon: <MessageCircle className="w-4 h-4 text-emerald-400" />,
        run: () => {
          setIsOpen(false);
          window.open(PERSONAL_INFO.whatsapp, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-copy-email',
        group: 'ACTIONS',
        label: copiedId === 'email' ? 'Copied Email to Clipboard!' : 'Copy Email Address',
        subtitle: PERSONAL_INFO.email,
        keywords: 'copy email mail gmail contact',
        icon:
          copiedId === 'email' ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <Copy className="w-4 h-4 text-red-primary" />
          ),
        run: () => {
          navigator.clipboard.writeText(PERSONAL_INFO.email);
          setCopiedId('email');
          setTimeout(() => setCopiedId(null), 1800);
        },
      },
      {
        id: 'action-github',
        group: 'ACTIONS',
        label: 'Open GitHub Profile',
        subtitle: 'github.com/adityam86',
        keywords: 'github code repositories',
        icon: <Github className="w-4 h-4 text-red-primary" />,
        run: () => {
          setIsOpen(false);
          window.open(PERSONAL_INFO.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-linkedin',
        group: 'ACTIONS',
        label: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/aditya-moitra',
        keywords: 'linkedin profile social network',
        icon: <Linkedin className="w-4 h-4 text-red-primary" />,
        run: () => {
          setIsOpen(false);
          window.open(PERSONAL_INFO.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-audio',
        group: 'ACTIONS',
        label: isMuted ? 'Enable Interactive Sound Effects' : 'Mute Interactive Sound Effects',
        subtitle: `Current status: ${isMuted ? 'AUDIO OFF' : 'AUDIO ON'}`,
        keywords: 'sound audio mute unmute effects',
        icon: isMuted ? (
          <VolumeX className="w-4 h-4 text-zinc-400" />
        ) : (
          <Volume2 className="w-4 h-4 text-red-primary" />
        ),
        run: () => {
          toggleMute();
        },
      },
    ];

    return [...actionItems, ...projectItems, ...sectionItems];
  }, [copiedId, isMuted, toggleMute]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      playClick();
      filtered[selectedIdx].run();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -10 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          className="relative z-10 w-full max-w-xl bg-[#0B0B0E] border border-white/20 shadow-[0_20px_70px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          {/* Search Input Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-zinc-950">
            <Search className="w-4 h-4 text-red-primary shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Jump to section, project, CV preview, or quick action..."
              className="flex-1 bg-transparent text-sm font-mono text-white placeholder-zinc-500 focus:outline-none"
            />
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-zinc-400 hover:text-white"
              aria-label="Close command palette"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Command List */}
          <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="py-10 text-center text-xs font-mono text-zinc-500">
                No matching sections, projects, or actions found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    onMouseEnter={() => {
                      setSelectedIdx(idx);
                      playHover();
                    }}
                    onClick={() => {
                      playClick();
                      item.run();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors border ${
                      isSelected
                        ? 'bg-red-primary/15 border-red-primary text-white'
                        : 'border-transparent text-zinc-300 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-1.5 bg-zinc-900 border border-white/10 shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-mono font-bold truncate">
                          {item.label}
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 truncate">
                          {item.group} &bull; {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-red-primary' : 'text-zinc-600'
                      }`}
                    />
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Hints */}
          <div className="px-4 py-2 border-t border-white/10 bg-zinc-950 flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
            <span>&uarr;&darr; Navigate &bull; Enter Open</span>
            <span>ESC Close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
