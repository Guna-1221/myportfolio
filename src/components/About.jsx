import { User, Code, Palette, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable solutions',
    },
    {
      icon: Palette,
      title: 'Beautiful Design',
      description: 'Creating stunning user interfaces',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Optimized for speed and efficiency',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Get to know me better
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image - Glass Card */}
            <div className="animate-fade-in">
              <div className="glass rounded-3xl p-8 shadow-2xl">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center">
                  
                  {/* Replace this with an actual image: */}
                   <img src="/gunas.jpg" alt="Profile" className="rounded-2xl object-cover w-full h-full"  /> 
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6 stagger-children">
              <div className="glass rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-primary">👋</span> Hello There!
                </h3>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  I'm a passionate developer and designer with a love for
                  creating beautiful, functional, and user-friendly digital
                  experiences. With expertise in modern web technologies, I
                  bring ideas to life through clean code and thoughtful design.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  When I'm not coding, you can find me exploring new design
                  trends, contributing to open-source projects, or enjoying a
                  good cup of coffee while sketching new ideas.
                </p>
              </div>

              {/* Highlights Grid */}
              <div className="grid sm:grid-cols-3 gap-4">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="glass rounded-2xl p-6 text-center hover:bg-primary/5 transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    <item.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;