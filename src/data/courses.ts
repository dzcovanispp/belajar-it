import type { Course, CourseCategory } from '../types/course'

export const courseCategories: Array<'Semua' | CourseCategory> = [
  'Semua',
  'Pemrograman',
  'Teknologi & Hardware',
]

export const courses: Course[] = [
  {
    id: 'belajar-cpp',
    title: 'Belajar C++',
    description:
      'Pahami dasar logika kode dan pondasi pemrograman C++ dari nol.',
    category: 'Pemrograman',
    status: 'active',
    url: 'https://belajar-cpp-woad.vercel.app/',
    logoPath: '/logos/cpp.png',
    fallbackLabel: 'C++',
  },
  {
    id: 'belajar-python',
    title: 'Belajar Python',
    description:
      'Belajar bahasa Python yang simpel untuk logika, data, dan otomasi.',
    category: 'Pemrograman',
    status: 'active',
    url: 'https://belajar-python-delta.vercel.app/',
    logoPath: '/logos/python.png',
    fallbackLabel: 'PY',
  },
  {
    id: 'dasar-jaringan-komputer',
    title: 'Dasar Jaringan Komputer',
    description:
      'Mengenal cara kerja internet, IP address, dan jaringan dari awal.',
    category: 'Teknologi & Hardware',
    status: 'coming-soon',
    fallbackLabel: 'NET',
  },
  {
    id: 'dasar-elektronika-iot',
    title: 'Dasar Elektronika & IoT',
    description:
      'Kenalan dengan mikrokontroler, sensor, dan logika perangkat pintar.',
    category: 'Teknologi & Hardware',
    status: 'coming-soon',
    fallbackLabel: 'IoT',
  },
]
