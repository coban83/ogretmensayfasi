import { LessonSlot, Student, TeacherTask } from '../types/teacher';

/**
 * Öğrencileri takip etmek için açılacak harici bağlantı.
 * Kullanıcı arayüzündeki "Bağlantıyı Düzenle" alanından da anlık güncellenebilir.
 */
export const DEFAULT_TRACKING_LINK = '';

/**
 * Sol paneldeki "Oyun" butonunun açacağı harici bağlantı.
 * Kullanıcı arayüzünden veya buradan güncellenebilir.
 */
export const DEFAULT_GAME_LINK = 'https://canva.link/xu55008f2snz7c3';

export function normalizeExternalUrl(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return null;
  }

  const candidate = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-101',
    studentNumber: '1042',
    fullName: 'Elif Naz Yılmaz',
    className: '9-A',
    attendanceRate: 97,
    averageScore: 91,
    trackingStatus: 'regular',
    homeworkStatus: 'submitted',
    lastActivity: 'Bugün · 09:15',
    teacherNote: 'Fonksiyonlar konusunda sınıfa örnek çözümlerinde aktif katılım sağladı.',
    recentGrades: [
      { id: 'g-1', title: '1. Yazılı Sınav', score: 92, date: '18 Kas' },
      { id: 'g-2', title: 'Denklemler Kısa Sınav', score: 90, date: '02 Ara' },
    ],
  },
  {
    id: 'std-102',
    studentNumber: '1087',
    fullName: 'Kerem Demirtaş',
    className: '9-A',
    attendanceRate: 78,
    averageScore: 62,
    trackingStatus: 'attention',
    homeworkStatus: 'missing',
    lastActivity: '2 gün önce',
    teacherNote: 'Son iki haftada ikinci saat derslerine geç kaldı. Veli görüşmesi planlanacak.',
    recentGrades: [
      { id: 'g-3', title: '1. Yazılı Sınav', score: 58, date: '18 Kas' },
      { id: 'g-4', title: 'Denklemler Kısa Sınav', score: 66, date: '02 Ara' },
    ],
  },
  {
    id: 'std-103',
    studentNumber: '1104',
    fullName: 'Zeynep Sude Kaya',
    className: '9-A',
    attendanceRate: 95,
    averageScore: 86,
    trackingStatus: 'regular',
    homeworkStatus: 'submitted',
    lastActivity: 'Bugün · 09:15',
    teacherNote: 'Problem çözme adımlarını düzenli not alıyor, proje ödevini zamanında teslim etti.',
    recentGrades: [
      { id: 'g-5', title: '1. Yazılı Sınav', score: 84, date: '18 Kas' },
      { id: 'g-6', title: 'Denklemler Kısa Sınav', score: 88, date: '02 Ara' },
    ],
  },
  {
    id: 'std-104',
    studentNumber: '1129',
    fullName: 'Mert Ali Çelik',
    className: '9-B',
    attendanceRate: 64,
    averageScore: 54,
    trackingStatus: 'absent',
    homeworkStatus: 'missing',
    lastActivity: '4 gün önce',
    teacherNote: 'Devamsızlık sınırı yaklaşıyor. Rehberlik birimi ile ortak durum değerlendirmesi yapılacak.',
    recentGrades: [
      { id: 'g-7', title: '1. Yazılı Sınav', score: 52, date: '19 Kas' },
      { id: 'g-8', title: 'Denklemler Kısa Sınav', score: 56, date: '03 Ara' },
    ],
  },
  {
    id: 'std-105',
    studentNumber: '1156',
    fullName: 'Defne Aksoy',
    className: '9-B',
    attendanceRate: 98,
    averageScore: 94,
    trackingStatus: 'regular',
    homeworkStatus: 'submitted',
    lastActivity: 'Bugün · 10:10',
    teacherNote: 'Olimpiyat hazırlık çalışma grubuna önerildi.',
    recentGrades: [
      { id: 'g-9', title: '1. Yazılı Sınav', score: 95, date: '19 Kas' },
      { id: 'g-10', title: 'Denklemler Kısa Sınav', score: 93, date: '03 Ara' },
    ],
  },
  {
    id: 'std-106',
    studentNumber: '1193',
    fullName: 'Arda Efe Şahin',
    className: '9-B',
    attendanceRate: 83,
    averageScore: 71,
    trackingStatus: 'attention',
    homeworkStatus: 'pending',
    lastActivity: 'Dün · 14:20',
    teacherNote: 'Üslü ifadeler tekrar föyünü yarın teslim edeceğini bildirdi.',
    recentGrades: [
      { id: 'g-11', title: '1. Yazılı Sınav', score: 68, date: '19 Kas' },
      { id: 'g-12', title: 'Denklemler Kısa Sınav', score: 74, date: '03 Ara' },
    ],
  },
  {
    id: 'std-107',
    studentNumber: '2018',
    fullName: 'Asya Nur Öztürk',
    className: '10-A',
    attendanceRate: 93,
    averageScore: 84,
    trackingStatus: 'regular',
    homeworkStatus: 'submitted',
    lastActivity: 'Bugün · 11:05',
    teacherNote: 'Üçgenlerde benzerlik ispatlarında istikrarlı ilerleme gösteriyor.',
    recentGrades: [
      { id: 'g-13', title: '1. Yazılı Sınav', score: 82, date: '20 Kas' },
      { id: 'g-14', title: 'Geometri Uygulama', score: 86, date: '04 Ara' },
    ],
  },
  {
    id: 'std-108',
    studentNumber: '2041',
    fullName: 'Emirhan Kılıç',
    className: '10-A',
    attendanceRate: 80,
    averageScore: 67,
    trackingStatus: 'attention',
    homeworkStatus: 'pending',
    lastActivity: 'Dün · 15:40',
    teacherNote: 'Ek soru çözüm saatine katılımı faydalı olacak.',
    recentGrades: [
      { id: 'g-15', title: '1. Yazılı Sınav', score: 65, date: '20 Kas' },
      { id: 'g-16', title: 'Geometri Uygulama', score: 69, date: '04 Ara' },
    ],
  },
];

