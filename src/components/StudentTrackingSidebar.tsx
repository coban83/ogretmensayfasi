import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  Link2,
  Pencil,
  Plus,
  Search,
  UserPlus,
  X,
  XCircle,
} from 'lucide-react';
import { normalizeExternalUrl } from '../data/teacherData';
import { Student, TrackingStatus } from '../types/teacher';

interface StudentTrackingSidebarProps {
  students: Student[];
  selectedStudentId: string;
  onSelectStudent: (id: string) => void;
  trackingUrl: string;
  onSaveTrackingUrl: (url: string) => void;
  gameUrl: string;
  onSaveGameUrl: (url: string) => void;
  onAddStudent: (student: { fullName: string; className: string; studentNumber: string }) => void;
}

type StatusFilter = 'all' | 'attention' | 'regular';

const STATUS_META: Record<
  TrackingStatus,
  { label: string; textClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  regular: {
    label: 'Düzenli',
    textClass: 'text-emerald-700',
    Icon: CheckCircle2,
  },
  attention: {
    label: 'Yakın Takip',
    textClass: 'text-amber-700',
    Icon: AlertTriangle,
  },
  absent: {
    label: 'Devamsız',
    textClass: 'text-red-700',
    Icon: XCircle,
  },
};

export function StudentTrackingSidebar({
  students,
  selectedStudentId,
  onSelectStudent,
  trackingUrl,
  onSaveTrackingUrl,
  gameUrl,
  onSaveGameUrl,
  onAddStudent,
}: StudentTrackingSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const validUrl = normalizeExternalUrl(trackingUrl);
  const [isEditingLink, setIsEditingLink] = useState(false);
  const [draftUrl, setDraftUrl] = useState(trackingUrl);
  const [linkError, setLinkError] = useState<string | null>(null);
  const [linkPromptHint, setLinkPromptHint] = useState(false);
  const urlInputRef = useRef<HTMLInputElement>(null);

  const validGameUrl = normalizeExternalUrl(gameUrl);
  const [isEditingGameLink, setIsEditingGameLink] = useState(false);
  const [draftGameUrl, setDraftGameUrl] = useState(gameUrl);
  const [gameLinkError, setGameLinkError] = useState<string | null>(null);
  const [gamePromptHint, setGamePromptHint] = useState(false);
  const gameInputRef = useRef<HTMLInputElement>(null);

  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [newName, setNewName] = useState('');
  const [newClass, setNewClass] = useState('9-A');
  const [newNumber, setNewNumber] = useState('');

  const attentionCount = students.filter(
    (s) => s.trackingStatus === 'attention' || s.trackingStatus === 'absent'
  ).length;

  const filteredStudents = students.filter((student) => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    const matchesSearch =
      !q ||
      student.fullName.toLocaleLowerCase('tr-TR').includes(q) ||
      student.studentNumber.includes(q) ||
      student.className.toLocaleLowerCase('tr-TR').includes(q);

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'attention'
          ? student.trackingStatus === 'attention' || student.trackingStatus === 'absent'
          : student.trackingStatus === 'regular';

    return matchesSearch && matchesStatus;
  });

  const handleEmptyLinkClick = () => {
    setIsEditingLink(true);
    setLinkPromptHint(true);
    setTimeout(() => {
      urlInputRef.current?.focus();
    }, 30);
  };

  const handleSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      onSaveTrackingUrl('');
      setLinkError(null);
      setLinkPromptHint(false);
      setIsEditingLink(false);
      return;
    }

    const normalized = normalizeExternalUrl(trimmed);
    if (!normalized) {
      setLinkError('Geçerli bir bağlantı girin (ör. https://ornek.edu.tr)');
      return;
    }

    onSaveTrackingUrl(normalized);
    setDraftUrl(normalized);
    setLinkError(null);
    setLinkPromptHint(false);
    setIsEditingLink(false);
  };

  const handleEmptyGameLinkClick = () => {
    setIsEditingGameLink(true);
    setGamePromptHint(true);
    setTimeout(() => {
      gameInputRef.current?.focus();
    }, 30);
  };

  const handleSaveGameLink = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftGameUrl.trim();
    if (!trimmed) {
      onSaveGameUrl('');
      setGameLinkError(null);
      setGamePromptHint(false);
      setIsEditingGameLink(false);
      return;
    }

    const normalized = normalizeExternalUrl(trimmed);
    if (!normalized) {
      setGameLinkError('Geçerli bir bağlantı girin (ör. https://oyun-linki.com)');
      return;
    }

    onSaveGameUrl(normalized);
    setDraftGameUrl(normalized);
    setGameLinkError(null);
    setGamePromptHint(false);
    setIsEditingGameLink(false);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newNumber.trim()) {
      return;
    }
    onAddStudent({
      fullName: newName.trim(),
      className: newClass,
      studentNumber: newNumber.trim(),
    });
    setNewName('');
    setNewNumber('');
    setIsAddingStudent(false);
  };

  const displayHost = validUrl ? new URL(validUrl).hostname.replace(/^www\./, '') : null;
  const displayGameHost = validGameUrl
    ? new URL(validGameUrl).hostname.replace(/^www\./, '')
    : null;

  return (
    <aside
      aria-label="Öğrenci Takip Paneli"
      className="w-full lg:w-[328px] xl:w-[348px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col"
    >
      {/* Sol Panel Üst Başlık */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Öğrenci Takip
          </h2>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {students.length} öğrenci · {attentionCount} takip
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
          Harici takip bağlantısına tek tıkla geçin veya listeden öğrenci seçin.
        </p>

        {/* Birincil Öğrenci Takip Bağlantı Butonu */}
        <div className="mt-4 space-y-2.5">
          {validUrl ? (
            <a
              href={validUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap"
            >
              <span>Öğrenci Takip Bağlantısını Aç</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={handleEmptyLinkClick}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 whitespace-nowrap cursor-pointer"
            >
              <span>Öğrenci Takip Bağlantısını Aç</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          )}

          {/* Takip Bağlantısı Durumu ve Düzenleme */}
          {!isEditingLink && (
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="truncate font-mono text-[11px]">
                  {displayHost ?? 'Bağlantı henüz eklenmedi'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setDraftUrl(trackingUrl);
                  setLinkError(null);
                  setIsEditingLink(true);
                }}
                className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pencil className="w-3 h-3" aria-hidden="true" />
                <span>{validUrl ? 'Değiştir' : 'Link Ekle'}</span>
              </button>
            </div>
          )}

          {/* Takip Bağlantısı URL Giriş Formu */}
          {isEditingLink && (
            <form onSubmit={handleSaveLink} className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="tracking-link-input"
                  className="text-xs font-medium text-slate-700"
                >
                  Takip Bağlantısı (URL)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingLink(false);
                    setLinkError(null);
                    setLinkPromptHint(false);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Kapat
                </button>
              </div>

              {linkPromptHint && !validUrl && (
                <p className="text-xs text-amber-700">
                  Açılacak takip bağlantısını aşağıya yapıştırıp kaydedin.
                </p>
              )}

              <div className="flex items-center gap-2">
                <input
                  ref={urlInputRef}
                  id="tracking-link-input"
                  type="text"
                  value={draftUrl}
                  onChange={(e) => {
                    setDraftUrl(e.target.value);
                    if (linkError) setLinkError(null);
                  }}
                  placeholder="https://takip-sayfasi.com"
                  className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Kaydet
                </button>
              </div>

              {linkError && <p className="text-xs text-red-700">{linkError}</p>}
            </form>
          )}

          {/* Oyun Butonu */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            {validGameUrl ? (
              <a
                href={validGameUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Oyun</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleEmptyGameLinkClick}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 whitespace-nowrap cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Oyun</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </button>
            )}

            {!isEditingGameLink && (
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                  <Link2 className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                  <span className="truncate font-mono text-[11px]">
                    {displayGameHost ?? 'Oyun linki henüz eklenmedi'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDraftGameUrl(gameUrl);
                    setGameLinkError(null);
                    setIsEditingGameLink(true);
                  }}
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-950 font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Pencil className="w-3 h-3" aria-hidden="true" />
                  <span>{validGameUrl ? 'Değiştir' : 'Link Ekle'}</span>
                </button>
              </div>
            )}

            {isEditingGameLink && (
              <form onSubmit={handleSaveGameLink} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="game-link-input"
                    className="text-xs font-medium text-slate-700"
                  >
                    Oyun Bağlantısı (URL)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingGameLink(false);
                      setGameLinkError(null);
                      setGamePromptHint(false);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Kapat
                  </button>
                </div>

                {gamePromptHint && !validGameUrl && (
                  <p className="text-xs text-amber-700">
                    Oyun bağlantısını aşağıya yapıştırıp kaydedebilirsiniz.
                  </p>
                )}

                <div className="flex items-center gap-2">
                  <input
                    ref={gameInputRef}
                    id="game-link-input"
                    type="text"
                    value={draftGameUrl}
                    onChange={(e) => {
                      setDraftGameUrl(e.target.value);
                      if (gameLinkError) setGameLinkError(null);
                    }}
                    placeholder="https://oyun-linki.com"
                    className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    Kaydet
                  </button>
                </div>

                {gameLinkError && (
                  <p className="text-xs text-red-700">{gameLinkError}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Öğrenci Arama ve Durum Filtresi */}
      <div className="p-4 border-b border-slate-200 space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Öğrenci adı, no veya sınıf ara..."
            aria-label="Öğrenci ara"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Öğrenci takip durumu filtresi"
          className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tümü
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('attention')}
            className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              statusFilter === 'attention'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Yakın Takip
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('regular')}
            className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              statusFilter === 'regular'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Düzenli
          </button>
        </div>
      </div>

      {/* Öğrenci Takip Listesi */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[420px] lg:max-h-none">
        {filteredStudents.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-sm font-medium text-slate-700">Öğrenci bulunamadı</p>
            <p className="mt-1 text-xs text-slate-500">
              Arama kriterini temizleyerek tüm listeyi görebilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className="mt-3 px-3 py-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 border border-slate-200 rounded-lg cursor-pointer"
            >
              Filtreyi Sıfırla
            </button>
          </div>
        ) : (
          filteredStudents.map((student) => {
            const isSelected = student.id === selectedStudentId;
            const statusInfo = STATUS_META[student.trackingStatus];
            const StatusIcon = statusInfo.Icon;

            return (
              <button
                key={student.id}
                type="button"
                onClick={() => onSelectStudent(student.id)}
                className={`w-full text-left px-4 py-3.5 transition-colors duration-150 flex items-start justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50/70'
                    : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm font-medium truncate ${
                        isSelected ? 'text-blue-950' : 'text-slate-900'
                      }`}
                    >
                      {student.fullName}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                    <span className="font-mono">{student.studentNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{student.className}</span>
                    <span aria-hidden="true">·</span>
                    <span>%{student.attendanceRate} devam</span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-end gap-1">
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap ${statusInfo.textClass}`}
                  >
                    <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{statusInfo.label}</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                    Ort. {student.averageScore}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Alt Kısım: Hızlı Öğrenci Ekleme */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/60">
        {isAddingStudent ? (
          <form onSubmit={handleCreateStudent} className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800">
                Yeni Öğrenci Kaydı
              </span>
              <button
                type="button"
                onClick={() => setIsAddingStudent(false)}
                aria-label="Formu kapat"
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Ad Soyad"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-blue-700 focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={newNumber}
                onChange={(e) => setNewNumber(e.target.value)}
                placeholder="Okul No (ör. 1205)"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 font-mono focus:border-blue-700 focus:outline-none"
              />
              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
                aria-label="Sınıf seçin"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-blue-700 focus:outline-none"
              >
                <option value="9-A">9-A</option>
                <option value="9-B">9-B</option>
                <option value="10-A">10-A</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Listeye Ekle</span>
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setIsAddingStudent(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <UserPlus className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>Yeni Öğrenci Ekle</span>
          </button>
        )}
      </div>
    </aside>
  );
}
