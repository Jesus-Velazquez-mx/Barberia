import { CircleAlert } from 'lucide-react';
import { Button } from '../common/ButtonComponent';
import { Modal } from '../common/ModalComponent';

export interface BookingErrorData {
  /* Razón por la que no se creó la cita. */
  reason: string;
  /* Aclaración opcional sobre lo que pasa con los datos capturados. */
  detail?: string;
}

interface BookingErrorModalProps {
  error: BookingErrorData | null;
  title: string;
  onClose: () => void;
}

/* Aviso de que la cita no se creó. Al cerrarlo, el formulario sigue como estaba. */
export function BookingErrorModal({ error, title, onClose }: BookingErrorModalProps) {
  return (
    <Modal isOpen={error !== null} onClose={onClose} className="max-w-md! pb-8! text-center!">
      {error && (
        <>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10">
            <CircleAlert size={30} strokeWidth={1.8} className="text-red-400" aria-hidden="true" />
          </div>

          <h2 className="mb-3! mt-5! font-sans! font-bold! tracking-normal! text-(--text-h)!">{title}</h2>
          <p className="mx-auto max-w-sm text-(--text-h)">{error.reason}</p>
          {error.detail && <p className="mx-auto mt-3 max-w-sm text-(--text)">{error.detail}</p>}

          <Button type="button" onClick={onClose} className="mt-7! h-12! w-full! normal-case!">
            Entendido
          </Button>
        </>
      )}
    </Modal>
  );
}
