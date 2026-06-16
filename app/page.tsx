"use client"

import { useState } from "react"

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value)

// Parse "10.000,00" or "10000" → 10000
const parseBRL = (value: string): number =>
  parseFloat(value.replace(/\./g, "").replace(",", ".")) || 0

// Format digits typed by user → "10.000,00" style (on blur)
const normalizeBRL = (raw: string): string => {
  const digits = raw.replace(/\D/g, "")
  if (!digits) return ""
  const num = parseInt(digits, 10)
  return num.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// Apply thousands separator while typing (keeps comma + decimals as typed)
const maskBRL = (raw: string): string => {
  const cleaned = raw.replace(/[^\d,]/g, "")
  if (!cleaned) return ""
  const [intPart, ...rest] = cleaned.split(",")
  const hasComma = cleaned.includes(",")
  const intFormatted = intPart ? parseInt(intPart, 10).toLocaleString("pt-BR") : "0"
  if (hasComma) return `${intFormatted},${rest.join("").slice(0, 2)}`
  return intFormatted === "0" ? "" : intFormatted
}

const WA_NUMBER = "555191428655"
const waHref = `https://wa.me/${WA_NUMBER}`

export default function Home() {
  // Simulator (legacy slider state kept for compatibility)
  const [salary, setSalary] = useState(5000)
  const [totalDiscounts, setTotalDiscounts] = useState(3000)
  const [activeTab, setActiveTab] = useState(0)

  // Personal data
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    dataNascimento: "",
    email: "",
    telefone: "",
    cargo: "",
  })

  // Financial info
  const [remuneracaoBruta, setRemuneracaoBruta] = useState("")
  const [discountItems, setDiscountItems] = useState([{ descricao: "", valor: "" }])
  const [mesesOcorrendo] = useState("12")

  // Derived calculations
  const totalDesc = discountItems.reduce((acc, item) => acc + parseBRL(item.valor), 0)
  const remBruta = parseBRL(remuneracaoBruta)
  const percentual = remBruta > 0 ? (totalDesc / remBruta) * 100 : 0
  const excessoMensal = totalDesc - remBruta * 0.35
  const mesesNum = Math.max(1, parseInt(mesesOcorrendo) || 12)
  const valorEstimado = Math.max(0, excessoMensal) * mesesNum

  const handleFormChange = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }))

  // Quick-estimator calculations (left panel sliders)
  const limiteLegal = salary * 0.35
  const excessoSlider = Math.max(0, totalDiscounts - limiteLegal)

  const tabLabels = ["Dados Pessoais", "Informações Financeiras", "Contato"]

  return (
    <main className="min-h-screen bg-white font-sans">
      {/* ── HEADER ─────────────────────────────────────────────── */}
      <header className="bg-brand-dark shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-yellow rounded-full flex items-center justify-center">
              <span className="text-brand-dark font-black text-sm">LTT</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-none">LTT Advocacia</p>
              <p className="text-brand-yellow text-xs">Direito Militar</p>
            </div>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-green hover:bg-brand-greenHover text-white text-sm font-bold px-4 py-2 rounded-full transition"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="flex flex-col md:flex-row" style={{ minHeight: "460px" }}>

        {/* Metade esquerda — texto */}
        <div
          className="flex-1 flex flex-col justify-center px-8 sm:px-12 md:px-16 py-12"
          style={{ background: "#0d1929" }}
        >
          <span className="flex items-center gap-2 text-brand-yellow text-xs font-semibold uppercase tracking-widest mb-5">
            <span className="w-2 h-2 rounded-full bg-brand-yellow shrink-0" />
            Atendimento dedicado a militares e pensionistas
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] lg:text-5xl font-black text-brand-yellow leading-tight mb-5">
            Recupere seu dinheiro<br />
            de cobranças ilegais<br />
            dos bancos!
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mb-8 max-w-sm leading-relaxed">
            O STJ decidiu que os descontos consignados não podem ultrapassar{" "}
            <span className="text-brand-yellow font-bold">35%</span> da remuneração.
            Descubra quanto você pode recuperar.
          </p>
          <div>
            <a
              href="#simulador"
              className="inline-flex items-center justify-center bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-black px-8 py-3.5 rounded-lg text-base transition-colors"
            >
              Calcular Valor a Recuperar
            </a>
          </div>
        </div>

        {/* Metade direita — militar com filtro de remoção de fundo */}
        <div
          className="relative flex-1 min-h-[460px] md:min-h-0 overflow-hidden"
          style={{
            background: "radial-gradient(ellipse at 38% 62%, #1a3c78 0%, #0a1929 70%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/militar.png"
            alt=""
            aria-hidden
            className="absolute bottom-0 max-h-[93%] w-auto pointer-events-none"
            style={{ left: "50%", transform: "translateX(-50%)" }}
          />
        </div>

      </section>

      {/* ── TRUST / AUTHORITY ──────────────────────────────────── */}
      <section className="bg-gray-50 py-10 px-4 border-b border-gray-200">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
          <div className="flex items-center gap-3 border border-brand-yellow bg-white rounded-lg px-6 py-3 shadow-sm">
            <TrophyIcon />
            <div>
              <p className="text-xs text-gray-500">Certificação de</p>
              <p className="font-bold text-brand-dark text-sm">Excelência Jurídica</p>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <p className="font-bold text-brand-dark text-lg">Confiança e Autoridade Jurídica</p>
            <p className="text-gray-500 text-sm mt-1 max-w-sm">
              Especialistas em recuperação de descontos consignados abusivos para militares.
            </p>
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ──────────────────────────────────────── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-brand-dark text-center mb-2">
            Como funciona?
          </h2>
          <p className="text-gray-500 text-center mb-10">Processo simples, sem burocracia</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Simule Gratuitamente",
                desc: "Preencha o simulador com seus dados e descubra se tem valores a recuperar.",
                icon: <CalculatorIcon />,
              },
              {
                step: "2",
                title: "Análise do Advogado",
                desc: "Nossa equipe analisa seu caso e identifica todos os descontos indevidos.",
                icon: <SearchIcon />,
              },
              {
                step: "3",
                title: "Receba Seus Valores",
                desc: "Entramos com ação judicial e você recebe os valores de volta.",
                icon: <MoneyIcon />,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-brand-yellow rounded-full flex items-center justify-center mx-auto mb-4 text-brand-dark">
                  {item.icon}
                </div>
                <div className="text-brand-yellow font-black text-xs mb-2">PASSO {item.step}</div>
                <h3 className="font-bold text-brand-dark text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIMULADOR ──────────────────────────────────────────── */}
      <section id="simulador" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-brand-dark text-center mb-2">
            Simule Seus Valores
          </h2>
          <p className="text-gray-500 text-center mb-8">
            Ajuste os valores e veja quanto você pode recuperar
          </p>

          <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-xl">

            {/* ── Painel esquerdo — Calculadora rápida ─────── */}
            <div
              className="lg:w-80 xl:w-[360px] p-6 flex flex-col gap-5"
              style={{ background: "#0d1929" }}
            >
              <div>
                <h3 className="text-white font-black text-lg leading-snug mb-1">
                  Simulador de consignação
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Informe, em média, qual o valor total de descontos de empréstimos consignados.
                </p>
              </div>

              {/* Slider — salário */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300 text-xs font-medium">
                    Salário mensal (contracheque)
                  </span>
                  <span className="bg-brand-yellow text-brand-dark text-xs font-black px-3 py-0.5 rounded-full">
                    {formatCurrency(salary)}
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={15000}
                  step={500}
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: "#f2c94c" }}
                />
                <div className="flex justify-between text-[10px] text-gray-600 mt-1">
                  <span>R$ 2.000</span>
                  <span>R$ 15.000</span>
                </div>
              </div>

              {/* Slider — descontos */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300 text-xs font-medium">
                    Total de descontos de empréstimos
                  </span>
                  <span className="bg-brand-yellow text-brand-dark text-xs font-black px-3 py-0.5 rounded-full">
                    {formatCurrency(totalDiscounts)}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={100}
                  value={totalDiscounts}
                  onChange={(e) => setTotalDiscounts(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: "#f2c94c" }}
                />
                <div className="flex justify-between text-[10px] text-gray-600 mt-1">
                  <span>R$ 500</span>
                  <span>R$ 10.000</span>
                </div>
              </div>

              {/* Resultado estimado */}
              <div
                className="rounded-xl border border-gray-700 p-4 text-center"
                style={{ background: "#0a1320" }}
              >
                <p className="text-gray-400 text-xs mb-1">Valor estimado a recuperar:</p>
                <p className="text-brand-yellow font-black text-3xl mb-1">
                  {formatCurrency(excessoSlider)}
                </p>
                <p className="text-gray-500 text-[11px]">
                  Limite legal: {formatCurrency(limiteLegal)} (35% do salário)
                </p>
              </div>

              {/* CTA */}
              <button
                onClick={() => setActiveTab(0)}
                className="w-full bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-black py-3.5 rounded-full text-sm transition"
              >
                Calcular Valor a Recuperar
              </button>
            </div>

            {/* ── Painel direito — Formulário com abas ─────── */}
            <div className="flex-1 bg-white">
              {/* Tab headers */}
              <div className="flex border-b border-gray-200">
                {tabLabels.map((label, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`flex-1 py-3 px-1 text-[11px] sm:text-xs font-semibold transition border-b-2 leading-tight ${
                      activeTab === i
                        ? "border-brand-yellow text-brand-dark bg-brand-yellow/5"
                        : "border-transparent text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="p-4 sm:p-6">
                {/* ── ABA 1 — Dados Pessoais ─────────────────── */}
                {activeTab === 0 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          value={formData.nome}
                          onChange={(e) => handleFormChange("nome", e.target.value)}
                          placeholder="Seu nome completo"
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          CPF *
                        </label>
                        <input
                          type="text"
                          value={formData.cpf}
                          onChange={(e) => handleFormChange("cpf", e.target.value)}
                          placeholder="000.000.000-00"
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Data de Nascimento *
                        </label>
                        <input
                          type="date"
                          value={formData.dataNascimento}
                          onChange={(e) => handleFormChange("dataNascimento", e.target.value)}
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleFormChange("email", e.target.value)}
                          placeholder="seu@email.com"
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Telefone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          value={formData.telefone}
                          onChange={(e) => handleFormChange("telefone", e.target.value)}
                          placeholder="(51) 99999-9999"
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Cargo / Patente *
                        </label>
                        <input
                          type="text"
                          value={formData.cargo}
                          onChange={(e) => handleFormChange("cargo", e.target.value)}
                          placeholder="Ex: Sargento, Capitão, etc."
                          className="w-full bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => setActiveTab(1)}
                        className="bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold px-8 py-2.5 rounded-lg transition"
                      >
                        Próximo →
                      </button>
                    </div>
                  </div>
                )}

                {/* ── ABA 2 — Informações Financeiras ──────────── */}
                {activeTab === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Remuneração Bruta Mensal *
                      </label>
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-brand-yellow">
                        <span className="bg-gray-50 border-r border-gray-300 px-3 py-2.5 text-gray-500 text-sm">
                          R$
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={remuneracaoBruta}
                          onChange={(e) => setRemuneracaoBruta(maskBRL(e.target.value))}
                          onBlur={(e) => setRemuneracaoBruta(normalizeBRL(e.target.value))}
                          placeholder="10.000,00"
                          className="flex-1 bg-white text-gray-900 placeholder:text-gray-400 px-3 py-2.5 focus:outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-medium text-gray-700">
                          Descontos Consignados Mensais *
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setDiscountItems([...discountItems, { descricao: "", valor: "" }])
                          }
                          className="bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark text-xs font-bold px-3 py-1.5 rounded-lg transition"
                        >
                          + Adicionar
                        </button>
                      </div>
                      <div className="space-y-2">
                        {discountItems.map((item, index) => (
                          <div key={index} className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={item.descricao}
                              onChange={(e) => {
                                const updated = [...discountItems]
                                updated[index].descricao = e.target.value
                                setDiscountItems(updated)
                              }}
                              placeholder="Descrição (ex: empréstimos)"
                              className="flex-1 bg-white text-gray-900 placeholder:text-gray-400 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                            />
                            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-brand-yellow w-36">
                              <span className="bg-gray-50 border-r border-gray-300 px-2 py-2 text-gray-500 text-xs">
                                R$
                              </span>
                              <input
                                type="text"
                                inputMode="numeric"
                                value={item.valor}
                                onChange={(e) => {
                                  const updated = [...discountItems]
                                  updated[index].valor = maskBRL(e.target.value)
                                  setDiscountItems(updated)
                                }}
                                onBlur={(e) => {
                                  const updated = [...discountItems]
                                  updated[index].valor = normalizeBRL(e.target.value)
                                  setDiscountItems(updated)
                                }}
                                placeholder="0,00"
                                className="flex-1 bg-white text-gray-900 placeholder:text-gray-400 px-2 py-2 text-sm focus:outline-none w-full"
                              />
                            </div>
                            {discountItems.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDiscountItems(discountItems.filter((_, i) => i !== index))
                                }
                                className="text-red-400 hover:text-red-600 text-lg font-bold px-1"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                        <span className="text-sm text-gray-600">Total de Descontos:</span>
                        <span className="font-bold text-gray-900">{formatCurrency(totalDesc)}</span>
                      </div>
                    </div>

                    {/* resumo percentual em tempo real */}
                    {remBruta > 0 && (
                      <div
                        className={`rounded-lg p-3 text-xs border ${
                          percentual > 35
                            ? "bg-red-50 border-red-200 text-red-700"
                            : "bg-green-50 border-green-200 text-green-700"
                        }`}
                      >
                        <span className="font-bold">
                          {percentual.toFixed(1)}% do salário bruto em descontos
                        </span>
                        {percentual > 35
                          ? ` — ultrapassa o limite de 35%. Excesso mensal: ${formatCurrency(excessoMensal)}`
                          : " — dentro do limite legal de 35%."}
                      </div>
                    )}

                    <div className="flex justify-between pt-2">
                      <button
                        onClick={() => setActiveTab(0)}
                        className="border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded-lg transition"
                      >
                        Voltar
                      </button>
                      <button
                        onClick={() => setActiveTab(2)}
                        className="bg-brand-yellow hover:bg-brand-yellowHover text-brand-dark font-bold px-8 py-2.5 rounded-lg transition"
                      >
                        Ver Resultado →
                      </button>
                    </div>
                  </div>
                )}

                {/* ── ABA 3 — Contato ──────────────────────────── */}
                {activeTab === 2 && (
                  <div className="space-y-4">
                    {/* Resumo dos valores */}
                    <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 space-y-2">
                      <h3 className="font-bold text-gray-800 text-sm mb-3">Resumo da Simulação</h3>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Remuneração bruta:</span>
                        <span className="font-semibold text-gray-800">{formatCurrency(remBruta)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Total de descontos:</span>
                        <span className="font-semibold text-gray-800">{formatCurrency(totalDesc)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Limite legal (35%):</span>
                        <span className="font-semibold text-gray-800">{formatCurrency(remBruta * 0.35)}</span>
                      </div>
                      <div className="flex justify-between text-sm border-t border-gray-200 pt-2">
                        <span className="text-gray-500">Percentual de desconto:</span>
                        <span className={`font-bold ${percentual > 35 ? "text-red-600" : "text-green-600"}`}>
                          {percentual.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex justify-between items-center border-t border-gray-200 pt-2">
                        <span className="text-gray-700 font-medium text-sm">Estimativa a recuperar:</span>
                        <span className="text-green-600 font-extrabold text-lg">
                          {formatCurrency(valorEstimado)}
                        </span>
                      </div>
                    </div>

                    {/* WhatsApp CTA */}
                    <a
                      href={(() => {
                        const msg = `Olá! Vim pelo simulador de consignação da LTT Advocacia.\n\n*Dados Pessoais:*\nNome: ${formData.nome}\nCPF: ${formData.cpf}\nE-mail: ${formData.email}\nTelefone: ${formData.telefone}\nNascimento: ${formData.dataNascimento}\nCargo/Patente: ${formData.cargo}\n\n*Dados Financeiros:*\nRemuneração Bruta: ${formatCurrency(remBruta)}\nDescontos:\n${discountItems.map((i) => `  - ${i.descricao}: ${formatCurrency(parseBRL(i.valor))}`).join("\n")}\nTotal de Descontos: ${formatCurrency(totalDesc)}\nPercentual: ${percentual.toFixed(2)}%\nExcesso Mensal: ${formatCurrency(Math.max(0, excessoMensal))}\nEstimativa Anual a Recuperar: ${formatCurrency(valorEstimado)}\n\nGostaria de agendar uma consulta.`
                        return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
                      })()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-brand-green hover:bg-brand-greenHover text-white font-bold py-3.5 rounded-full transition text-sm"
                    >
                      <WhatsAppIcon />
                      Falar com o Advogado pelo WhatsApp
                    </a>

                    <button
                      onClick={() => setActiveTab(1)}
                      className="border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded-lg transition text-sm"
                    >
                      ← Voltar
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-brand-dark text-center mb-10">
            Perguntas Frequentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Quem tem direito a recuperar valores?",
                a: "Militares de qualquer força (Exército, Marinha, Aeronáutica, PM e Bombeiros) que tiveram descontos consignados que ultrapassam 35% da remuneração bruta.",
              },
              {
                q: "Quanto tempo leva o processo?",
                a: "A análise inicial é feita em até 48h. O processo judicial, dependendo da vara, pode levar de 2 a 6 meses.",
              },
              {
                q: "Qual o custo para contratar?",
                a: "A consulta inicial é gratuita. Os honorários são cobrados apenas em caso de êxito (sucesso na ação), sem custo antecipado.",
              },
              {
                q: "Quais documentos preciso apresentar?",
                a: "Basicamente seus últimos contracheques (6 meses) e documento de identidade. Nossa equipe orienta sobre documentação adicional se necessário.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm"
              >
                <p className="font-bold text-brand-dark mb-2">{item.q}</p>
                <p className="text-gray-600 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ──────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-brand-dark text-white text-center">
        <h2 className="text-2xl md:text-3xl font-black mb-3">
          Não perca mais tempo.{" "}
          <span className="text-brand-yellow">Recupere o que é seu!</span>
        </h2>
        <p className="text-gray-300 mb-8 max-w-lg mx-auto">
          Nossa equipe está pronta para analisar seu caso gratuitamente. Fale agora pelo WhatsApp.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-greenHover text-white font-black px-10 py-4 rounded-full text-lg transition shadow-xl"
        >
          <WhatsAppIcon />
          Falar com Advogado Agora
        </a>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="bg-brand-darker text-gray-400 text-sm">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Identificação — OAB obrigatório */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                <span className="text-brand-dark font-black text-xs">LTT</span>
              </div>
              <span className="text-white font-bold text-sm">LTT Advocacia</span>
            </div>
            <p className="text-xs font-semibold text-gray-300 mb-1">
              Luiz Terra &amp; Tassinari Advocacia
            </p>
            <p className="text-xs text-gray-500 mb-3">Sociedade OAB/RS nº 10.236</p>
            <ul className="text-xs text-gray-400 space-y-0.5">
              <li>Alex Souza Lopes — OAB/RS nº 87.399</li>
              <li>Luiz Felipe Terra — OAB/RS nº 100.618</li>
              <li>Matheus Tassinari — OAB/RS nº 115.963</li>
            </ul>
          </div>

          {/* Endereço e contato */}
          <div>
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Contato
            </h3>
            <address className="not-italic text-xs text-gray-400 space-y-1 leading-relaxed">
              <p>Rua Barão do Gravataí, 238 - Sala 406</p>
              <p>Menino Deus — Porto Alegre/RS</p>
              <p>CEP 90050-330</p>
              <p className="mt-2">
                <a
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-yellow transition"
                >
                  WhatsApp: +55 (51) 9142-8655
                </a>
              </p>
              <p>
                <a
                  href="mailto:contato@lttadvocacia.com.br"
                  className="hover:text-brand-yellow transition"
                >
                  contato@lttadvocacia.com.br
                </a>
              </p>
            </address>
          </div>

          {/* Links legais — LGPD */}
          <div>
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
              Informações Legais
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="/privacidade" className="hover:text-brand-yellow transition">
                  Política de Privacidade (LGPD)
                </a>
              </li>
              <li>
                <a href="/termos" className="hover:text-brand-yellow transition">
                  Termos de Uso
                </a>
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              Este site possui caráter exclusivamente informativo e educacional sobre
              os direitos dos militares. A contratação de serviços jurídicos depende
              de consulta prévia com o advogado responsável.
            </p>
          </div>

        </div>

        {/* Barra inferior */}
        <div className="border-t border-gray-800">
          <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
            <p>© {new Date().getFullYear()} LTT Advocacia — Todos os direitos reservados.</p>
            <p>Advocacia. Proibida a mercantilização. (Art. 34, IV, Lei nº 8.906/94)</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

/* ── Inline SVG icons ──────────────────────────────────────────────── */

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}


function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-brand-yellow shrink-0">
      <path
        fillRule="evenodd"
        d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 00-.584.859 6.753 6.753 0 006.138 5.6 6.73 6.73 0 002.743 1.346A6.707 6.707 0 019.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 00-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 00.75-.75 2.25 2.25 0 00-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 01-1.112-3.173 6.73 6.73 0 002.743-1.347 6.753 6.753 0 006.139-5.6.75.75 0 00-.585-.858 47.077 47.077 0 00-3.07-.543V2.62a.75.75 0 00-.658-.744 49.798 49.798 0 00-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 00-.657.744zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 013.16 5.337a45.6 45.6 0 012.006-.343v.256zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 01-2.863 3.207 6.72 6.72 0 00.857-3.294z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function CalculatorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path
        fillRule="evenodd"
        d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path
        fillRule="evenodd"
        d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function MoneyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M10.464 8.746c.227-.18.497-.311.786-.394v2.795a2.252 2.252 0 01-.786-.393c-.394-.313-.546-.681-.546-1.004 0-.323.152-.691.546-1.004zM12.75 15.662v-2.824c.347.085.664.228.921.421.427.32.579.686.579.991 0 .305-.152.671-.579.991a2.534 2.534 0 01-.921.42z" />
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v.816a3.836 3.836 0 00-1.72.756c-.712.566-1.112 1.35-1.112 2.178 0 .829.4 1.612 1.113 2.178.502.4 1.102.647 1.719.756v2.978a2.536 2.536 0 01-.921-.421l-.879-.66a.75.75 0 00-.9 1.2l.879.66c.533.4 1.169.645 1.821.75V18a.75.75 0 001.5 0v-.81a4.124 4.124 0 001.821-.749c.745-.559 1.179-1.344 1.179-2.191 0-.847-.434-1.632-1.179-2.191a4.122 4.122 0 00-1.821-.75V8.354c.29.082.559.213.786.393l.415.33a.75.75 0 00.933-1.175l-.415-.33a3.836 3.836 0 00-1.719-.755V6z"
        clipRule="evenodd"
      />
    </svg>
  )
}