export const TODAY_SCHEDULE: LessonSlot[] = [
  {
    id: 'slot-1',
    timeRange: '09:00 – 09:40',
    className: '9-A',
    subject: 'Matematik',
    room: 'Derslik 204',
    topic: 'Birinci Dereceden İki Bilinmeyenli Denklemler',
  },
  {
    id: 'slot-2',
    timeRange: '09:50 – 10:30',
    className: '9-B',
    subject: 'Matematik',
    room: 'Derslik 206',
    topic: 'Denklem Sistemleri ve Grafik Yorumlama',
  },
  {
    id: 'slot-3',
    timeRange: '10:45 – 11:25',
    className: '10-A',
    subject: 'Geometri',
    room: 'Derslik 302',
    topic: 'Üçgenlerde Açıortay ve Kenarortay Teoremleri',
  },
  {
    id: 'slot-4',
    timeRange: '13:30 – 14:10',
    className: '9-A / 9-B',
    subject: 'Etüt & Soru Çözümü',
    room: 'Çalışma Salonu B',
    topic: 'Kısa Sınav Telafi ve Bireysel Öğrenci Görüşmeleri',
  },
];

export const INITIAL_TASKS: TeacherTask[] = [
  {
    id: 'task-1',
    title: '9-A ve 9-B kısa sınav sonuçlarını sisteme işle',
    dueLabel: 'Bugün · 16:00',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Kerem Demirtaş ve Mert Ali Çelik için veli bilgilendirme notu hazırla',
    dueLabel: 'Yarın · 10:00',
    completed: false,
  },
  {
    id: 'task-3',
    title: '10-A Geometri haftalık çalışma föyünü paylaş',
    dueLabel: 'Tamamlandı',
    completed: true,
  },
];
