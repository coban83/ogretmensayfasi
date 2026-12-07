import { useEffect, useState } from 'react';
import { StudentTrackingSidebar } from './components/StudentTrackingSidebar';
import { TeacherWorkspace } from './components/TeacherWorkspace';
import {
  DEFAULT_GAME_LINK,
  DEFAULT_TRACKING_LINK,
  INITIAL_STUDENTS,
  INITIAL_TASKS,
  TODAY_SCHEDULE,
} from './data/teacherData';
import { Student, TeacherTask, WorkspaceTab } from './types/teacher';

const STORAGE_KEYS = {
  TRACKING_URL: 'ogretmen_paneli_tracking_url_v1',
  GAME_URL: 'ogretmen_paneli_game_url_v1',
  STUDENTS: 'ogretmen_paneli_students_v1',
  TASKS: 'ogretmen_paneli_tasks_v1',
};

function loadStoredValue<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [trackingUrl, setTrackingUrl] = useState<string>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.TRACKING_URL);
      return stored && stored.trim() ? stored : DEFAULT_TRACKING_LINK;
    } catch {
      return DEFAULT_TRACKING_LINK;
    }
  });

  const [gameUrl, setGameUrl] = useState<string>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.GAME_URL);
      return stored && stored.trim() ? stored : DEFAULT_GAME_LINK;
    } catch {
      return DEFAULT_GAME_LINK;
    }
  });

  const [students, setStudents] = useState<Student[]>(() =>
    loadStoredValue<Student[]>(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS)
  );

  const [tasks, setTasks] = useState<TeacherTask[]>(() =>
    loadStoredValue<TeacherTask[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS)
  );

  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    () => students[0]?.id ?? ''
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('roster');
  const [classFilter, setClassFilter] = useState<string>('Tümü');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.TRACKING_URL, trackingUrl);
    } catch {
      // Depolama erişilemezse sessizce devam et
    }
  }, [trackingUrl]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.GAME_URL, gameUrl);
    } catch {
      // Depolama erişilemezse sessizce devam et
    }
  }, [gameUrl]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    } catch {
      // Depolama erişilemezse sessizce devam et
    }
  }, [students]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch {
      // Depolama erişilemezse sessizce devam et
    }
  }, [tasks]);

  const selectedStudent =
    students.find((s) => s.id === selectedStudentId) ?? students[0] ?? null;

  const handleSelectStudentFromSidebar = (id: string) => {
    setSelectedStudentId(id);
    setActiveTab('detail');
  };

  const handleUpdateStudent = (id: string, patch: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === id ? { ...student, ...patch } : student))
    );
  };

  const handleAddGrade = (studentId: string, title: string, score: number) => {
    const todayLabel = new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
    }).format(new Date());

    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== studentId) return student;
        const updatedGrades = [
          ...student.recentGrades,
          { id: `g-${Date.now()}`, title, score, date: todayLabel },
        ];
        const averageScore = Math.round(
          updatedGrades.reduce((sum, g) => sum + g.score, 0) / updatedGrades.length
        );
        return {
          ...student,
          recentGrades: updatedGrades,
          averageScore,
        };
      })
    );
  };

  const handleAddStudent = (payload: {
    fullName: string;
    className: string;
    studentNumber: string;
  }) => {
    const newStudent: Student = {
      id: `std-${Date.now()}`,
      studentNumber: payload.studentNumber,
      fullName: payload.fullName,
      className: payload.className,
      attendanceRate: 100,
      averageScore: 0,
      trackingStatus: 'regular',
      homeworkStatus: 'pending',
      lastActivity: 'Yeni kayıt',
      teacherNote: '',
      recentGrades: [],
    };
    setStudents((prev) => [newStudent, ...prev]);
    setSelectedStudentId(newStudent.id);
    setActiveTab('detail');
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = (title: string, dueLabel: string) => {
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title,
        dueLabel,
        completed: false,
      },
      ...prev,
    ]);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Üst Çubuk: 3 Bölgeli Tek Satır Sözleşmesi */}
      <header className="bg-white border-b border-slate-200 px-5 sm:px-6 h-16 flex items-center justify-between gap-8 shrink-0">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('roster');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          SınıfDefteri
        </a>

        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => setActiveTab('roster')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'roster' ? 'text-slate-900 underline underline-offset-8 decoration-blue-700 decoration-2' : ''
            }`}
          >
            Sınıf Listesi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('detail')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'detail' ? 'text-slate-900 underline underline-offset-8 decoration-blue-700 decoration-2' : ''
            }`}
          >
            Öğrenci Detayı
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'schedule' ? 'text-slate-900 underline underline-offset-8 decoration-blue-700 decoration-2' : ''
            }`}
          >
            Ders Programı
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bugünkü Dersler
          </button>
        </div>
      </header>

      {/* İki Sütunlu Çalışma Alanı: Solda Öğrenci Takip, Sağda Öğretmen Paneli */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <StudentTrackingSidebar
          students={students}
          selectedStudentId={selectedStudent?.id ?? ''}
          onSelectStudent={handleSelectStudentFromSidebar}
          trackingUrl={trackingUrl}
          onSaveTrackingUrl={setTrackingUrl}
          gameUrl={gameUrl}
          onSaveGameUrl={setGameUrl}
          onAddStudent={handleAddStudent}
        />

        <TeacherWorkspace
          students={students}
          selectedStudent={selectedStudent}
          onSelectStudent={(id) => setSelectedStudentId(id)}
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          classFilter={classFilter}
          onChangeClassFilter={setClassFilter}
          onUpdateStudent={handleUpdateStudent}
          onAddGrade={handleAddGrade}
          schedule={TODAY_SCHEDULE}
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </div>
  );
}
