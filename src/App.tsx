
import { Calendar, MapPin } from "lucide-react"

function App() {
  return (
    <main className="w-full min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className="relative overflow-hidden flex flex-col items-center">
          <div className="relative h-[80vh] w-full max-w-xl bg-[url(/bg.jpeg)] bg-cover sm:bg-center bg-top">
            <div className="absolute inset-0 bg-slate-950/30" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-10">
              <div className="max-w-xl">
                <p className="text-md uppercase tracking-[0.35em] text-slate-100 mb-16">
                  Convite de casamento
                </p>
    
              </div>
            </div>
          </div>

          <div className="relative -mt-16 px-4 pb-8 sm:px-6">
            <div className="bg-white/95 backdrop-blur-xl rounded-4xl border-white/80 p-8 shadow-lg">
             <h1 className="font-dancing text-5xl sm:text-6xl text-[#808000] font-extrabold text-center mt-12 mb-12">
                  Uriel <span className="mx-2">&</span> Iara
                </h1>
              <div className="mx-auto mb-8 flex max-w-md flex-col items-start gap-3 rounded-[1.75rem] border border-[#808000]/20 bg-[#f6f8ed] px-6 py-4 text-center shadow-sm">
                <p className="text-base uppercase tracking-[0.35em] text-[#6b6b00] self-center">Data</p>
                <p className="text-sm font-semibold text-[#556b2f] flex items-center justify-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#dbe4c5] text-[#6b8000]">
                    <Calendar className="h-5 w-5" />
                  </span>
                  26 DE SETEMBRO DE 2026
                </p>
                <p className="text-md text-[#6b8000] flex items-center justify-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#dbe4c5] text-[#6b8000]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  Local: Casa do Sousa
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
                  Detalhes e confirmação
                </p>
                <p className="mt-4 text-slate-600 text-base sm:text-lg leading-8">
                  É com imensa alegria que convidamos você para celebrar conosco este momento inesquecível.
                </p>
              </div>

              <div className="mt-8 space-y-6 text-slate-800 text-md text-center sm:text-base leading-7">
                <p>
                  Queridos amigos e familiares,
                </p>
                <p>
                  Com muita alegria estamos nos preparando para o nosso casamento! Como já temos os itens básicos para nossa casa, quem desejar nos presentear pode nos ajudar com materiais de construção ou uma contribuição para a reforma de alguns cômodos do nosso lar.
                </p>
                <p>
                  Toda ajuda será muito bem-vinda e recebida com muito carinho. ❤️🏡
                </p>
                <p>
                  Desde já, agradecemos pelo amor, apoio e por fazerem parte desse momento tão especial em nossas vidas! ✨👰🤵‍♂️
                </p>
              </div>

              <div className="mt-10 flex justify-center">
                <a
                href="https://wa.me/5594984048975?text=Gostaria%20de%20confirmar%20minha%20presen%C3%A7a%20no%20seu%20casamento!"
                  type="button"
                  className="inline-flex items-center justify-center rounded-full bg-[#808000] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#808000]/20 transition hover:bg-[#6b8600] focus:outline-none focus:ring-4 focus:ring-[#808000]/30"
                >
                  Confirmar presença
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
