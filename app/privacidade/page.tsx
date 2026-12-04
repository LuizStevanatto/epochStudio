import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "/privacidade",
  "Política de Privacidade · Epoch",
  "Como a Epoch coleta, usa e protege os dados pessoais enviados pelo site, em conformidade com a LGPD (Lei 13.709/2018).",
);

// Estrutura conforme a LGPD. Todo o texto deve ser revisado por um profissional jurídico antes da publicação.
export default function Privacidade() {
  return (
    <LegalPage title="Política de Privacidade" updated="04 de dezembro de 2026">
      <h2>1. Quem somos</h2>
      <p>
        Este site é operado por L. Stevanatto Consultoria em Tecnologia da Informação Ltda., inscrita no CNPJ 45.963.718/0001-11 (&quot;Epoch&quot;),
        que atua como controladora dos dados pessoais tratados por meio dele, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018, &quot;LGPD&quot;).
      </p>

      <h2>2. Quais dados coletamos</h2>
      <ul>
        <li><strong>Formulário de contato:</strong> nome, empresa, e-mail e, se você quiser, uma descrição do que gostaria de melhorar.</li>
        <li><strong>Métricas de uso:</strong> usamos o Cloudflare Web Analytics, que não usa cookies e não coleta dados que identifiquem você. Ele registra apenas dados agregados, como páginas visitadas, origem da visita, tipo de dispositivo e país.</li>
        <li><strong>Registros técnicos:</strong> nosso provedor de hospedagem registra dados técnicos de acesso (como endereço IP e navegador) para segurança e funcionamento do site.</li>
      </ul>

      <h2>3. Para que usamos e com qual base legal</h2>
      <ul>
        <li>Responder ao seu contato e conversar sobre um possível projeto: procedimentos preliminares relacionados a contrato, a seu pedido (art. 7º, V, da LGPD).</li>
        <li>Entender o uso do site de forma agregada e mantê-lo seguro: legítimo interesse (art. 7º, IX).</li>
      </ul>
      <p>Não vendemos seus dados e não os usamos para publicidade.</p>

      <h2>4. Com quem compartilhamos</h2>
      <p>Usamos fornecedores (operadores) que tratam dados em nosso nome:</p>
      <ul>
        <li><strong>Formspree</strong> (Estados Unidos): recebe e nos entrega as mensagens do formulário.</li>
        <li><strong>Vercel</strong> (Estados Unidos): hospeda o site.</li>
        <li><strong>Google Workspace</strong> (Estados Unidos): recebimento, armazenamento e gerenciamento de e-mails corporativos.</li>
        <li><strong>Cloudflare</strong> (Estados Unidos): métricas agregadas de uso, sem cookies.</li>
      </ul>
      <p>
        Parte desses fornecedores está fora do Brasil. A transferência internacional de dados observa o art. 33 da LGPD e os mecanismos de proteção previstos na Resolução CD/ANPD nº 19/2024.
      </p>

      <h2>5. Por quanto tempo guardamos</h2>
      <p>Guardamos as mensagens do formulário por até 12 meses ou enquanto durar a relação comercial, ressalvadas as obrigações legais de conservação dos dados.</p>

      <h2>6. Cookies</h2>
      <p>Este site não usa cookies de rastreamento nem de publicidade.</p>

      <h2>7. Seus direitos</h2>
      <p>
        Pelo art. 18 da LGPD, você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, anonimização, bloqueio ou eliminação,
        portabilidade, informação sobre com quem compartilhamos e revogação do consentimento. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>8. Canal de privacidade e contato</h2>
      <p>Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de dados pessoais, entre em contato com a Epoch Studio pelo e-mail <a href="mailto:contato@epochstudio.com.br">contato@epochstudio.com.br</a>.</p>

      <h2>9. Segurança</h2>
      <p>Adotamos medidas técnicas e administrativas para proteger seus dados, como transmissão criptografada (HTTPS) e acesso restrito às mensagens recebidas.</p>

      <h2>10. Alterações</h2>
      <p>Podemos atualizar esta política. A data da última atualização fica sempre no topo desta página.</p>
    </LegalPage>
  );
}
