import type { FieldErrors, UseFormRegisterReturn } from 'react-hook-form';
import { Button } from '../common/ButtonComponent';
import { DateField } from '../common/DateFieldComponent';
import { FormModal } from '../common/FormModalComponent';
import { InputField } from '../common/InputFieldComponent';
import { SelectField, type SelectOption } from '../common/SelectFieldComponent';
import type { StaffFormValues, StaffMember, StaffRole } from '../../types/staffType';
import { getTodayIso } from '../../utils/dateFormat';
import { GENDER_OPTIONS } from '../../utils/genderOptions';
import { PASSWORD_PLACEHOLDER } from '../../utils/passwordValidation';
import { joinFullName } from '../../utils/personUtils';
import { STAFF_ROLE_LABELS, STAFF_ROLE_OPTIONS } from '../../utils/staffOptions';

interface StaffFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  mode: 'create' | 'edit';
  /* Rol elegido en el formulario; decide si se muestran los campos de contraseña. */
  role: StaffRole;
  shopOptions: SelectOption[];
  shiftOptions: SelectOption[];
  firstNameRegister: UseFormRegisterReturn;
  lastNameRegister: UseFormRegisterReturn;
  phoneRegister: UseFormRegisterReturn;
  emailRegister: UseFormRegisterReturn;
  birthDateRegister: UseFormRegisterReturn;
  genderRegister: UseFormRegisterReturn;
  roleRegister: UseFormRegisterReturn;
  shopRegister: UseFormRegisterReturn;
  shiftRegister: UseFormRegisterReturn;
  passwordRegister: UseFormRegisterReturn;
  confirmPasswordRegister: UseFormRegisterReturn;
  /* Integrante inactivo cuyo correo coincide con lo que se escribió en el campo de email. */
  inactiveEmailMatch?: StaffMember | null;
  onReactivate?: () => void;
  isReactivating?: boolean;
  reactivatePassword?: string;
  onReactivatePasswordChange?: (value: string) => void;
  reactivatePasswordError?: string;
  errors: FieldErrors<StaffFormValues>;
  serverError: string;
  isSubmitting: boolean;
}

