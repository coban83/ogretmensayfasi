import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  Plus,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import {
  HomeworkStatus,
  LessonSlot,
  Student,
  TeacherTask,
  TrackingStatus,
  WorkspaceTab,
} from '../types/teacher';

interface TeacherWorkspaceProps {
  students: Student[];
  selectedStudent: Student | null;
  onSelectStudent: (id: string) => void;
  activeTab: WorkspaceTab;
  onChangeTab: (tab: WorkspaceTab) => void;
  classFilter: string;
  onChangeClassFilter: (cls: string) => void;
  onUpdateStudent: (id: string, patch: Partial<Student>) => void;
  onAddGrade: (studentId: string, title: string, score: number) => void;
  schedule: LessonSlot[];
  tasks: TeacherTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string, dueLabel: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const HOMEWORK_LABELS: Record<HomeworkStatus, { label: string; color: string }> = {
  submitted: { label: 'Teslim Edildi', color: 'text-emerald-700' },
  pending: { label: 'Bekliyor', color: 'text-amber-700' },
  missing: { label: 'Eksik', color: 'text-red-700' },
};

const TRACKING_LABELS: Record<
  TrackingStatus,
  { label: string; color: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  regular: { label: 'Düzenli', color: 'text-emerald-700', Icon: CheckCircle2 },
  attention: { label: 'Yakın Takip', color: 'text-amber-700', Icon: AlertTriangle },
  absent: { label: 'Devamsız', color: 'text-red-700', Icon: XCircle },
};

export function TeacherWorkspace({
  students,
  selectedStudent,
  onSelectStudent,
  activeTab,
  onChangeTab,
  classFilter,
  onChangeClassFilter,
  onUpdateStudent,
  onAddGrade,
  schedule,
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: TeacherWorkspaceProps) {
  const [noteDraft, setNoteDraft] = useState(selectedStudent?.teacherNote ?? '');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const [gradeTitle, setGradeTitle] = useState('');
  const [gradeScore, setGradeScore] = useState('');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDue, setNewTaskDue] = useState('Bugün');

  useEffect(() => {
    setNoteDraft(selectedStudent?.teacherNote ?? '');
    setNoteSavedFeedback(false);
  }, [selectedStudent?.id, selectedStudent?.teacherNote]);

  const classFilteredStudents =
    classFilter === 'Tümü'
      ? students
      : students.filter((s) => s.className === classFilter);

  const totalCount = classFilteredStudents.length;
  const avgAttendance =
    totalCount > 0
      ? (
          classFilteredStudents.reduce((acc, s) => acc + s.attendanceRate, 0) /
          totalCount
        ).toFixed(1)
      : '0.0';
  const avgScore =
    totalCount > 0
      ? (
          classFilteredStudents.reduce((acc, s) => acc + s.averageScore, 0) /
          totalCount
        ).toFixed(1)
      : '0.0';
  const submittedCount = classFilteredStudents.filter(
    (s) => s.homeworkStatus === 'submitted'
  ).length;
  const attentionCount = classFilteredStudents.filter(
    (s) => s.trackingStatus === 'attention' || s.trackingStatus === 'absent'
  ).length;

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    onUpdateStudent(selectedStudent.id, { teacherNote: noteDraft.trim() });
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 2000);
  };

  const handleSubmitGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    const numeric = Number(gradeScore);
    if (!gradeTitle.trim() || Number.isNaN(numeric) || numeric < 0 || numeric > 100) {
      return;
    }
    onAddGrade(selectedStudent.id, gradeTitle.trim(), Math.round(numeric));
    setGradeTitle('');
    setGradeScore('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle.trim(), newTaskDue.trim() || 'Bugün');
    setNewTaskTitle('');
    setNewTaskDue('Bugün');
  };

  const availableClasses = ['Tümü', '9-A', '9-B', '10-A'];

  return (
    <main className="flex-1 min-w-0 p-5 sm:p-7 lg:p-8 space-y-6">
      {/* Sayfa Başlığı ve Sınıf Filtresi */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900">
            Sınıf ve Ders Yönetimi
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Matematik & Geometri Zümresi · 2026–2027 Güz Dönemi
          </p>
        </div>

        <div
          role="group"
          aria-label="Sınıf seçimi"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto"
        >
          {availableClasses.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => onChangeClassFilter(cls)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                classFilter === cls
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Sütunlu Özet Metrik Şeridi */}
      <section
        aria-label="Sınıf özet verileri"
        className="bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-slate-200"
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Kayıtlı Öğrenci</span>
            <Users className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {totalCount}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {attentionCount} yakın takip gereken
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Devam Ortalaması</span>
            <Clock className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            %{avgAttendance}
          </p>
          <p className="mt-1 text-xs text-slate-500">Dönem başından beri</p>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Sınav Ortalaması</span>
            <BookOpen className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {avgScore}
          </p>
          <p className="mt-1 text-xs text-slate-500">100 puan üzerinden</p>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Ödev Teslimi</span>
            <FileCheck2 className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {submittedCount}/{totalCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Son haftalık çalışma</p>
        </div>
      </section>

      {/* Çalışma Alanı Sekmeleri */}
      <div className="border-b border-slate-200 flex items-center gap-6 overflow-x-auto">
        <button
          type="button"
          onClick={() => onChangeTab('roster')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'roster'
              ? 'border-blue-700 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Sınıf Listesi
        </button>
        <button
          type="button"
          onClick={() => onChangeTab('detail')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'detail'
              ? 'border-blue-700 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Seçili Öğrenci Detayı
        </button>
        <button
          type="button"
          onClick={() => onChangeTab('schedule')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'schedule'
              ? 'border-blue-700 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Ders Programı ve Görevler
        </button>
      </div>

      {/* Sekme 1: Yüksek Yoğunluklu Sınıf Tablosu */}
      {activeTab === 'roster' && (
        <section
          aria-label="Sınıf öğrenci tablosu"
          className="bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-4 whitespace-nowrap">No</th>
                  <th className="py-3 px-4 whitespace-nowrap">Öğrenci Adı</th>
                  <th className="py-3 px-4 whitespace-nowrap">Sınıf</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Devam</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">Not Ort.</th>
                  <th className="py-3 px-4 whitespace-nowrap">Ödev</th>
                  <th className="py-3 px-4 whitespace-nowrap">Takip Durumu</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {classFilteredStudents.map((student) => {
                  const isSelected = student.id === selectedStudent?.id;
                  const hw = HOMEWORK_LABELS[student.homeworkStatus];
                  const trk = TRACKING_LABELS[student.trackingStatus];
                  const TrkIcon = trk.Icon;

                  return (
                    <tr
                      key={student.id}
                      className={`transition-colors ${
                        isSelected ? 'bg-blue-50/50' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-2.5 px-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {student.studentNumber}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                        {student.fullName}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600 whitespace-nowrap">
                        {student.className}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        %{student.attendanceRate}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs font-medium text-slate-900 tabular-nums whitespace-nowrap">
                        {student.averageScore}
                      </td>
                      <td className={`py-2.5 px-4 text-xs font-medium whitespace-nowrap ${hw.color}`}>
                        {hw.label}
                      </td>
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${trk.color}`}
                        >
                          <TrkIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{trk.label}</span>
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectStudent(student.id);
                            onChangeTab('detail');
                          }}
                          className="text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer"
                        >
                          İncele
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Sekme 2: Seçili Öğrenci Detayı ve Öğretmen Notları */}
      {activeTab === 'detail' && selectedStudent && (
        <section
          aria-label="Seçili öğrenci detayları"
          className="grid grid-cols-1 xl:grid-cols-12 gap-6"
        >
          {/* Sol/Ana Detay Bölümü */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  {selectedStudent.fullName}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span>Okul No: {selectedStudent.studentNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>Sınıf: {selectedStudent.className}</span>
                  <span aria-hidden="true">·</span>
                  <span>Son Görülme: {selectedStudent.lastActivity}</span>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs text-slate-500">Genel Ortalama</span>
                <p className="text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                  {selectedStudent.averageScore}
                </p>
              </div>
            </div>

            {/* Takip Durumu ve Ödev Kontrolü */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block text-xs font-medium text-slate-700 mb-2">
                  Takip Durumu
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['regular', 'attention', 'absent'] as TrackingStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() =>
                        onUpdateStudent(selectedStudent.id, { trackingStatus: status })
                      }
                      className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        selectedStudent.trackingStatus === status
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {TRACKING_LABELS[status].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-slate-700 mb-2">
                  Ödev Teslim Durumu
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['submitted', 'pending', 'missing'] as HomeworkStatus[]).map((hwStatus) => (
                    <button
                      key={hwStatus}
                      type="button"
                      onClick={() =>
                        onUpdateStudent(selectedStudent.id, { homeworkStatus: hwStatus })
                      }
                      className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        selectedStudent.homeworkStatus === hwStatus
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {HOMEWORK_LABELS[hwStatus].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Devam Oranı Hızlı Güncelleme */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-100">
              <div>
                <span className="text-xs font-medium text-slate-700">
                  Dönem İçi Devam Oranı
                </span>
                <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  %{selectedStudent.attendanceRate}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStudent(selectedStudent.id, {
                      attendanceRate: Math.max(0, selectedStudent.attendanceRate - 2),
                      lastActivity: 'Bugün · Yok Yazıldı',
                    })
                  }
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Devamsız İşaretle (-%2)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStudent(selectedStudent.id, {
                      attendanceRate: Math.min(100, selectedStudent.attendanceRate + 1),
                      lastActivity: 'Bugün · Derste',
                    })
                  }
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Derste İşaretle (+%1)
                </button>
              </div>
            </div>

            {/* Öğretmen Gözlem Notu */}
            <form onSubmit={handleSaveNote} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="teacher-note-textarea"
                  className="text-xs font-medium text-slate-700"
                >
                  Öğretmen Gözlem ve Veli Görüşme Notu
                </label>
                {noteSavedFeedback && (
                  <span className="text-xs font-medium text-emerald-700">
                    Not kaydedildi
                  </span>
                )}
              </div>
              <textarea
                id="teacher-note-textarea"
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Öğrenci hakkında gözlem veya hatırlatma yazın..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Notu Kaydet
                </button>
              </div>
            </form>
          </div>

          {/* Sağ Kolon: Sınav ve Değerlendirme Geçmişi */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Sınav ve Uygulama Notları
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Yeni not eklendiğinde öğrencinin genel ortalaması otomatik güncellenir.
              </p>

              <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                {selectedStudent.recentGrades.map((grade) => (
                  <div
                    key={grade.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">
                        {grade.title}
                      </p>
                      <p className="text-xs text-slate-500">{grade.date}</p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                      {grade.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmitGrade}
              className="pt-4 border-t border-slate-200 space-y-3"
            >
              <span className="block text-xs font-medium text-slate-700">
                Yeni Değerlendirme Ekle
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  required
                  value={gradeTitle}
                  onChange={(e) => setGradeTitle(e.target.value)}
                  placeholder="Sınav / Performans adı"
                  className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
                <input
                  type="number"
                  required
                  min={0}
                  max={100}
                  value={gradeScore}
                  onChange={(e) => setGradeScore(e.target.value)}
                  placeholder="Puan"
                  className="w-20 px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Notu İşle</span>
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Sekme 3: Günlük Ders Programı ve Öğretmen Görevleri */}
      {activeTab === 'schedule' && (
        <section
          aria-label="Ders programı ve görevler"
          className="grid grid-cols-1 xl:grid-cols-12 gap-6"
        >
          {/* Bugünkü Ders Programı */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <h2 className="text-base font-semibold text-slate-900">
                  Bugünkü Ders Akışı
                </h2>
              </div>
              <span className="text-xs text-slate-500">4 ders saati</span>
            </div>

            <div className="divide-y divide-slate-100">
              {schedule.map((slot) => (
                <div
                  key={slot.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-mono font-medium text-slate-700">
                        {slot.timeRange}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{slot.className}</span>
                      <span aria-hidden="true">·</span>
                      <span>{slot.room}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">
                      {slot.subject} — {slot.topic}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Öğretmen Görev ve Hatırlatma Listesi */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Yapılacaklar ve Hatırlatmalar
                  </h2>
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  {tasks.filter((t) => !t.completed).length} açık
                </span>
              </div>

              <ul className="divide-y divide-slate-100 mt-2">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer group"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          task.completed
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'border-slate-300 bg-white group-hover:border-blue-700'
                        }`}
                      >
                        {task.completed && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block text-sm ${
                            task.completed
                              ? 'line-through text-slate-400'
                              : 'text-slate-800'
                          }`}
                        >
                          {task.title}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                          {task.dueLabel}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      aria-label="Görevi sil"
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <form
              onSubmit={handleCreateTask}
              className="pt-4 border-t border-slate-200 space-y-2.5"
            >
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Yeni hatırlatma ekle..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
              />
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTaskDue}
                  onChange={(e) => setNewTaskDue(e.target.value)}
                  placeholder="Zaman (ör. Yarın 14:00)"
                  className="flex-1 min-w-0 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </form>
          </div>
        </section>
      )}
    </main>
  );
}
