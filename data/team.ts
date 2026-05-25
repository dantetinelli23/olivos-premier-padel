export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: "Marcos Fernández",
    role: "Coach Principal",
    bio: "Más de 15 años de experiencia competitiva. Especializado en formación técnica avanzada y preparación para torneos.",
  },
  {
    name: "Valentina Ruiz",
    role: "Profesora Academia Femenina",
    bio: "Referente del pádel femenino en Mendoza. Diseña y dirige los programas de la academia para mujeres de todos los niveles.",
  },
  {
    name: "Tomás Aguilar",
    role: "Coach Juvenil",
    bio: "Especialista en desarrollo temprano del talento. Trabaja con jugadores de 8 a 18 años en programas de iniciación y perfeccionamiento.",
  },
  {
    name: "Lucía Moreno",
    role: "Coach Competición",
    bio: "Jugadora profesional retirada. Conduce los equipos de interclubs y prepara a los jugadores para torneos amateur y profesionales.",
  },
];
