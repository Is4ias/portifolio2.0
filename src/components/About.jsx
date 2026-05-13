const aboutItems = [
    {
        label: 'Projetos concluídos',
        number: 10
    },
    {
        label: 'Messes de Experiencia',
        number: 7
    }
];

const About = () => {
  return (
    <section
    id="about"
    className='section min-h-screen reveal-up'  
    >
        <div className='container mx-auto lg:pt-20'>
            <h2 className="headline-2">
                Sobre mim
            </h2>
            <div className='box-label'>
            
                <p className="leading-relaxed">
                    Sou um jovem de 21 anos graduado em Análise de Desenvolvimento de Sistemas pela 
                    Universidade Estácio. Desde o início da minha jornada acadêmica, 
                    me apaixonei pelo mundo da programação e ao longo dos anos direcionei 
                    meu foco para o desenvolvimento Backend. Minha formação me proporcionou uma base sólida em lógica de 
                    programação, estruturas de dados e algoritmos, além de uma experiência 
                    prática em projetos acadêmicos e pessoais, onde pude aplicar e aprofundar
                    meus conhecimentos! Estou motivado para atuar em novos desafios!
                </p>

                <div className='flex flex-wrap items-center gap-4 md:gap-7'>
                    {aboutItems.map(({ label, number }, key) => (
                            <div key={key}>
                                <div className="flex items-center md:mb-2 gap-2">
                                    <span className="text-2xl font-semibold md:text-4xl">{number}</span>
                                    <span className="text-[var(--color-accent)] font-semibold md:text-3xl">+</span>
                                </div>
                                <p className="text-sm text-[var(--color-light)]">{label}</p>
                            </div>
                        ))
                    }
                </div>
            </div>

        </div>
    </section>
  )
}

export default About