import {
  Code2,
  Palette,
  Database,
  Cloud,
  Smartphone,
  Layout,
  Server,
  GitBranch,
} from 'lucide-react';

const Skills = () => {
  // Customize these with your actual skills
  const skillCategories = [
    {
      category: 'Frontend',
      icon: Layout,
      skills: [
        { name: 'React', level: 80 },
        { name: 'TypeScript', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Next.js', level: 60 },
      ],
    },
    {
      category: 'Backend',
      icon: Server,
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express', level: 80 },
        { name: 'PostgreSQL', level: 60 },
        { name: 'REST APIs', level: 90 },
      ],
    },
    {
      category: 'Design',
      icon: Palette,
      skills: [
        { name: 'UI/UX Design', level: 60 },
        { name: 'Figma', level: 70 },
        { name: 'Responsive Design', level: 80 },
        { name: 'Animation', level: 70 },
      ],
    },
    {
      category: 'Tools',
      icon: GitBranch,
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Docker', level: 70 },
        { name: 'CI/CD', level: 75 },
      ],
    },
  ];

  const techIcons = [
    { icon: Code2, name: 'JavaScript' },
    { icon: Database, name: 'Databases' },
    { icon: Cloud, name: 'Cloud Services' },
    { icon: Smartphone, name: 'Responsive' },
  ];

  return (
    <section id="skills" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              My <span className="text-primary">Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Technologies and tools I work with
            </p>
          </div>

          {/* Tech Icons Row */}
          <div className="flex justify-center gap-8 mb-16 flex-wrap stagger-children">
            {techIcons.map((tech, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 hover:scale-110 transition-all duration-300 hover:bg-primary/5 shadow-lg"
              >
                <tech.icon className="w-12 h-12 text-primary mx-auto mb-2" />
                <p className="text-sm text-center font-medium">{tech.name}</p>
              </div>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 stagger-children">
            {skillCategories.map((category, catIndex) => (
              <div
                key={catIndex}
                className="glass rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{category.category}</h3>
                </div>

                {/* Skills Progress Bars */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${skill.level}%`,
                            animation: `slideIn 1s ease-out ${skillIndex * 0.1}s forwards`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            width: 0%;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;