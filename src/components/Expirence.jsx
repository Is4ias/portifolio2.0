import { MapPin, Calendar, Linkedin } from "lucide-react"
import { FaFigma, FaFileExcel } from "react-icons/fa"; 
import { SiPostgresql } from "react-icons/si";
import { AiOutlineBarChart } from "react-icons/ai";
import SkillCard from "./SkillCard";

export default function ExperienciaProfissional() {

  const skills = [
    // {
    //   imgSrc: <FaFileExcel className="text-green-600 text-5xl animate-pulse" />,
    //   label: "Excel",
    //   desc: "Planilhas e análise de dados"
    // },
  ]


  return (
    <section 
      id="experience" 
      className="section min-h-screen reveal-up"
      >

      <div className="container mx-auto max-w-6xl">
          <h2 className="headline-2 text-2xl md:text-3xl font-bold mb-2">
            Experiência Profissional
          </h2>
          <p className="text-[var(--color-light)] mb-10 text-lg">
            Minha trajetória profissional no desenvolvimento backend.
          </p>
                

        <div className="flex flex-row rounded-2xl shadow-lg overflow-hidden">
          <div className="p-10 m-5 rounded-2xl">
            <h3>2024 - 2024</h3>
            
          </div>

          <div className="p-10">
              <h2 className="font-semibold mt-10">
                Estágio em análise de Dados - Ministério do Meio Ambiente e Clima
              </h2>

              <h3 className="font-normal">
                Desenvolvimento de APIs REST com Node.js e TypeScript. Implementação 
                de microsserviços, integração com bancos de dados PostgreSQL e Redis 
                para cache. Colaboração em práticas de CI/CD.
              </h3>

              <button className="btn btn-primary">
                  Excel 

              </button>

              {/* <div className="">
                {skills.map(({imgSrc, label, desc}, index) => (
                  <SkillCard
                    key={index}
                    imgSrc={imgSrc}
                    label={label}
                    desc={desc}
                    classes="reveal-up"
                  />
                ))}

              </div> */}
              
              <div className="mt-6">
                <a 
                  target="_blank"
                  href="https://www.linkedin.com/feed/update/urn:li:activity:7280589547514531840/" 
                  className="flex items-center gap-2 btn-primary
                  px-4 py-2 rounded-2xl text-white text-sm transition no-underline font-light"
                  >
                    <Linkedin size={16} /> Ver publicaçao no LinkedIn
                  </a>
              </div>

            </div>
          </div>
        </div>

    </section>
  )
}