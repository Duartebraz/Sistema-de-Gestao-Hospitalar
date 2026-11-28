# Projeto CRUD - Sistema de Agendamento Hospitalar
## Análise e Modelagem de Sistemas

### Informações do Projeto
- **Instituição**: Usina Pernambucana de Inovação
- **Tema**: Sistema de Gestão de Agendamentos para o Complexo Hospitalar da Universidade de Pernambuco
- **Data de Entrega**: 04/12/2025

---

## Preview da Interface

## Tela Inicial

<img width="100%" alt="Tela principal do Sistema de Agendamento Hospitalar" src="https://github.com/user-attachments/assets/6eaccf42-09dd-41f7-95ea-ad716a874efd" />

## Tela de Cadastro de Novo Paciente

<img width="100%" alt="image" src="https://github.com/user-attachments/assets/faa17f17-ef6a-4f6e-ab33-872fe65d2627" />

## Tela de Edição de Paciente (Em caso de cadastro com informação equivocada)

<img width="100%" alt="image" src="https://github.com/user-attachments/assets/4b6f6635-2138-4e74-b506-b77d67da21e2" />

## Tela de Agendamentos

<img width="100%" alt="image" src="https://github.com/user-attachments/assets/90e3a8c9-e4f1-4d5d-b8e9-126313198ef2" />

---

## 1. Descrição Detalhada do Problema

### Contexto
O Complexo Hospitalar da Universidade de Pernambuco atende usuários do SUS nas Unidades de Educação e Saúde, registrando anualmente:
- **36 mil internamentos**
- **Mais de 1,5 milhão de procedimentos ambulatoriais**
- **Quase 450 mil consultas e procedimentos multiprofissionais**
- **Mais de 20 mil procedimentos cirúrgicos**

### Problema Identificado
Atualmente, o processo de agendamento e reagendamento de consultas, exames e procedimentos é complexo e fragmentado, resultando em:
- Dificuldade de acesso aos serviços por parte dos usuários
- Tempo excessivo entre solicitação e confirmação de agendamentos
- Falta de integração com sistemas municipais e estaduais de regulação
- Comunicação ineficiente com os pacientes
- Ausência de priorização inteligente baseada em urgência médica
- Dificuldade de monitoramento e gestão de filas de espera
- Barreiras de acessibilidade digital para usuários com limitações

### Impacto
Esses problemas geram:
- Aumento no tempo de espera dos pacientes
- Redução da eficiência operacional do hospital
- Dificuldade no cumprimento de metas assistenciais
- Insatisfação dos usuários do SUS
- Perda de produtividade da equipe administrativa

---

## 2. Solução Proposta: Sistema CRUD de Agendamentos

### Descrição Geral
Desenvolvimento de uma plataforma tecnológica para gestão completa do ciclo de vida dos agendamentos hospitalares, incluindo criação, consulta, atualização e exclusão de registros de agendamentos.

---

## 3. Funcionalidades CRUD

### 3.1 Criar (Create) - Adicionar Novo Agendamento
**Descrição**: Permitir que profissionais de saúde, gestores e o próprio paciente (via app/web) criem novos agendamentos de consultas, exames ou procedimentos.

**Características**:
- Cadastro de novo agendamento com dados do paciente
- Seleção de especialidade médica
- Escolha de data e horário disponível
- Priorização automática baseada em urgência (protocolo de Manchester, encaminhamento médico)
- Validação de conflitos de horário
- Notificação automática ao paciente via SMS, WhatsApp ou e-mail

**Dados Necessários**:
- CPF/CNS do paciente
- Tipo de procedimento/consulta
- Especialidade
- Data e hora solicitada
- Nível de prioridade
- Unidade de atendimento

---

### 3.2 Ler (Read) - Visualizar Agendamentos
**Descrição**: Permitir a consulta e visualização de agendamentos existentes com diferentes níveis de filtro e detalhe.

**Características**:
- Busca por CPF, CNS, nome do paciente
- Filtros por data, especialidade, unidade, status
- Visualização de agenda médica completa
- Relatórios de filas por especialidade
- Dashboard com indicadores em tempo real (taxa de ocupação, vagas disponíveis, tempo médio de espera)
- Visualização geográfica (mapas) de demanda por região

**Informações Exibidas**:
- Dados do paciente
- Data e hora do agendamento
- Especialidade e profissional responsável
- Status (agendado, confirmado, realizado, cancelado)
- Histórico de alterações
- Posição na fila de espera

---

### 3.3 Atualizar (Update) - Modificar Agendamento
**Descrição**: Permitir a alteração de agendamentos existentes, incluindo reagendamento dinâmico e atualização de status.

**Características**:
- Reagendamento de consultas/exames
- Alteração de horário e data
- Mudança de prioridade conforme evolução clínica
- Atualização de status (confirmado, falta, realizado, cancelado)
- Registro de justificativa para alterações
- Notificação automática ao paciente sobre mudanças
- Sugestão inteligente de novos horários baseada em disponibilidade

**Operações Permitidas**:
- Mudar data/hora
- Alterar especialidade (se aplicável)
- Modificar nível de prioridade
- Atualizar dados de contato do paciente
- Registrar observações clínicas

---

### 3.4 Deletar (Delete) - Excluir Agendamento
**Descrição**: Permitir o cancelamento e exclusão de agendamentos quando necessário, com registro de auditoria.

**Características**:
- Cancelamento de agendamento pelo paciente ou pela unidade
- Registro obrigatório de motivo do cancelamento
- Liberação automática da vaga para outros pacientes
- Notificação ao paciente sobre cancelamento
- Manutenção de histórico para auditoria (soft delete)
- Regras de cancelamento (prazo mínimo, penalidades por faltas recorrentes)

