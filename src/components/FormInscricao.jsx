import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { enviarInscricao } from '../utils/api';
import {
  confirmarInscricao,
  sucessoInscricao,
  confirmarLimpeza,
  ToastSwal,
} from '../utils/alertas';

export default function FormInscricao() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  async function onSubmit(dados) {
    const resposta = await confirmarInscricao(dados);
    if (!resposta.isConfirmed) {
      toast.info('Sem problemas! Revise seus dados.', { icon: '✏️' });
      return;
    }

    try {
      await toast.promise(enviarInscricao(dados), {
        pending: 'Enviando inscrição...',
        success: { render: 'Inscrição enviada!', icon: '🚀' },
        error: { render: ({ data }) => data.message, icon: '⚠️' },
      });
      await sucessoInscricao(dados.nome);
      reset();
    } catch {
      // A falha já é comunicada pelo toast.promise; os dados são preservados.
    }
  }

  function onError(erros) {
    const quantidade = Object.keys(erros).length;
    toast.error(`Ops! ${quantidade} campo(s) com erro.`, { icon: '⚠️' });
  }

  async function limpar() {
    const resposta = await confirmarLimpeza();
    if (resposta.isConfirmed) {
      reset();
      ToastSwal.fire({
        icon: 'success',
        title: 'Formulário limpo!',
        toast: true,
        position: 'bottom-end',
        showConfirmButton: false,
        timer: 1800,
        timerProgressBar: true,
        customClass: { popup: 'alerta-popup alerta-toast', title: 'alerta-titulo' },
      });
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit(onSubmit, onError)} noValidate>
      <div className="campo">
        <label htmlFor="nome">Nome completo</label>
        <input id="nome" type="text" placeholder="Ex.: Ana Souza" autoComplete="name"
          className={errors.nome ? 'invalido' : ''}
          {...register('nome', {
            required: 'Informe seu nome',
            minLength: { value: 3, message: 'Mínimo de 3 caracteres' },
          })}
        />
        {errors.nome && <span className="erro">{errors.nome.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" placeholder="voce@exemplo.com" autoComplete="email"
          className={errors.email ? 'invalido' : ''}
          {...register('email', {
            required: 'Informe seu e-mail',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'E-mail inválido' },
          })}
        />
        {errors.email && <span className="erro">{errors.email.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="idade">Idade</label>
        <input id="idade" type="number" min="16" max="100" placeholder="Sua idade"
          className={errors.idade ? 'invalido' : ''}
          {...register('idade', {
            required: 'Informe sua idade',
            valueAsNumber: true,
            min: { value: 16, message: 'Idade mínima: 16 anos' },
            max: { value: 100, message: 'Idade inválida' },
          })}
        />
        {errors.idade && <span className="erro">{errors.idade.message}</span>}
      </div>

      <div className="campo">
        <label htmlFor="trilha">Trilha de interesse</label>
        <select id="trilha" defaultValue="" className={errors.trilha ? 'invalido' : ''}
          {...register('trilha', { required: 'Escolha uma trilha' })}
        >
          <option value="">Selecione uma trilha...</option>
          <option value="React Básico">React Básico</option>
          <option value="React Avançado">React Avançado</option>
          <option value="Node.js">Node.js</option>
        </select>
        {errors.trilha && <span className="erro">{errors.trilha.message}</span>}
      </div>

      <div className="campo">
        <span className="rotulo">Turno</span>
        <div className="opcoes">
          <label><input type="radio" value="Manhã" {...register('turno', { required: 'Escolha um turno' })} /> Manhã</label>
          <label><input type="radio" value="Noite" {...register('turno', { required: 'Escolha um turno' })} /> Noite</label>
        </div>
        {errors.turno && <span className="erro">{errors.turno.message}</span>}
      </div>

      <div className="campo campo--largo">
        <label className="check">
          <input type="checkbox" {...register('termos', { required: 'Você precisa aceitar os termos' })} />
          Li e aceito os termos de participação da TechWeek 2026
        </label>
        {errors.termos && <span className="erro">{errors.termos.message}</span>}
      </div>

      <div className="botoes">
        <button type="button" className="secundario" onClick={limpar} disabled={isSubmitting}>Limpar</button>
        <button type="submit" className="principal" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Inscrever-me'} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
