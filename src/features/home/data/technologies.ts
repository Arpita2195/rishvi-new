import type { TechnologyCategory } from '../home.types'

export const technologies: TechnologyCategory[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'HTML', logo: '/uploads/tech-html.png' },
      { name: 'CSS', logo: '/uploads/tech-css.png' },
      { name: 'JavaScript', logo: '/uploads/tech-js.png' },
      { name: 'React', logo: '/uploads/tech-react.png' },
      { name: 'Bootstrap', logo: '/uploads/tech-bootstrap.png' },
      { name: 'Angular JS', logo: '/uploads/tech-angular.png' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'c#', logo: '/uploads/tech-csharp.png' },
      { name: 'Node JS', logo: '/uploads/tech-node.png' },
      { name: 'PHP', logo: '/uploads/tech-php.png' },
      { name: 'Python', logo: '/uploads/tech-python.png' },
      { name: 'java', logo: '/uploads/tech-java.png' },
      { name: 'wordpress', logo: '/uploads/tech-wordpress.png' },
    ],
  },
  {
    name: 'Database',
    items: [
      { name: 'MySQL', logo: '/uploads/tech-mysql.png' },
      { name: 'MongoDB', logo: '/uploads/tech-mongodb.png' },
      { name: 'MariaDB', logo: '/uploads/tech-mariadb.png' },
      { name: 'Microsoft SQL Server', logo: '/uploads/tech-mssql.png' },
    ],
  },
]