**Motivos Comuns**:
- Desistência do paciente
- Indisponibilidade do profissional
- Duplicidade de agendamento
- Óbito do paciente
- Transferência para outra unidade

---

## 4. Requisitos Funcionais

### RF01 - Criação de Agendamento
**Descrição**: O sistema deve permitir a adição de novos agendamentos de consultas, exames e procedimentos.

**Critérios de Aceitação**:
- Campos obrigatórios validados (CPF/CNS, tipo de procedimento, data/hora)
- Validação de disponibilidade de horário
- Cálculo automático de prioridade baseado em regras clínicas
- Notificação enviada ao paciente após criação
- Integração com sistemas de regulação municipal/estadual

---

### RF02 - Leitura de Agendamentos
**Descrição**: O sistema deve permitir a busca, visualização e consulta de agendamentos existentes.

**Critérios de Aceitação**:
- Busca por múltiplos critérios (CPF, nome, data, especialidade)
- Exibição de lista paginada de resultados
- Visualização detalhada de um agendamento específico
- Geração de relatórios de filas e ocupação
- Dashboard com indicadores em tempo real
- Exportação de dados (CSV, PDF)

---

### RF03 - Atualização de Agendamento
**Descrição**: O sistema deve permitir a modificação de dados de agendamentos existentes.

**Critérios de Aceitação**:
- Edição de data, horário e especialidade
- Alteração de status do agendamento
- Registro de histórico de todas as modificações
- Validação de nova disponibilidade ao reagendar
- Notificação automática ao paciente sobre alterações
- Sugestão inteligente de horários alternativos

---

### RF04 - Exclusão de Agendamento
**Descrição**: O sistema deve permitir a remoção ou cancelamento de agendamentos armazenados.

**Critérios de Aceitação**:
- Cancelamento com registro obrigatório de motivo
- Manutenção de histórico para auditoria (não exclusão física)
- Liberação automática da vaga
- Notificação ao paciente sobre cancelamento
- Apenas usuários autorizados podem excluir
- Registro de data/hora e usuário responsável pela exclusão

---

### RF05 - Priorização Inteligente
**Descrição**: O sistema deve automatizar a atribuição de prioridade aos agendamentos baseado em lógica de regras clínicas.

---

### RF06 - Integração com Sistemas de Regulação
**Descrição**: O sistema deve se conectar via API com sistemas municipais e estaduais de regulação (Connector/middleware).

---

### RF07 - Comunicação Multicanal
**Descrição**: O sistema deve enviar notificações personalizadas via SMS, WhatsApp, e-mail e aplicativo.

---

### RF08 - Dashboard e Monitoramento
**Descrição**: O sistema deve fornecer painéis gerenciais com indicadores em tempo real.

---

### RF09 - Acessibilidade Digital
**Descrição**: O sistema deve oferecer suporte a perfis com limitações (auditivas, visuais, cognitivas).

---

### RF10 - Segurança e Conformidade LGPD
**Descrição**: O sistema deve garantir segurança de dados sensíveis, autenticações seguras e consentimento informado.

---

## 5. Requisitos Não Funcionais

### RNF01 - Performance
- Tempo de resposta < 2 segundos para operações CRUD
- Suporte a 1000 usuários simultâneos

### RNF02 - Disponibilidade
- Disponibilidade de 99,9% (uptime)
- Backup automático diário

### RNF03 - Segurança
- Criptografia de dados sensíveis (HTTPS, TLS)
- Autenticação de dois fatores para gestores
- Controle de acesso baseado em perfis (RBAC)

### RNF04 - Usabilidade
- Interface intuitiva e responsiva (mobile e web)
- Acessibilidade WCAG 2.1 nível AA

### RNF05 - Escalabilidade
- Arquitetura preparada para crescimento de volume de dados
- Suporte a múltiplas unidades hospitalares

---

## 6. Modelagem do Sistema

### 6.1 Diagrama de Casos de Uso
*(Ver arquivo diagrama-casos-uso.md)*

### 6.2 Diagrama de Classes
*(Ver arquivo diagrama-classes.md)*

### 6.3 Diagrama de Sequência
*(Ver arquivo diagrama-sequencia.md)*

---

## 7. Tecnologias Sugeridas

### Backend
- Node.js com Express ou NestJS
- PostgreSQL ou MySQL para banco de dados
- Redis para cache

### Frontend
- React ou Next.js
- Tailwind CSS para estilização
- Chart.js para dashboards

### Integrações
- API WhatsApp Business
- Serviço de SMS (Twilio, AWS SNS)
- API de e-mail (SendGrid, AWS SES)

### Infraestrutura
- Cloud (AWS, Azure, Google Cloud)
- Docker para containerização
- CI/CD com GitHub Actions

---

## 8. Cronograma de Desenvolvimento

### Fase 1 - Análise e Modelagem (Atual)
- Levantamento de requisitos ✓
- Modelagem de diagramas ✓
- Definição de tecnologias ✓

### Fase 2 - Desenvolvimento
- Setup de ambiente ✓
- Implementação CRUD básico ✓
- Integração com sistemas externos ✓
- Interface de usuário ✓

### Fase 3 - Testes e Homologação
- Testes unitários e integração 
- Testes de usabilidade
- Homologação com usuários reais

### Fase 4 - Implantação
- Deploy em produção 
- Treinamento de usuários
- Monitoramento e suporte

---

## 9. Conclusão

Este sistema CRUD de agendamentos hospitalares tem como objetivo otimizar o fluxo de marcação de consultas, exames e procedimentos no Complexo Hospitalar da Universidade de Pernambuco, beneficiando mais de 36 mil pacientes internados anualmente e processando mais de 1,5 milhão de procedimentos, reduzindo tempo de espera e melhorando a experiência dos usuários do SUS.
