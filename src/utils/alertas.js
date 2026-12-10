import Swal from 'sweetalert2';

const opcoesBase = {
  customClass: {
    popup: 'alerta-popup',
    title: 'alerta-titulo',
    htmlContainer: 'alerta-texto',
    confirmButton: 'alerta-botao alerta-confirmar',
    cancelButton: 'alerta-botao alerta-cancelar',
    denyButton: 'alerta-botao alerta-perigo',
  },
  buttonsStyling: false,
  reverseButtons: true,
  focusCancel: true,
};

export const ToastSwal = Swal.mixin(opcoesBase);

export function confirmarInscricao(dados) {
  return ToastSwal.fire({
    title: 'Confirme sua inscrição',
    html: `
      <div style="text-align:left;line-height:1.9">
        <p style="margin:0 0 12px">Confira os dados antes de continuar:</p>
        <p style="margin:0"><strong>Nome:</strong> ${escapar(dados.nome)}</p>
        <p style="margin:0"><strong>E-mail:</strong> ${escapar(dados.email)}</p>
        <p style="margin:0"><strong>Idade:</strong> ${dados.idade} anos</p>
        <p style="margin:0"><strong>Trilha:</strong> ${escapar(dados.trilha)}</p>
        <p style="margin:0"><strong>Turno:</strong> ${escapar(dados.turno)}</p>
      </div>
    `,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Confirmar',
    cancelButtonText: 'Corrigir',
    allowOutsideClick: false,
  });
}

export function sucessoInscricao(nome) {
  return ToastSwal.fire({
    title: `Tudo certo, ${escapar(nome)}!`,
    text: 'Sua inscrição na TechWeek 2026 foi confirmada. Nos vemos no evento!',
    icon: 'success',
    confirmButtonText: 'Mal posso esperar!',
    showCancelButton: false,
    timer: 4500,
    timerProgressBar: true,
  });
}

export function confirmarLimpeza() {
  return ToastSwal.fire({
    title: 'Limpar formulário?',
    text: 'Todos os dados preenchidos serão apagados.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sim, limpar',
    cancelButtonText: 'Continuar preenchendo',
    customClass: {
      ...opcoesBase.customClass,
      confirmButton: 'alerta-botao alerta-perigo',
    },
  });
}

function escapar(valor) {
  return String(valor).replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[caractere]);
}
