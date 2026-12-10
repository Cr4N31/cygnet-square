import femaleimg from "../../../public/assets/userImgs/Maryam.jpeg";
import { UserRound } from "lucide-react";

const team = [
  {
    name: "Maryam Mohammed",
    role: "Founder / Director",
    img: femaleimg,
    bio: "Building networks and resources so every woman has a seat at the table.",
    desc: "Maryam is a visionary leader and passionate advocate for women’s empowerment and social inclusion, dedicated to bridging social gaps and creating meaningful opportunities for women. Inspired by her own life experiences, she established Cygnet Square Resources to help women access opportunities, overcome challenges, and receive the support they need to thrive. Through inclusive initiatives and community engagement, she envisions a society where every woman feels valued, supported, and empowered to reach her full potential.",
  },
  {
    name: "Oluwadamilola Aina",
    role: "Director of Programs and Outreach",
    img: null,
    bio: "Designing culturally grounded programs that build lasting community capacity.",
    desc: "Damilola is a seasoned professional committed to bridging social gaps and empowering underserved communities, particularly women. As Director of Programs and Outreach at Cygnet Square Resources, she leads inclusive initiatives and community engagement to expand access to support and opportunities.",
  },
];

function TeamSection() {
  return (
    <section className="bg-mist px-6 sm:px-10 lg:px-12 pt-16 pb-16">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <h2 className="text-4xl font-semibold text-accent leading-snug tracking-tight mb-5">
          Meet the people <br />
          <span>behind the mission.</span>
        </h2>

        <div className="w-10 h-px bg-gold mx-auto mb-6" />

        <p className="text-lg text-abyss/70 leading-relaxed">
          Cygnet Square is led by people who believe that empowering women
          through community and opportunity is a responsibility, not just a
          program.
        </p>
      </div>

      {/* Team */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {team.map(({ name, role, img, desc }) => (
          <div
            key={name}
            className="flex flex-col overflow-hidden bg-white rounded-xl border border-accent/15"
          >
            {/* Photo (same aspect ratio for every card so content lines up) */}
            <div className="aspect-[3/4] w-full overflow-hidden bg-accent/10 flex items-center justify-center">
              {img ? (
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-accent/10 text-abyss">
                  <UserRound className="w-11 h-11 stroke-[1.5]" />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
              <h3 className="text-xl font-semibold text-abyss">{name}</h3>
              <p className="text-sm text-accent font-medium mt-1 mb-4">
                {role}
              </p>

              <p className="text-sm text-abyss/70 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeamSection;
