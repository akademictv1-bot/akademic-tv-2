import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-[#f27d26] font-bold mb-12 hover:gap-3 transition-all">
            <ArrowLeft className="w-5 h-5" />
            Voltar para o Início
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 md:p-16 rounded-[3rem]"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-12 text-display text-gradient">
              Termos de Uso
            </h1>

            <div className="prose prose-invert max-w-none space-y-8 text-white/70 leading-relaxed">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Termos</h2>
                <p>
                  Ao acessar ao site <strong>AKADEMIC TV AGENCIA</strong>, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum desses termos, está proibido de usar ou acessar este site. Os materiais contidos neste site são protegidos pelas leis de direitos autorais e marcas comerciais aplicáveis.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Uso de Licença</h2>
                <p>
                  É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site AKADEMIC TV AGENCIA, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode: 
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Modificar ou copiar os materiais;</li>
                  <li>Usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
                  <li>Tentativa de descompilar ou fazer engenharia reversa de qualquer software contido no site AKADEMIC TV AGENCIA;</li>
                  <li>Remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
                  <li>Transferir os materiais para outra pessoa ou 'espelhe' os materiais em qualquer outro servidor.</li>
                </ul>
                <p className="mt-4">
                  Esta licença será automaticamente rescindida se você violar alguma dessas restrições e poderá ser rescindida por AKADEMIC TV AGENCIA a qualquer momento. Ao encerrar a visualização desses materiais ou após o término desta licença, você deve apagar todos os materiais baixados em sua posse, seja em formato eletrônico ou impresso.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. Isenção de responsabilidade</h2>
                <p>
                  Os materiais no site da AKADEMIC TV AGENCIA são fornecidos 'como estão'. AKADEMIC TV AGENCIA não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.
                </p>
                <p className="mt-4">
                  Além disso, o AKADEMIC TV AGENCIA não garante ou faz qualquer representação relativa à precisão, aos resultados prováveis ou à confiabilidade do uso dos materiais em seu site ou de outra forma relacionado a esses materiais ou em sites vinculados a este site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Limitações</h2>
                <p>
                  Em nenhum caso o AKADEMIC TV AGENCIA ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais em AKADEMIC TV AGENCIA, mesmo que AKADEMIC TV AGENCIA ou um representante autorizado da AKADEMIC TV AGENCIA tenha sido notificado oralmente ou por escrito da possibilidade de tais danos. Como algumas jurisdições não permitem limitações em garantias implícitas, ou limitações de responsabilidade por danos conseqüentes ou incidentais, essas limitações podem não se aplicar a você.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Precisão dos materiais</h2>
                <p>
                  Os materiais exibidos no site da AKADEMIC TV AGENCIA podem incluir erros técnicos, tipográficos ou fotográficos. AKADEMIC TV AGENCIA não garante que qualquer material em seu site seja preciso, completo ou atual. AKADEMIC TV AGENCIA pode fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio. No entanto, AKADEMIC TV AGENCIA não se compromete a atualizar os materiais.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Links</h2>
                <p>
                  O AKADEMIC TV AGENCIA não analisou todos os sites vinculados ao seu site e não é responsável pelo conteúdo de nenhum site vinculado. A inclusão de qualquer link não implica endosso por AKADEMIC TV AGENCIA do site. O uso de qualquer site vinculado é por conta e risco do usuário.
                </p>
              </section>

              <section className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h2 className="text-xl font-bold text-white mb-4">Modificações</h2>
                <p>
                  O AKADEMIC TV AGENCIA pode revisar estes termos de serviço do site a qualquer momento, sem aviso prévio. Ao usar este site, você concorda em ficar vinculado pela versão atual desses termos de serviço.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-white mb-4">Lei aplicável</h2>
                <p>
                  Estes termos e condições são regidos e interpretados de acordo com as leis do AKADEMIC TV AGENCIA e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais naquele estado ou localidade.
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
