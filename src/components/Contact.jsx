import React from 'react'
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const socialLinks = [
  {
    href: 'https://github.com/Is4ias',
    icon: <FaGithub className="text-white text-2xl"v/>,
    alt: 'GitHub'
  },
  {
    href: 'https://www.linkedin.com/in/isaiasribeiro2/',
    icon: <FaLinkedin className="text-white text-2xl"/>,
    alt: 'LinkedIn'
  },
  {
    href: 'https://wa.me/5561985091848?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20seu%20trabalho.',
    icon: <FaWhatsapp className="text-white text-2xl"/>,
    alt: 'Instagram'
  },
  
  // {
  //   href: "https://www.instagram.com/ias_rib02/",
  //   icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //     <path d="M8.75 2.5C5.58319 2.5 3 5.08319 3 8.25V15.75C3 18.9164 5.5831 21.5 8.75 21.5H16.25C19.4165 21.5 22 18.9165 22 15.75V8.25C22 5.0831 19.4164 2.5 16.25 2.5H8.75ZM8.75 4H16.25C18.6056 4 20.5 5.8939 20.5 8.25V15.75C20.5 18.1055 18.6055 20 16.25 20H8.75C6.3939 20 4.5 18.1056 4.5 15.75V8.25C4.5 5.89381 6.39381 4 8.75 4ZM17.5 6C16.9475 6 16.5 6.4475 16.5 7C16.5 7.5525 16.9475 8 17.5 8C18.0525 8 18.5 7.5525 18.5 7C18.5 6.4475 18.0525 6 17.5 6ZM12.5 7C9.74759 7 7.5 9.24759 7.5 12C7.5 14.7524 9.74759 17 12.5 17C15.2524 17 17.5 14.7524 17.5 12C17.5 9.24759 15.2524 7 12.5 7ZM12.5 8.5C14.4416 8.5 16 10.0584 16 12C16 13.9416 14.4416 15.5 12.5 15.5C10.5584 15.5 9 13.9416 9 12C9 10.0584 10.5584 8.5 12.5 8.5Z" fill="currentColor" />
  //   </svg>,
  //   alt: 'Instagram'
  // },
  // {
  //   href: 'https://wa.me/5561985091848?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20seu%20trabalho.',
  //   icon: (
  //     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  //       <path
  //         d="M20.52 3.48C18.24 1.2 15.24 0 12 0C5.37 0 0 5.37 0 12C0 13.89 0.45 15.72 1.32 17.4L0 24L6.72 22.68C8.4 23.55 10.23 24 12.12 24C18.75 24 24.12 18.63 24.12 12C24.12 8.76 22.92 5.76 20.64 3.48H20.52ZM12.12 21.6C10.44 21.6 8.88 21.18 7.44 20.34L6.96 20.1L3.72 20.76L4.38 17.52L4.14 17.04C3.3 15.6 2.88 14.04 2.88 12.36C2.88 7.32 7.08 3.6 12.12 3.6C14.52 3.6 16.8 4.56 18.48 6.24C20.16 7.92 21.12 10.2 21.12 12.6C21.12 17.64 17.28 21.6 12.12 21.6ZM17.04 14.64C16.8 14.52 15.9 14.1 15.66 14.04C15.42 13.92 15.24 13.92 15 14.16C14.76 14.52 14.52 14.76 14.28 15C14.16 15.12 14.04 15.12 13.8 15.06C13.56 14.04 13.08 13.38 12.3 12.78C11.7 12.3 11.22 11.7 11.1 11.1C11.04 10.86 11.16 10.74 11.28 10.62C11.46 10.44 11.64 10.2 11.82 9.96C12.06 9.72 12.06 9.54 11.94 9.3C11.82 9.06 11.34 7.98 11.1 7.44C10.98 7.2 10.86 7.08 10.62 7.08C10.44 7.08 10.2 7.08 9.96 7.08C9.66 7.08 9.36 7.2 9.18 7.44C8.82 7.98 8.46 9.54 9.96 10.5C11.04 12.78 13.26 14.82 15.66 15.78C16.5 16.08 16.62 16.08 16.86 15.84C17.1 15.66 17.28 15.12 17.04 14.64Z"
  //         fill="currentColor"
  //       />
  //     </svg>
  //   ),
  //   alt: 'WhatsApp',
  // },

];


const Contact = () => {
  return (
    <section 
      id="contact"
      className="container section with-header min-h-screen reveal-up"
    >
        <div className="lg:grid lg:grid-cols-2 lg:items-stretch">
            
            <div className="mb-10 lg:mb-0 lg:flex lg:flex-col lg:items-stretch">
                <h2 className="headline-2 font-bold mb-10">
                    Contato
                </h2>

                <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] 
                lg:max-w-[30ch] reveal-up">
                    Interessado em trabalhar juntos? Vamos conversar sobre como posso contribuir para o seu projeto.
                </p>

                <div className="flex gap-8 pt-25">
                    {socialLinks.map(({ href, icon, alt}, key) => (
                        <a 
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={alt}
                        className="w-30 h-16 bg-wine flex items-center justify-center rounded-xl 
                            shadow-[0_20px_10px_rgba(0,0,0,0.4)] 
                            transform transition duration-3S00 
                            group-hover:-translate-y-4 
                            ] group-hover:rotate-[-8deg
                            group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                        >
                          {/* className="w-12 h-12 grid place-items-center ring-inset ring-2 
                                ring-zinc-800 text-white rounded-3xl transition-colors 
                                hover:bg-zinc-300 hover:text-zinc-950 active:bg-zinc-50/80 reveal-up"
                        > */}
                        <span className='text-2xl mr-2 '>
                          {icon}  
                        </span>

                            
                        </a>
                    ))}
                </div>
            </div>

            <form 
            action="https://getform.io/f/aqoenrga" 
            method="POST"
            className="section xl:pl-10 2xl:pl-20 md:pr-10"
            >

                <div className="md:grid md:items-center md:grid-cols-2 md:gap-10">
                    <div className="mb-4">
                        <label 
                        htmlFor="name" 
                        className="label">
                            Nome
                        </label>

                        <input 
                        type="text" 
                        name="name"
                        id='name' 
                        autoComplete='name'
                        required 
                        placeholder='Isaías Ribeiro'
                        className="text-field" />
                    </div>

                    <div className="mb-4">
                        <label 
                        htmlFor="email" 
                        className="label">
                            E-mail
                        </label>

                        <input 
                        type="email" 
                        name="email"
                        id="email" 
                        autoComplete="email"
                        required 
                        placeholder="isaias02dev@gmail.com"
                        className="text-field" />
                    </div>
                </div>

                <div className="mb-4">
                    <label 
                        htmlFor="message" 
                        className="label"
                    >
                        Mensagem
                    </label>

                    <textarea 
                        name="message" 
                        id="message"
                        placeholder='Olá!'
                        required
                        className="text-field resize-y min-h-32 max-h-80"
                    ></textarea>
                </div>

                <button 
                type="submit"
                className='btn btn-primary [&]:max-w-full w-full justify-center'>
                    Enviar
                </button>

            </form>
        </div>

    </section>
  )
}


export default Contact