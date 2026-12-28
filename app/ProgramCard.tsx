import {
  ArrowUpRight,
  CodeXml,
  Blocks,
  Server,
  ChartColumn,
  Truck,
  Scale,
  Pill,
  BookOpenText,
  School,
} from 'lucide-react'
export const programs = [
  ['ИТ', '09.02.07', 'Информационные системы и программирование', 'informationProgrammer', CodeXml],
  ['ИТ', '09.02.11', 'Разработка и управление программным обеспечением', 'softwareProgrammer', Blocks],
  [
    'ИТ',
    '09.02.12',
    'Техническая эксплуатация и сопровождение информационных систем',
    'technicalOperation',
    Server,
  ],
  ['Экономика', '38.02.01', 'Экономика и бухгалтерский учёт', 'economicalAccountant', ChartColumn],
  ['Экономика', '38.02.03', 'Операционная деятельность в логистике', 'logistician', Truck],
  ['Право', '40.02.02', 'Правоохранительная деятельность', 'lawyer', Scale],
  ['Медицина', '33.02.01', 'Фармация', 'pharmacist', Pill],
  ['Педагогика', '44.02.01', 'Дошкольное образование', 'preschoolEducation', BookOpenText],
  ['Педагогика', '44.02.02', 'Преподавание в начальных классах', 'basedEducatoin', School],
] as const
export function ProgramCard({ entry }: { entry: (typeof programs)[number] }) {
  const [group, code, name, slug, Icon] = entry

  return (
    <a className="program" href={'https://spobip-bel.ru/students/specialties/' + slug + '/'}>
      <span className="program-subject">
        <Icon />
        {group}
      </span>
      <h3 className="card-title">{name}</h3>
      <small>{code}</small>
      <span className="program-arrow">
        <ArrowUpRight />
      </span>
    </a>
  )
}
