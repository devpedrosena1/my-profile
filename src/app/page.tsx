import Image from "next/image";

import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black to-gray-500">
      <div className="bg-white shadow-2xl rounded-2xl p-8 flex flex-col items-center w-80 hover:scale-105 transition-transform duration-300">
        
        {/* Foto de perfil */}
        <div className="w-50 h-50 rounded-full overflow-hidden border-4 border-black shadow-md">
          <Image
            src="/img.png"
            alt="Minha Foto"
            width={300}
            height={300}
            className="object-cover"
          />
        </div>

        {/* Descrição */}
        <p className="mt-4 text-center text-gray-700 text-lg font-medium">
          Estudo tecnologia e sou um cara legal :)
        </p>

        {/* Linha decorativa */}
        <div className="w-12 h-1 bg-blue-500 rounded-full mt-2"></div>

        {/* Botões de redes sociais */}
        <div className="flex gap-6 mt-6">
          <a
            href="https://github.com/devpedrosena1"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-gray-600 hover:bg-black hover:text-white transition-colors shadow-md"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/pedro-henrique-sena"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-blue-400 hover:bg-blue-600 hover:text-white transition-colors shadow-md"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://youtube.com/@sena_fxl"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-red-500 hover:bg-red-600 hover:text-white transition-colors shadow-md"
          >
            <FaYoutube size={24} />
          </a>
        </div>
      </div>
    </main>
    </>
  );
}
