const selectServico = document.getElementById("selectServico");
const btnAdicionarServico = document.getElementById("btnAdicionarServico");
const listaServicosSelecionados = document.getElementById(
  "listaServicosSelecionados",
);

const nomeCliente = document.getElementById("nomeCliente");
const telefoneCliente = document.getElementById("telefoneCliente");
const profissionalSelecionado = document.getElementById("profissionalSelecionado");
const dataAgendamento = document.getElementById("dataAgendamento");
const horarioAgendamento = document.getElementById("horarioAgendamento");
function pegarDataHoje() {
  return new Date().toISOString().split("T")[0];
}

dataAgendamento.min = pegarDataHoje();

const resumoCliente = document.getElementById("resumoCliente");
const resumoTelefone = document.getElementById("resumoTelefone");
const resumoProfissional = document.getElementById("resumoProfissional");
const resumoDataHorario = document.getElementById("resumoDataHorario");
const resumoListaServicos = document.getElementById("resumoListaServicos");
const resumoTotal = document.getElementById("resumoTotal");

let servicosSelecionados = [];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function formatarData(data) {
  if (!data) return "Não selecionado";

  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function calcularTotal() {
  return servicosSelecionados.reduce((soma, servico) => {
    return soma + servico.preco;
  }, 0);
}

telefoneCliente.addEventListener("input", () => {
  telefoneCliente.value = formatarTelefone(telefoneCliente.value);
  atualizarResumo();
});

function atualizarResumo() {
  resumoCliente.textContent = nomeCliente.value || "Seu nome aqui";
  resumoTelefone.textContent = telefoneCliente.value || "Não informado";
  resumoProfissional.textContent =
  profissionalSelecionado.options[
    profissionalSelecionado.selectedIndex
  ]?.text || "Não selecionado";

  if (dataAgendamento.value && horarioAgendamento.value) {
    resumoDataHorario.textContent = `${formatarData(dataAgendamento.value)} às ${horarioAgendamento.value}`;
  } else {
    resumoDataHorario.textContent = "Não selecionado";
  }

  if (servicosSelecionados.length === 0) {
    resumoListaServicos.innerHTML = "<p>Nenhum serviço selecionado</p>";
  } else {
    resumoListaServicos.innerHTML = "";

    servicosSelecionados.forEach((servico) => {
      resumoListaServicos.innerHTML += `
        <div class="item-resumo-servico">
          <span>${servico.nome}</span>
          <strong>${formatarMoeda(servico.preco)}</strong>
        </div>
      `;
    });
  }

  resumoTotal.textContent = formatarMoeda(calcularTotal());
}

function atualizarListaServicos() {
  listaServicosSelecionados.innerHTML = "";

  if (servicosSelecionados.length === 0) {
    listaServicosSelecionados.innerHTML = `
      <p class="lista-vazia">Nenhum serviço selecionado ainda.</p>
    `;

    atualizarResumo();
    return;
  }

  servicosSelecionados.forEach((servico, index) => {
    const item = document.createElement("div");
    item.classList.add("servico-selecionado");

    item.innerHTML = `
      <div>
        <span>${servico.nome}</span>
        <small>${formatarMoeda(servico.preco)}</small>
      </div>

      <button 
        type="button" 
        class="btn-remover-servico" 
        onclick="removerServico(${index})"
      >
        ×
      </button>
    `;

    listaServicosSelecionados.appendChild(item);
  });

  atualizarResumo();
}

function adicionarServico() {
  const valorSelecionado = selectServico.value;

  if (valorSelecionado === "") {
    alert("Selecione um serviço primeiro.");
    return;
  }

  const [nome, preco] = valorSelecionado.split("|");

  const servicoJaExiste = servicosSelecionados.some((servico) => {
    return servico.nome === nome;
  });

  if (servicoJaExiste) {
    alert("Esse serviço já foi adicionado.");
    return;
  }

  servicosSelecionados.push({
    nome,
    preco: Number(preco),
  });

  selectServico.value = "";
  atualizarListaServicos();
}

function removerServico(index) {
  servicosSelecionados.splice(index, 1);
  atualizarListaServicos();
}

btnAdicionarServico.addEventListener("click", adicionarServico);

nomeCliente.addEventListener("input", atualizarResumo);
profissionalSelecionado.addEventListener("change", () => {
  atualizarHorariosDisponiveis();
  atualizarResumo();
});

dataAgendamento.addEventListener("change", () => {
  atualizarHorariosDisponiveis();
  atualizarResumo();
});
horarioAgendamento.addEventListener("change", atualizarResumo);

atualizarListaServicos();

function formatarTelefone(valor) {
  valor = valor.replace(/\D/g, "");

  valor = valor.substring(0, 11);

  if (valor.length <= 2) {
    return valor;
  }

  if (valor.length <= 3) {
    return `(${valor.substring(0, 2)}) ${valor.substring(2)}`;
  }

  if (valor.length <= 7) {
    return `(${valor.substring(0, 2)}) ${valor.substring(2, 3)} ${valor.substring(3)}`;
  }

  return `(${valor.substring(0, 2)}) ${valor.substring(2, 3)} ${valor.substring(3, 7)}-${valor.substring(7, 11)}`;
}

const btnConfirmarAgendamento = document.getElementById(
  "btnConfirmarAgendamento",
);
const modalAgendamento = document.getElementById("modalAgendamento");
const btnFecharModal = document.getElementById("btnFecharModal");
const btnOkModal = document.getElementById("btnOkModal");

const modalData = document.getElementById("modalData");
const modalHora = document.getElementById("modalHora");
const modalProfissional = document.getElementById("modalProfissional");
const modalServicos = document.getElementById("modalServicos");
const modalValor = document.getElementById("modalValor");

function abrirModalAgendamento() {
  if (!nomeCliente.value.trim()) {
    alert("Preencha seu nome.");
    return;
  }
  if (dataAgendamento.value < pegarDataHoje()) {
  alert("Não é possível agendar para dias anteriores.");
  dataAgendamento.value = "";
  horarioAgendamento.innerHTML = `<option value="">Selecione</option>`;
  atualizarResumo();
  return;
}

  if (!telefoneCliente.value.trim()) {
    alert("Preencha seu WhatsApp.");
    return;
  }

  if (servicosSelecionados.length === 0) {
    alert("Adicione pelo menos um serviço.");
    return;
  }

  if (!profissionalSelecionado.value) {
    alert("Selecione um profissional.");
    return;
  }

  if (!dataAgendamento.value) {
    alert("Selecione uma data.");
    return;
  }

  if (!horarioAgendamento.value) {
    alert("Selecione um horário.");
    return;
  }

  modalData.textContent = formatarData(dataAgendamento.value);
  modalHora.textContent = horarioAgendamento.value;
  modalProfissional.textContent =
  profissionalSelecionado.options[
    profissionalSelecionado.selectedIndex
  ].text;
  modalServicos.textContent = servicosSelecionados
    .map((servico) => servico.nome)
    .join(" + ");
  modalValor.textContent = formatarMoeda(calcularTotal());

  modalAgendamento.classList.add("ativo");
}

async function carregarServicos() {
  const { data, error } = await supabaseClient
    .from("servico")
    .select("*")
    .eq("ativo", true)
    .order("nome", { ascending: true });

  if (error) {
    console.log("Erro ao carregar serviços:", error);
    return;
  }

  selectServico.innerHTML =
    `<option value="">Selecione um serviço</option>`;

  data.forEach((servico) => {
    selectServico.innerHTML += `
      <option value="${servico.nome}|${servico.preco}">
        ${servico.nome} - ${formatarMoeda(Number(servico.preco))}
      </option>
    `;
  });
}

async function carregarProfissionais() {
  const { data, error } = await supabaseClient
  .from("profissionais")
  .select("*")
  .order("nome", { ascending: true });

  if (error) {
    console.log("Erro ao carregar profissionais:", error);
    return;
  }

  profissionalSelecionado.innerHTML = `<option value="">Selecione</option>`;

  data.forEach((profissional) => {
    profissionalSelecionado.innerHTML += `
      <option value="${profissional.id}">
  ${profissional.nome}
</option>
    `;
  });

  atualizarResumo();
}

function fecharModalAgendamento() {
  modalAgendamento.classList.remove("ativo");
}

btnConfirmarAgendamento.addEventListener("click", abrirModalAgendamento);
btnFecharModal.addEventListener("click", fecharModalAgendamento);

async function atualizarHorariosDisponiveis() {
  const dataSelecionada = dataAgendamento.value;
  const profissionalId = profissionalSelecionado.value;

  horarioAgendamento.innerHTML = `<option value="">Selecione</option>`;

  if (!dataSelecionada || !profissionalId) return;
  if (dataSelecionada < pegarDataHoje()) {
  horarioAgendamento.innerHTML = `
    <option value="">Data indisponível</option>
  `;
  return;
}

  const { data: escala, error: erroEscala } = await supabaseClient
    .from("escalas")
    .select("*")
    .eq("profissional_id", profissionalId)
    .eq("data", dataSelecionada)
    .maybeSingle();

  if (erroEscala || !escala) {
    horarioAgendamento.innerHTML = `
      <option value="">Sem horários neste dia</option>
    `;
    return;
  }

  const horariosGerados = gerarHorarios(
    escala.hora_inicio,
    escala.hora_fim,
    escala.intervalo_minutos
  );

  const { data: agendamentos, error: erroAgendamentos } = await supabaseClient
  .from("agendamentos")
  .select("hora")
  .eq("data", dataSelecionada)
  .eq("profissional_id", Number(profissionalId))
  .neq("status", "cancelado");

  if (erroAgendamentos) {
    console.log("Erro ao buscar agendamentos:", erroAgendamentos);
    return;
  }

  const horariosOcupados = agendamentos.map((item) => item.hora);

  horariosGerados.forEach((horario) => {
    if (!horariosOcupados.includes(horario)) {
      horarioAgendamento.innerHTML += `
        <option value="${horario}">${horario}</option>
      `;
    }
  });

  atualizarResumo();
}

function pegarDiaSemana(data) {
  const [ano, mes, dia] = data.split("-").map(Number);
  const dataObj = new Date(ano, mes - 1, dia);

  const dias = [
    "domingo",
    "segunda",
    "terca",
    "quarta",
    "quinta",
    "sexta",
    "sabado",
  ];

  return dias[dataObj.getDay()];
}

function gerarHorarios(inicio, fim, intervalo) {
  const horarios = [];

  let [horaInicio, minutoInicio] = inicio.split(":").map(Number);
  let [horaFim, minutoFim] = fim.split(":").map(Number);

  let atual = horaInicio * 60 + minutoInicio;
  const limite = horaFim * 60 + minutoFim;

  while (atual <= limite) {
    const horas = String(Math.floor(atual / 60)).padStart(2, "0");
    const minutos = String(atual % 60).padStart(2, "0");

    horarios.push(`${horas}:${minutos}`);
    atual += Number(intervalo);
  }

  return horarios;
}

async function salvarAgendamento() {
  const novoAgendamento = {
    cliente_nome: nomeCliente.value.trim(),
    cliente_telefone: telefoneCliente.value.trim(),

profissional_id: Number(profissionalSelecionado.value),
profissional:
  profissionalSelecionado.options[
    profissionalSelecionado.selectedIndex
  ].text,
    data: dataAgendamento.value,
    hora: horarioAgendamento.value,
    servicos: servicosSelecionados.map((servico) => servico.nome).join(", "),
    valor_total: calcularTotal(),
    status: "pendente",
    created_at: new Date().toISOString(),
  };

  const { error } = await supabaseClient
    .from("agendamentos")
    .insert([novoAgendamento]);

  if (error) {
    console.log("Erro ao salvar:", error);
    alert("Erro ao salvar agendamento. Tente novamente.");
    return;
  }

  alert("Agendamento salvo com sucesso!");

  nomeCliente.value = "";
  telefoneCliente.value = "";
  profissionalSelecionado.value = "";
  dataAgendamento.value = "";
  horarioAgendamento.innerHTML = `<option value="">Selecione</option>`;
  servicosSelecionados = [];

  atualizarListaServicos();
  atualizarResumo();
  fecharModalAgendamento();
 }
carregarProfissionais();
carregarServicos();

btnOkModal.addEventListener("click", salvarAgendamento);

modalAgendamento.addEventListener("click", (evento) => {
  if (evento.target === modalAgendamento) {
    fecharModalAgendamento();
  }
});
