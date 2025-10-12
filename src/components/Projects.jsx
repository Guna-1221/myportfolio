import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  // Sample projects - customize with your own!
  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A modern e-commerce solution with cart, payments, and admin dashboard built with React and Node.js',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'bg-gradient-to-br from-primary/30 to-secondary/30',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Task Management App',
      description:
        'Collaborative task management tool with real-time updates, drag-and-drop, and team features',
      tags: ['React', 'Firebase', 'Tailwind CSS'],
      image: 'bg-gradient-to-br from-secondary/30 to-accent/30',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Portfolio CMS',
      description:
        'Headless CMS for managing portfolio content with a beautiful admin interface and API',
      tags: ['Next.js', 'Strapi', 'PostgreSQL'],
      image: 'bg-gradient-to-br from-accent/30 to-primary/30',
      liveUrl: '#',
      githubUrl: '#',
    },
    {
      title: 'Weather Dashboard',
      description:
        'Real-time weather tracking with beautiful visualizations and location-based forecasts',
      tags: ['React', 'Chart.js', 'Weather API'],
      image: 'bg-gradient-to-br from-primary/30 via-accent/30 to-secondary/30',
      liveUrl: '#',
      githubUrl: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-32 gradient-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-foreground/80">
              Check out some of my recent work
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8 stagger-children">
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group"
              >
                {/* Project Image/Preview */}
                <div
                  className={`h-48 ${project.image} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Replace with actual project images */}
                  <span className="text-6xl opacity-30">📱</span>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-foreground/70">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      
                      className="flex-1 rounded-full bg-primary hover:bg-primary/90"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </button>
                    <button
                     
                      className="rounded-full border-primary/50 hover:bg-primary/10"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;