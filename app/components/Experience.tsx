import Image from "next/image";
import Link from "next/link";

interface ExperienceCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
}

const experienceCards: ExperienceCard[] = [
  {
    id: 1,
    title: "Blockchain Intern",
    description: "Developed and implemented smart contracts while gaining hands-on experience in decentralized application (DApp) architecture during my internship at NullClass.",
    icon: "/cards/card-1.png",
    link: "https://www.nullclass.com/certificates/692644436755928b4e219e86",
  },
  {
    id: 2,
    title: "Blockchain Certification 2026",
    description: "Earned professional certification in Blockchain technologies, covering decentralized networks, cryptography, and smart contract development through TutorialsPoint.",
    icon: "/cards/card-2.png",
    link: "https://market.tutorialspoint.com/certificate.jsp/TP-IN3ZJJOS",
  },
  {
    id: 3,
    title: "The Complete Solidity Course",
    description: "Mastered Solidity programming for Ethereum blockchain, including smart contract development, security best practices, and advanced DApp features through TutorialsPoint.",
    icon: "/cards/card-3.png",
    link: "https://market.tutorialspoint.com/certificate.jsp/TP-OI2OUVRE",
  },
  {
    id: 4,
    title: "Blockchain Development using JavaScript",
    description: "Built scalable blockchain solutions using JavaScript, focusing on integrating Web3.js, building interactive frontends for DApps, and interacting with smart contracts.",
    icon: "/cards/card-4.png",
    link: "https://market.tutorialspoint.com/certificate.jsp/TP-KOD2THRB",
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-12 text-center">
          Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceCards.map((card) => (
            <div
              key={card.id}
              className="bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950  backdrop-blur-sm rounded-xl p-6 border-t-3 border-purple-700 hover:shadow-2xl hover:shadow-purple-900 flex items-center gap-4"
            >
              <div className="mb-4 ">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={160}
                  height={160}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  {card.description}
                </p>
                <Link
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 font-medium text-sm transition-colors inline-block"
                >
                  LEARN MORE →
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

