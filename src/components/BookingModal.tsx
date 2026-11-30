import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, servicesList, studioConfig } from '../config/studioConfig';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const periodOptions = ['Manhã (09h – 12h)', 'Tarde (13h – 17h)', 'Final de tarde (17h – 19h)'];

export function BookingModal({
  isOpen,
  initialService,
  onClose,
}: BookingModalProps) {
  const [selectedService, setSelectedService] = useState(
    initialService || servicesList[0].title
  );
  const [clientName, setClientName] = useState('');
  const [preferredPeriod, setPreferredPeriod] = useState(periodOptions[0]);
  const [preferredDay, setPreferredDay] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const composeMessage = () => {
    const parts = [
      `Olá! Gostaria de agendar um horário no ${studioConfig.brand.name}.`,
      `• Serviço: ${selectedService}`,
      `• Período de preferência: ${preferredPeriod}`,
    ];
    if (preferredDay.trim()) {
      parts.push(`• Data desejada: ${preferredDay.trim()}`);
    }
    if (clientName.trim()) {
      parts.push(`• Nome: ${clientName.trim()}`);
    }
    if (notes.trim()) {
      parts.push(`• Observações: ${notes.trim()}`);
    }
    return parts.join('\n');
  };

  const whatsappHref = buildWhatsAppUrl(composeMessage());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = whatsappHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#21150F]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FCFBF8] border border-[#E4D9CB] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-md text-[#614E43] hover:text-[#2E2018] hover:bg-[#F4EDE3] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-8">
          <p className="text-xs font-medium text-[#96743D] tracking-wide mb-1">
            Agendamento personalizado
          </p>
          <h2
            id="booking-modal-title"
            className="font-serif text-3xl font-semibold text-[#2E2018] leading-tight"
          >
            Reserve seu momento de cuidado
          </h2>
          <p className="text-sm text-[#614E43] mt-2 leading-relaxed">
            Selecione o serviço e o período desejado para iniciar seu atendimento diretamente pelo WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="modal-service"
              className="block text-xs font-medium text-[#3B2B22] mb-1.5"
            >
              Serviço desejado
            </label>
            <select
              id="modal-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2D7C9] rounded-md text-[#3B2B22] focus:border-[#B69156]"
            >
              {servicesList.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Outro procedimento / Dúvida">
                Outro procedimento ou consultoria
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-medium text-[#3B2B22] mb-1.5"
              >
                Seu nome
              </label>
              <input
                id="modal-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Como prefere ser chamada"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2D7C9] rounded-md text-[#3B2B22] placeholder:text-[#9C8A7E] focus:border-[#B69156]"
              />
            </div>

            <div>
              <label
                htmlFor="modal-date"
                className="block text-xs font-medium text-[#3B2B22] mb-1.5"
              >
                Dia de preferência
              </label>
              <div className="relative">
                <input
                  id="modal-date"
                  type="text"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  placeholder="Ex: Sexta-feira ou 15/12"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-[#E2D7C9] rounded-md text-[#3B2B22] placeholder:text-[#9C8A7E] focus:border-[#B69156]"
                />
                <Calendar className="w-4 h-4 text-[#8F6D38] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#3B2B22] mb-1.5">
              Período ideal
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {periodOptions.map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPreferredPeriod(period)}
                  className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    preferredPeriod === period
                      ? 'bg-[#3B2B22] text-[#FAF7F2] border-[#3B2B22]'
                      : 'bg-white text-[#645044] border-[#E2D7C9] hover:border-[#B69156]'
                  }`}
                >
                  {period.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-notes"
              className="block text-xs font-medium text-[#3B2B22] mb-1.5"
            >
              Observações (opcional)
            </label>
            <textarea
              id="modal-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Algum detalhe sobre o procedimento ou horário?"
              className="w-full px-3.5 py-2 text-sm bg-white border border-[#E2D7C9] rounded-md text-[#3B2B22] placeholder:text-[#9C8A7E] focus:border-[#B69156] resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 text-sm font-medium text-[#FAF7F2] bg-[#3B2B22] hover:bg-[#523C30] rounded-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirmar pelo WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 text-sm font-medium text-[#645044] bg-white border border-[#E2D7C9] hover:text-[#3B2B22] rounded-md transition-colors cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
