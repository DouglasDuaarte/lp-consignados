import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidade — LTT Advocacia",
  description: "Política de Privacidade e tratamento de dados pessoais conforme a LGPD.",
}

export default function Privacidade() {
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
        <h1 className="text-3xl font-black text-[#0f1c2e] mb-2">Política de Privacidade</h1>
        <p className="text-gray-500 text-sm mb-10">Última atualização: junho de 2025</p>

        <div className="prose prose-gray max-w-none space-y-8 text-sm leading-relaxed text-gray-700">

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">1. Identificação do Controlador</h2>
            <p>
              <strong>Luiz Terra &amp; Tassinari Advocacia</strong> — Sociedade de Advogados OAB/RS nº 10.236,
              com sede na Rua Barão do Gravataí, 238, Sala 406, Menino Deus, Porto Alegre/RS, CEP 90050-330,
              é a controladora dos dados pessoais coletados neste site, conforme a
              Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
            <p className="mt-2">
              Contato do encarregado (DPO):{" "}
              <a href="mailto:contato@lttadvocacia.com.br" className="text-[#0f1c2e] underline">
                contato@lttadvocacia.com.br
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">2. Dados Coletados</h2>
            <p>Por meio do formulário de simulação, coletamos:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Nome completo</li>
              <li>CPF</li>
              <li>Data de nascimento</li>
              <li>E-mail</li>
              <li>Telefone / WhatsApp</li>
              <li>Cargo ou patente militar</li>
              <li>Dados financeiros informados voluntariamente (remuneração bruta e descontos consignados)</li>
            </ul>
            <p className="mt-3">
              Esses dados são transmitidos diretamente via WhatsApp para a equipe jurídica, sem armazenamento
              em servidores próprios deste site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">3. Finalidade do Tratamento</h2>
            <p>Os dados são utilizados exclusivamente para:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Análise preliminar da elegibilidade do usuário para serviços jurídicos de recuperação de descontos consignados</li>
              <li>Contato pelo advogado responsável para esclarecimentos e eventual contratação</li>
            </ul>
            <p className="mt-3">
              A base legal é o <strong>legítimo interesse</strong> (art. 7º, IX, LGPD) para prestação de serviços
              jurídicos, combinado com o <strong>consentimento</strong> do titular ao preencher e enviar o formulário.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">4. Compartilhamento de Dados</h2>
            <p>
              Os dados <strong>não são compartilhados</strong> com terceiros para fins comerciais ou publicitários.
              O único compartilhamento ocorre com os advogados da sociedade para fins de análise jurídica,
              sob sigilo profissional (art. 7º, §2º, Lei nº 8.906/94 — Estatuto da OAB).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">5. Armazenamento e Segurança</h2>
            <p>
              As informações preenchidas no formulário são transmitidas via protocolo HTTPS e encaminhadas
              ao WhatsApp da equipe jurídica. Não mantemos banco de dados com os dados dos usuários neste site.
              A retenção fica sujeita às políticas da plataforma WhatsApp (Meta Platforms, Inc.).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">6. Direitos do Titular</h2>
            <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Confirmação da existência de tratamento</li>
              <li>Acesso aos dados</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
              <li>Portabilidade dos dados</li>
              <li>Eliminação dos dados tratados com base no consentimento</li>
              <li>Revogação do consentimento a qualquer momento</li>
            </ul>
            <p className="mt-3">
              Para exercer seus direitos, entre em contato pelo e-mail{" "}
              <a href="mailto:contato@lttadvocacia.com.br" className="text-[#0f1c2e] underline">
                contato@lttadvocacia.com.br
              </a>
              . Responderemos em até 15 dias úteis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">7. Cookies</h2>
            <p>
              Este site não utiliza cookies de rastreamento ou publicidade comportamental.
              Cookies técnicos essenciais ao funcionamento do Next.js podem ser utilizados
              automaticamente pelo navegador.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">8. Alterações nesta Política</h2>
            <p>
              Esta política pode ser atualizada a qualquer momento. A data de última atualização
              constará sempre no topo desta página. O uso continuado do site após alterações
              implica concordância com a versão vigente.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#0f1c2e] mb-3">9. Contato e Reclamações</h2>
            <p>
              Em caso de dúvidas ou reclamações, contate:{" "}
              <a href="mailto:contato@lttadvocacia.com.br" className="text-[#0f1c2e] underline">
                contato@lttadvocacia.com.br
              </a>
              . Caso não obtenha resposta satisfatória, você pode registrar reclamação na{" "}
              <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>{" "}
              em <span className="underline">www.gov.br/anpd</span>.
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
