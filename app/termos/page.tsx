import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Termos de Uso — LTT Advocacia",
  description: "Termos e condições de uso do site LTT Advocacia.",
}

export default function Termos() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <header className="bg-[#0f1c2e] shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f2c94c] rounded-full flex items-center justify-center">
              <span className="text-[#0f1c2e] font-black text-sm">LTT</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-none">LTT Advocacia</p>
              <p className="text-[#f2c94c] text-xs">Direito Militar</p>
            </div>
          </Link>
          <Link
            href="/"
            className="text-gray-300 hover:text-white text-sm transition"
          >
            ← Voltar ao site
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-black text-[#0f1c2e] mb-2">Termos de Uso</h1>
        <p className="text-gray-500 text-sm mb-10">Última atualização: junho de 2025</p>

        <div className="prose prose-gray max-w-none space-y-8 text-sm leading-relaxed text-gray-700">

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e utilizar o site <strong>meusoldoprotegido.com.br</strong>, você concorda
              com os presentes Termos de Uso. Caso não concorde com qualquer disposição, não utilize o site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">2. Natureza do Site</h2>
            <p>
              Este site tem caráter <strong>exclusivamente informativo e educacional</strong> sobre os
              direitos de militares e pensionistas em relação a descontos consignados abusivos.
            </p>
            <p className="mt-2">
              O simulador disponível neste site fornece uma <strong>estimativa meramente indicativa</strong>,
              sem valor jurídico. Nenhuma informação contida neste site constitui aconselhamento jurídico
              formal, consultoria ou constituição de relação advocatícia.
            </p>
            <p className="mt-2">
              A relação cliente-advogado somente se estabelece mediante contrato de honorários assinado
              entre as partes, nos termos do Estatuto da OAB (Lei nº 8.906/94).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">3. Limitação de Responsabilidade</h2>
            <p>
              A <strong>Luiz Terra &amp; Tassinari Advocacia</strong> não se responsabiliza por:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Decisões tomadas com base nas estimativas do simulador</li>
              <li>Indisponibilidades temporárias do site por razões técnicas ou de manutenção</li>
              <li>Conteúdo de sites de terceiros eventualmente linkados</li>
              <li>Resultados de processos judiciais, que dependem de análise individualizada de cada caso</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">4. Vedação à Mercantilização</h2>
            <p>
              Em cumprimento ao Código de Ética e Disciplina da OAB e ao art. 34, IV, da Lei nº 8.906/94,
              este site não realiza captação de clientela de forma mercantilizada, não promete resultados
              específicos nem realiza comparações com outros advogados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">5. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo deste site — textos, logotipos, imagens e código — é de propriedade
              da <strong>Luiz Terra &amp; Tassinari Advocacia</strong> e está protegido pela
              Lei nº 9.610/98 (Lei de Direitos Autorais). É vedada a reprodução total ou parcial
              sem autorização expressa.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">6. Lei Aplicável e Foro</h2>
            <p>
              Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da Comarca de
              <strong> Porto Alegre/RS</strong> para dirimir quaisquer controvérsias decorrentes
              deste instrumento, com renúncia expressa a qualquer outro.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">7. Contato</h2>
            <p>
              Dúvidas sobre estes termos podem ser enviadas para:{" "}
              <a href="mailto:contato@lttadvocacia.com.br" className="text-[#0f1c2e] underline">
                contato@lttadvocacia.com.br
              </a>
            </p>
          </section>

        </div>
      </div>

      <footer className="bg-[#0a1320] text-gray-500 text-xs text-center py-6 mt-8">
        <p>© {new Date().getFullYear()} LTT Advocacia — Todos os direitos reservados.</p>
        <p className="mt-1">Advocacia. Proibida a mercantilização. (Art. 34, IV, Lei nº 8.906/94)</p>
      </footer>
    </main>
  )
}
