import FotoPessoal from '../assets/AdobeExpress.png'
import { ButtonPrimary, ButtonOutline } from './Button'

const Hero = () => {
  return (
    <section 
        id='home'
        className='section min-h-screen reveal-up flex flex-col items-center 
            justify-center text-center sm:pt-30'
        >
            <h1 className='font-extralight tracking-widest uppercase md:text-2x1'>
                <span className='headline-2'>ISAÍAS RIBEIRO</span>
            </h1>

            <h2 className='headline-1 max-w-[10ch] text-center sm:max-w-[20ch]
                lg:max-w-[10ch] mt-8 mb-8 lg:mb-10 md:text-2x'>
                    Desenvolvedor Backend | Java & Python
            </h2>

            <div className='flex justify-center mt-6 md:justify-center gap-5'>
                <ButtonPrimary
                        href={"/public/curriculoJv.pdf"}
                        target='_blank'
                        label="Download CV"
                        icon="download"
                />

                <div className='flex'>
                    <div className="flex items-center gap-2 text-sm tracking-wide">
                        <span className='relative w-2 h-2 rounded-full bg-red-700'>
                            <span className='absolute inset-0 rounded-full  bg-red-500 animate-ping'></span>
                        </span>
                            Disponível para trabalho
                    </div>
                </div>

            </div>
            
            {/* <div className='hidden lg:block'>
                <figure className='w-full max-w-[480px] ml-auto 
                bg-gradient-to-t via-sky-400/40 to-80% 
                rounded-[60px] overflow-hidden'>
                    <img
                        src={FotoPessoal}
                        width={656}
                        height={700} 
                        alt='Isaías Ribeiro'
                        className='w-full'
                    />
                </figure>
            </div> */}

    </section>
  )
}

export default Hero