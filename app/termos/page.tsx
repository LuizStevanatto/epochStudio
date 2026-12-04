import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/termos",
  "Termos de Uso · Epoch",
  "Condições de uso do site da Epoch: finalidade do conteúdo, propriedade intelectual, responsabilidades e legislação aplicável.",
);

// Estrutura base. Todo o texto deve ser revisado por um profissional jurídico antes da publicação.
export default function Termos() {
  return (
    <LegalPage title="Termos de Uso" updated="04 de dezembro de 2026">
      <h2>1. Aceite</h2>
      <p>
        Ao acessar este site, operado por L. Stevanatto Consultoria em Tecnologia da Informação Ltda., CNPJ 45.963.718/0001-11 (&quot;Epoch&quot;), você concorda com estes Termos de Uso.
        Se não concordar, não utilize o site.
      </p>

      <h2>2. Finalidade do site</h2>
      <p>
        O site apresenta a Epoch e seus serviços e permite que você entre em contato conosco. O conteúdo é informativo e não constitui proposta comercial.
        Condições de qualquer projeto são definidas em contrato próprio.
      </p>

      <h2>3. Uso adequado</h2>
      <p>Você se compromete a não usar o site para fins ilícitos, não enviar conteúdo falso ou ofensivo pelo formulário e não tentar comprometer a segurança ou o funcionamento do site.</p>

      <h2>4. Propriedade intelectual</h2>
      <p>Marcas, logotipos, textos, ilustrações e o código deste site pertencem à Epoch ou a seus licenciantes. Não é permitido reproduzi-los sem autorização prévia por escrito.</p>

      <h2>5. Responsabilidade</h2>
      <p>A Epoch busca manter as informações do site atualizadas, corretas e acessíveis, mas não garante a ausência de erros, falhas técnicas ou interrupções temporárias.</p>
      <p>O conteúdo disponibilizado possui caráter informativo e institucional, não constituindo garantia de resultados ou compromisso de contratação.</p>
      <p>
        A Epoch não se responsabiliza por danos decorrentes do uso inadequado do site ou de decisões tomadas exclusivamente com base em seu conteúdo,
        ressalvadas as responsabilidades previstas na legislação aplicável.
      </p>

      <h2>6. Privacidade</h2>
      <p>O tratamento de dados pessoais está descrito na nossa <a href="/privacidade">Política de Privacidade</a>.</p>

      <h2>7. Alterações</h2>
      <p>Podemos atualizar estes termos. A data da última atualização fica sempre no topo desta página.</p>

      <h2>8. Lei aplicável e foro</h2>
      <p>Estes termos seguem as leis brasileiras. Fica eleito o foro da comarca de Campinas/SP para resolver eventuais conflitos.</p>

      <h2>9. Contato</h2>
      <p>Dúvidas sobre estes termos: <a href="mailto:contato@epochstudio.com.br">contato@epochstudio.com.br</a>.</p>
    </LegalPage>
  );
}
