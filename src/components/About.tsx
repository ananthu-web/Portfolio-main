import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Code2 } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  const experiences = [
    {
      year: "2023 - Present",
      title: "MERN Stack Developer",
      company: "Freelance & Learning",
      description: "Building modern web applications and continuously expanding skills in full-stack development.",
    },
    {
      year: "2022 - 2023",
      title: "Food Supervisor",
      company: "Xylem",
      description: "Managed food service operations, demonstrating leadership and organizational skills.",
    },
    {
      year: "2021 - 2022",
      title: "Billing Assistant",
      company: "Two Wholesale Shops",
      description: "Handled billing operations and customer service, developing attention to detail and reliability.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl lg:text-6xl font-display text-foreground mb-4 flex items-center justify-center gap-4">
            <span className="text-primary">✦</span>
            ABOUT ME
            <span className="text-primary">✦</span>
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="sticky top-24"
          >
            <div className="rounded-3xl overflow-hidden neumorphic">
              <img
                src={profilePhoto}
                alt="Ananthu Vinod NM"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column - Bio & Experience */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            {/* Bio Section */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">BIO</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm Ananthu Vinod NM, a passionate MERN stack developer who believes in the power of technology to transform ideas into reality. My journey combines a love for coding with interests in sports and investing, giving me a unique perspective on problem-solving and strategic thinking.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in building modern, scalable web applications using MongoDB, Express.js, React.js, and Node.js. Every project is an opportunity to learn, grow, and create something meaningful.
              </p>
            </div>

            {/* Education Section */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">EDUCATION</h3>
              </div>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">Bachelor of Commerce</span> in Computer Application (B.Com)
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Combining business acumen with technical expertise
              </p>
            </div>

            {/* Experience Timeline */}
            <div className="bg-card rounded-3xl p-8 neumorphic">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">EXPERIENCE</h3>
              </div>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-primary/30">
                    <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                    <p className="text-sm text-primary font-semibold mb-1">{exp.year}</p>
                    <h4 className="text-lg font-bold text-foreground mb-1">{exp.title}</h4>
                    <p className="text-sm text-muted-foreground font-medium mb-2">{exp.company}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