export function StaffFormModal({
  isOpen,
  onClose,
  onSubmit,
  mode,
  role,
  shopOptions,
  shiftOptions,
  firstNameRegister,
  lastNameRegister,
  phoneRegister,
  emailRegister,
  birthDateRegister,
  genderRegister,
  roleRegister,
  shopRegister,
  shiftRegister,
  passwordRegister,
  confirmPasswordRegister,
  inactiveEmailMatch,
  onReactivate,
  isReactivating = false,
  reactivatePassword = '',
  onReactivatePasswordChange,
  reactivatePasswordError = '',
  errors,
  serverError,
  isSubmitting
}: StaffFormModalProps) {
  const isEdit = mode === 'edit';
  /* Solo los recepcionistas tienen contraseña (los barberos no inician sesión); al editar, cambiarla es opcional. */
  const showPassword = role === 'receptionist';

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={onSubmit}
      title={isEdit ? 'Editar personal' : 'Registrar nuevo personal'}
      description={isEdit ? 'Modifica la información del personal.' : 'Ingresa los datos para dar de alta al personal.'}
      submitLabel={isEdit ? 'Actualizar Personal' : 'Guardar Personal'}
      loadingLabel={isEdit ? 'Actualizando...' : 'Guardando...'}
      serverError={serverError}
      isSubmitting={isSubmitting}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          id="staffFirstName"
          type="text"
          label="Nombres *"
          placeholder="Juan Carlos"
          autoComplete="off"
          error={errors.firstName?.message}
          registerProps={firstNameRegister}
        />

        <InputField
          id="staffLastName"
          type="text"
          label="Apellidos *"
          placeholder="Pérez López"
          autoComplete="off"
          error={errors.lastName?.message}
          registerProps={lastNameRegister}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <InputField
          id="staffPhone"
          type="tel"
          label="Teléfono *"
          placeholder="667 123 4567"
          autoComplete="off"
          error={errors.phone?.message}
          registerProps={phoneRegister}
        />

        <InputField
          id="staffEmail"
          type="email"
          label="Correo Electrónico *"
          placeholder="nombre@ejemplo.com"
          autoComplete="off"
          error={errors.email?.message}
          registerProps={emailRegister}
        />
      </div>

      {inactiveEmailMatch && onReactivate && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[0.85rem] text-amber-200"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="m-0 font-semibold text-amber-300">
                Este correo ya está registrado a nombre de {joinFullName(inactiveEmailMatch)} (
                {STAFF_ROLE_LABELS[inactiveEmailMatch.role].toLowerCase()} inactivo).
              </p>
              <p className="m-0 mt-0.5 text-amber-200/90">
                {inactiveEmailMatch.role === 'receptionist'
                  ? '¿Te gustaría reactivarlo? Asigna una nueva contraseña para reactivar su cuenta:'
                  : '¿Te gustaría reactivarlo sin necesidad de llenar el resto del formulario?'}
              </p>
            </div>
            {inactiveEmailMatch.role === 'barber' && (
              <Button
                type="button"
                onClick={onReactivate}
                isLoading={isReactivating}
                loadingText="Reactivando..."
                className="!h-9 shrink-0 !px-4 !text-xs !font-semibold !normal-case"
              >
                Sí, reactivar
              </Button>
            )}
          </div>

          {inactiveEmailMatch.role === 'receptionist' && (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <div className="flex-1">
                <input
                  id="reactivateReceptionistPassword"
                  type="password"
                  value={reactivatePassword}
                  onChange={(event) => onReactivatePasswordChange?.(event.target.value)}
                  placeholder={PASSWORD_PLACEHOLDER}
                  autoComplete="new-password"
                  aria-label="Nueva contraseña para reactivar recepcionista"
                  aria-invalid={Boolean(reactivatePasswordError)}
                  className={`h-9 w-full rounded-lg border bg-[#1A1A1A] px-3 text-sm text-[var(--text-h)] placeholder:text-white/40 focus:outline-none ${
                    reactivatePasswordError
                      ? 'border-[#ff4d4d] focus:border-[#ff4d4d]'
                      : 'border-white/15 focus:border-[var(--accent)]'
                  }`}
                />
                {reactivatePasswordError && (
                  <p className="m-0 mt-1 text-xs font-medium text-[#ff4d4d]">{reactivatePasswordError}</p>
                )}
              </div>
              <Button
                type="button"
                onClick={onReactivate}
                isLoading={isReactivating}
                loadingText="Reactivando..."
                className="!h-9 shrink-0 !px-4 !text-xs !font-semibold !normal-case"
              >
                Sí, reactivar
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <DateField
          id="staffBirthDate"
          label="Fecha de Nacimiento *"
          min="1900-01-01"
          max={getTodayIso()}
          error={errors.birthDate?.message}
          registerProps={birthDateRegister}
        />

        <SelectField
          id="staffGender"
          label="Género *"
          options={[{ value: '', label: 'Selecciona un género' }, ...GENDER_OPTIONS]}
          error={errors.gender?.message}
          registerProps={genderRegister}
        />
      </div>

      <SelectField
        id="staffRole"
        label="Rol en el sistema *"
        options={STAFF_ROLE_OPTIONS}
        disabled={isEdit}
        error={errors.role?.message}
        registerProps={roleRegister}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          id="staffShop"
          label="Sucursal *"
          options={[{ value: '', label: 'Selecciona una sucursal' }, ...shopOptions]}
          error={errors.shopId?.message}
          registerProps={shopRegister}
        />

        <SelectField
          id="staffShift"
          label="Turno *"
          options={[{ value: '', label: 'Selecciona un turno' }, ...shiftOptions]}
          error={errors.shiftId?.message}
          registerProps={shiftRegister}
        />
      </div>

      {showPassword && (
        <div className="grid grid-cols-1 gap-4">
          {isEdit && (
            <div>
              <hr className="mt-4 mb-6" />
              <div className="my-0">
                <span className="text-sm text-white/60">
                  Para cambiar la contraseña, llena ambos campos. Déjalos vacíos para conservar la actual.
                </span>
              </div>
            </div>
          )}
          <InputField
            id="staffPassword"
            type="password"
            label={isEdit ? 'Nueva contraseña' : 'Contraseña *'}
            placeholder={PASSWORD_PLACEHOLDER}
            autoComplete="new-password"
            error={errors.password?.message}
            registerProps={passwordRegister}
          />
          <InputField
            id="staffConfirmPassword"
            type="password"
            label={isEdit ? 'Confirmar nueva contraseña' : 'Confirmar contraseña *'}
            placeholder="Repite la contraseña"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            registerProps={confirmPasswordRegister}
          />
        </div>
      )}
    </FormModal>
  );
}
