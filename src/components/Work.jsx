import ProjectCard from '../components/ProjectCard.jsx';
import Cafe from '../assets/images/cafeWallpaper.jpg'
import cars from '../assets/images/carsApp.jpg';
import Cotacao from '../assets/images/CotacoesApp.jpg';
import FastAPI from '../assets/images/PythonFastAPI.jpg';
import Ecomerce from '../assets/images/ecomerce.jpg';
import Agenda from '../assets/images/Agenda.jpg';
import ETF from '../assets/images/ETF.jpg';

const works = [
  {
    imgSrc: Cafe,
    title: 'Ribeiro`S - Full stack  App',
    tags: ['React Native','Expo', 'API'],
    projectLink: 'https://github.com/Is4ias/brasil-nature-cafe'
  },
  {
    imgSrc: Cotacao,
    title: 'Cotações App',
    tags: ['Python', 'Streamlit', 'Pandas', 'Matplotlib '],
    projectLink: ''
  },
  {
    imgSrc: FastAPI,
    title: 'To-do-List',
    tags: ['Python', 'FastAPI', 'Swagger '],
    projectLink: 'https://github.com/Is4ias/FastAPI/tree/master'
  },
  {
    imgSrc: Agenda,
    title: 'Agenda Django',
    tags: ['Python', 'Django', 'CSS'],
    projectLink: 'https://github.com/Is4ias/AgendaDjango'
  },
  {
    imgSrc: cars,
    title: 'DriveUP',
    tags: ['Desenvolvimento Moblie', 'React Native', 'Node.js'],
    projectLink: ''
  },
  {
    imgSrc: Ecomerce,
    title: 'Compre Mais',
    tags: ['eCommerce', 'Django', 'Docker'],
    projectLink: ''
  },
  {
    imgSrc: ETF,
    title: 'ETF - Data Scraper',
    tags: ['Python', 'Jupyter Notebook'],
    projectLink: 'https://github.com/Is4ias/-ETF-Data-Scraper'
  },
  
];



const Work = () => {
  return (
    <section
      id='work'
      className='section min-h-screen'
      >
        <div className="container">
          <h2 className="headline-2 with-header mb-8 lg:pt-5 md:pt-8 reveal-up">
            Meus projetos
          </h2>
          <p className="text-[var(--color-light)] mb-10 font-extralight max-w-[50ch]">
            Descubra os projetos e tecnologias poderosas que uso para criar 
            sites e aplicativos e sistemas.
          </p>
          

          <div className="grid gap-x-4 gap-y-5 
          grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
            {works.map(({ imgSrc, title, tags, projectLink }, 
            key) => (
              <ProjectCard
                key={key}
                imgSrc={imgSrc}
                title={title}
                tags={tags}
                projectLink={projectLink}
                classes="reveal-up"

              />
            ))}
          </div>
        </div>
      </section>
  )
}

export default Work