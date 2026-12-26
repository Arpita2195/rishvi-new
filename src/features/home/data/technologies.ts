import type { TechnologyCategory } from '../home.types'

export const technologies: TechnologyCategory[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'HTML', logo: '/uploads/tech-html.webp' },
      { name: 'CSS', logo: '/uploads/tech-css.webp' },
      { name: 'JavaScript', logo: '/uploads/tech-js.webp' },
      { name: 'React', logo: '/uploads/tech-react.webp' },
      { name: 'Bootstrap', logo: '/uploads/tech-bootstrap.webp' },
      { name: 'Angular JS', logo: '/uploads/tech-angular.webp' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'c#', logo: '/uploads/tech-csharp.webp' },
      { name: 'Node JS', logo: '/uploads/tech-node.webp' },
      { name: 'PHP', logo: '/uploads/tech-php.webp' },
      { name: 'Python', logo: '/uploads/tech-python.webp' },
      { name: 'java', logo: '/uploads/tech-java.webp' },
      { name: 'wordpress', logo: '/uploads/tech-wordpress.webp' },
    ],
  },
  {
    name: 'Database',
    items: [
      { name: 'MySQL', logo: '/uploads/tech-mysql.webp' },
      { name: 'MongoDB', logo: '/uploads/tech-mongodb.webp' },
      { name: 'MariaDB', logo: '/uploads/tech-mariadb.webp' },
      { name: 'Microsoft SQL Server', logo: '/uploads/tech-mssql.webp' },
    ],
  },
]
