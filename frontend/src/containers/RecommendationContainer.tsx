import { useCallback, useEffect, useState } from 'react';
import { LoaderCircle, X } from 'lucide-react';
import { Button } from '../components/common/ButtonComponent';
import { Modal } from '../components/common/ModalComponent';
import { PhotoInput } from '../components/recommendations/PhotoInputComponent';
import { RecommendationHistory } from '../components/recommendations/RecommendationHistoryComponent';
import { RecommendationResult } from '../components/recommendations/RecommendationResultComponent';
import { useAuth } from '../context/AuthContext';
import {
  getRecommendationHistory,
  isStoredPhotoError,
  requestHaircutRecommendation
} from '../services/recommendationService';
import type { GeneratedRecommendation, HaircutRecommendation } from '../types/recommendation';
import { getApiErrorMessage } from '../utils/apiErrorUtils';

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_PREFERENCES_LENGTH = 500;

export function RecommendationContainer() {
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [photoError, setPhotoError] = useState('');
  const [preferences, setPreferences] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState<{ data: GeneratedRecommendation; message: string } | null>(null);
  const { user, token } = useAuth();
  const [history, setHistory] = useState<HaircutRecommendation[]>([]);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState('');
  const [reuseLastPhoto, setReuseLastPhoto] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  // La foto de un cliente vive en S3 desde su primera solicitud, así que solo se puede reutilizar si ya tiene historial
  const canReusePhoto = history.length > 0;
  const isReusingPhoto = reuseLastPhoto && canReusePhoto;

  // Carga el historial del cliente autenticado
  useEffect(() => {
    if (!user || !token) return;

    let cancelled = false;
    setIsHistoryLoading(true);
    setHistoryError('');

    getRecommendationHistory(user.id, token)
      .then((entries) => {
        if (!cancelled) setHistory(entries);
      })
      .catch((error) => {
        if (!cancelled) setHistoryError(getApiErrorMessage(error, 'No se pudo cargar el historial. Intenta de nuevo.'));
      })
      .finally(() => {
        if (!cancelled) setIsHistoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, token]);

  // Libera la URL temporal cuando se reemplaza la foto o se desmonta la página
  useEffect(() => {
    if (!photo) return;
    return () => URL.revokeObjectURL(photo.url);
  }, [photo]);

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setPhotoError('El archivo debe ser una imagen.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('La imagen no debe pesar más de 5 MB.');
      return;
    }
    setPhotoError('');
    setPhoto({ file, url: URL.createObjectURL(file) });
  };

  const handleClearPhoto = () => {
    setPhoto(null);
    setPhotoError('');
  };

  // Vuelve a consultar el historial sin mostrar el estado de carga, para incluir la recomendación recién generada
  const refreshHistory = async () => {
    if (!user || !token) return;

    try {
      setHistory(await getRecommendationHistory(user.id, token));
      setHistoryError('');
    } catch (error) {
      setHistoryError(getApiErrorMessage(error, 'No se pudo cargar el historial. Intenta de nuevo.'));
    }
  };

  const closeResult = useCallback(() => setResult(null), []);

  const handleReuseChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setReuseLastPhoto(event.target.checked);
    setPhotoError('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || !token) return;
    if (!photo && !isReusingPhoto) {
      setPhotoError('Sube o toma una foto para continuar.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    setPhotoError('');
    setResult(null);

    try {
      const { data, message } = await requestHaircutRecommendation(
        isReusingPhoto ? null : (photo?.file ?? null),
        preferences,
        token
      );
      setResult({ data, message });
      await refreshHistory();
    } catch (error) {
      if (isReusingPhoto && isStoredPhotoError(error)) {
        // La foto guardada ya no sirve: se vuelve al selector para que el cliente suba una nueva
        setReuseLastPhoto(false);
        setPhoto(null);
        setPhotoError('No pudimos usar tu última foto. Sube o toma una nueva para continuar.');
      } else {
        setSubmitError(getApiErrorMessage(error, 'No se pudo generar la recomendación. Intenta de nuevo.'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 rounded-xl border border-white/10 bg-[#1E1E1E] p-8"
      >
        {isReusingPhoto ? (
          <p className="m-0 rounded-lg border border-dashed border-white/20 bg-[#121212] px-6 py-8 text-center text-sm text-(--text)">
            Se usará la última foto que subiste. Desmarca la opción si quieres subir una nueva.
          </p>
        ) : (
          <PhotoInput
            photoUrl={photo?.url ?? null}
            error={photoError}
            onFileSelected={handleFileSelected}
            onClear={handleClearPhoto}
          />
        )}

        {canReusePhoto && (
          <label className="flex cursor-pointer items-center gap-3 text-sm text-(--text-h)">
            <input
              type="checkbox"
              checked={isReusingPhoto}
              onChange={handleReuseChange}
              disabled={isSubmitting}
              className="h-4 w-4 cursor-pointer accent-(--accent)"
            />
            Usar la última foto subida
          </label>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="preferences" className="text-sm text-(--labels)">
            Preferencias <span className="text-(--text)">(opcional)</span>
          </label>
          <textarea
            id="preferences"
            value={preferences}
            onChange={(event) => setPreferences(event.target.value)}
            maxLength={MAX_PREFERENCES_LENGTH}
            rows={5}
            placeholder="Cuéntanos qué buscas: largo, estilo, mantenimiento, ocasión..."
            className="resize-none rounded-lg border border-white/10 bg-[#121212] px-4 py-3 text-base text-(--text-h) placeholder:text-(--text) focus:border-(--accent) focus:outline-none"
          />
          <span className="self-end text-xs text-(--text)">
            {preferences.length}/{MAX_PREFERENCES_LENGTH}
          </span>
        </div>

        {submitError && (
          <p className="text-sm text-[#ff4d4d]" role="alert">
            {submitError}
          </p>
        )}

        <div className='flex flex-col w-full'>
          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="flex items-center justify-center gap-2 normal-case! disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
            {isSubmitting ? 'Generando recomendación...' : 'Obtener recomendación'}
          </Button>
          <span className="self-center text-center text-xs pt-2">
            Al utilizar este servicio aceptas nuestros{' '}
            <button
              type="button"
              onClick={() => setIsTermsOpen(true)}
              className="cursor-pointer border-0 bg-transparent p-0 text-inherit underline underline-offset-2 hover:text-(--accent)"
            >
              Términos y Condiciones
            </button>
          </span>
        </div>
      </form>

      <Modal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        ariaLabel="Términos y Condiciones del servicio de recomendaciones"
        className="max-w-2xl! pb-8!"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="m-0 font-sans font-semibold text-(--text-h)">Términos y Condiciones</h2>
          <button
            type="button"
            onClick={() => setIsTermsOpen(false)}
            aria-label="Cerrar Términos y Condiciones"
            className="rounded p-1 text-(--text) transition-colors hover:text-(--text-h)"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-(--text)">
          <span>
            Al utilizar el servicio de recomendaciones de cortes de cabello, aceptas las siguientes condiciones sobre
            el uso de tu fotografía:
          </span>
          <section>
            <h3 className="mb-1 pt-4 font-semibold text-(--text-h)">Uso de la fotografía</h3>
            <span className='text-xs'>
              La fotografía que subas se utilizará únicamente para generar recomendaciones de cortes de cabello. No se
              utilizará para entrenar modelos de inteligencia artificial ni para desarrollar o mejorar sistemas de IA.
            </span>
          </section>
          <section>
            <h3 className="mb-1 font-semibold text-(--text-h)">Almacenamiento y privacidad</h3>
            <span className='text-xs'>
              La fotografía no se comparte con terceros, excepto con AWS como proveedor de almacenamiento. El análisis se
              realiza mediante nuestro servicio de IA local; la fotografía no se envía a proveedores externos de IA.
            </span>
          </section>
          <section>
            <h3 className="mb-1 font-semibold text-(--text-h)">Conservación y eliminación</h3>
            <span className='text-xs'>
              La fotografía permanecerá almacenada hasta que subas una nueva, que reemplazará la anterior. Al eliminar
              tu cuenta, se eliminarán todas las fotografías asociadas a ella.
            </span>
          </section>
        </div>
        <Button type="button" onClick={() => setIsTermsOpen(false)} className="mt-6! w-full! normal-case!">
          Cerrar
        </Button>
      </Modal>

      {result && <RecommendationResult isOpen onClose={closeResult} message={result.message} result={result.data} />}

      <RecommendationHistory recommendations={history} isLoading={isHistoryLoading} error={historyError} />
    </div>
  );
}
