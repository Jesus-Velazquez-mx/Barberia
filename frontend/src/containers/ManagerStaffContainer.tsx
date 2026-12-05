import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus } from 'lucide-react';
import { Button } from '../components/common/ButtonComponent';
import { ConfirmDeleteModal } from '../components/common/ConfirmDeleteModalComponent';
import { FilterMenu } from '../components/common/FilterMenuComponent';
import { ManagerPageHeader } from '../components/dashboard/ManagerPageHeaderComponent';
import { SearchBar } from '../components/common/SearchBarComponent';
import { StaffFormModal } from '../components/staff/StaffFormModalComponent';
import { StaffTable, type StaffRow } from '../components/staff/StaffTableComponent';
import { Toast } from '../components/common/ToastComponent';
import { useAuth } from '../context/AuthContext';
import { getShifts } from '../services/shiftService';
import { getShops } from '../services/shopService';
import { createStaff, deleteStaff, getStaff, reactivateStaff, reassignBarber, reassignReceptionist, updateStaff } from '../services/staffService';
import { ApiError } from '../types/api';
import type { Shift } from '../types/shiftType';
import type { Shop } from '../types/shop';
import type { StaffFormValues, StaffMember, StaffPayload } from '../types/staffType';
import { getApiErrorMessage } from '../utils/apiErrorUtils';
import { displayToIsoDate, getTodayIso, isoToDisplayDate, isValidDisplayDate } from '../utils/dateFormat';
import { getGenderLabel } from '../utils/genderOptions';
import { matchesQuery, paginate } from '../utils/listUtils';
import { validatePassword, validatePasswordConfirmation } from '../utils/passwordValidation';
import { formatPhone, joinFullName, normalizeName, normalizePhone } from '../utils/personUtils';
import { formatShiftRange, getShiftLabel } from '../utils/shiftUtils';
import {
  STAFF_ROLE_FILTER_ALL,
  STAFF_ROLE_FILTER_OPTIONS,
  STAFF_STATUS_FILTER_ACTIVE,
  STAFF_STATUS_FILTER_OPTIONS
} from '../utils/staffOptions';

type FormState = { mode: 'create' } | { mode: 'edit'; member: StaffMember } | null;

interface ToastState {
  message: string;
  type: 'success' | 'error';
}

const EMPTY_VALUES: StaffFormValues = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  birthDate: '',
  gender: '',
  role: 'barber',
  shopId: '',
  shiftId: '',
  password: '',
  confirmPassword: ''
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/* Traduce al español los mensajes de error esperados del backend de barberos y recepcionistas. */
const getStaffErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ApiError) {
    const msg = error.message;
    if (error.status === 409) {
      if (/scheduled|rescheduled|checked-in|appointments/i.test(msg)) {
        return /reassign/i.test(msg)
          ? 'No se puede reasignar al barbero porque tiene citas pendientes o en curso.'
          : 'No se puede dar de baja al barbero porque tiene citas pendientes o en curso.';
      }
      if (/deleted|reactivation/i.test(msg)) {
        return 'Este integrante está dado de baja. Puedes reactivarlo desde Nuevo Personal escribiendo su correo.';
      }
      if (/phone/i.test(msg)) return 'Este teléfono ya está registrado.';
      if (/email/i.test(msg)) return 'Este correo electrónico ya está registrado.';
    }
    if (error.status === 404) {
      if (/shop/i.test(msg)) return 'La sucursal seleccionada no existe.';
      if (/shift/i.test(msg)) return 'El turno seleccionado no existe.';
      return 'No encontramos al integrante del personal.';
    }
    if (error.status === 403) return 'No tienes permiso para realizar esta acción.';
    if (error.status === 0) return 'No se pudo conectar con el servidor. Intenta de nuevo.';
  }
  return getApiErrorMessage(error, fallback);
};

export function ManagerStaffContainer() {
  const { token } = useAuth();

  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState(STAFF_ROLE_FILTER_ALL);
  const [statusFilter, setStatusFilter] = useState(STAFF_STATUS_FILTER_ACTIVE);
  const [page, setPage] = useState(1);

  const [formState, setFormState] = useState<FormState>(null);
  const [serverError, setServerError] = useState('');
  const [isReactivating, setIsReactivating] = useState(false);
  const [reactivatePassword, setReactivatePassword] = useState('');
  const [reactivatePasswordError, setReactivatePasswordError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState<StaffMember | null>(null);
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState<ToastState | null>(null);
  const dismissToast = useCallback(() => setToast(null), []);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<StaffFormValues>({ defaultValues: EMPTY_VALUES });
  const role = watch('role');
  const watchedEmail = watch('email');

  /* Detecta en tiempo real si el correo escrito pertenece a un integrante dado de baja del rol elegido. */
  const inactiveEmailMatch = useMemo(() => {
    if (formState?.mode !== 'create') return null;
    const normalized = watchedEmail.trim().toLowerCase();
    if (!normalized) return null;
    return (
      staff.find(
        (member) => !member.isActive && member.role === role && member.email?.toLowerCase() === normalized
      ) ?? null
    );
  }, [formState, watchedEmail, staff, role]);

  useEffect(() => {
    setReactivatePassword('');
    setReactivatePasswordError('');
  }, [inactiveEmailMatch?.id]);

  const loadData = useCallback(async () => {
    if (!token) return;

    setIsLoading(true);
    setLoadError('');

    try {
      const [loadedShops, loadedShifts] = await Promise.all([getShops(token, true), getShifts(token)]);
      const loadedStaff = await getStaff(token, loadedShops);

      setShops(loadedShops);
      setShifts(loadedShifts);
      setStaff(loadedStaff);
    } catch (error) {
      setLoadError(getStaffErrorMessage(error, 'No se pudo cargar el personal. Intenta de nuevo.'));
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  /* ---------- Opciones de sucursales y turnos para el formulario ---------- */

  const editingShopId = formState?.mode === 'edit' ? formState.member.shopId : null;
  const shopOptions = useMemo(
    () =>
      shops
        .filter((shop) => shop.isActive || shop.id === editingShopId)
        .map((shop) => ({
          value: shop.id,
          label: shop.isActive ? shop.name : `${shop.name} (inactiva)`
        })),
    [shops, editingShopId]
  );

  const shiftOptions = useMemo(
    () =>
      shifts.map((shift) => ({
        value: shift.id,
        label: `${getShiftLabel(shift.name)} (${formatShiftRange(shift.startTime, shift.endTime)})`
      })),
    [shifts]
  );

  /* ---------- Lista: filtro por rol, filtro por estado, búsqueda y paginación ---------- */

  const rows: StaffRow[] = useMemo(
    () =>
      staff.map((member) => {
        const shop = shops.find((item) => item.id === member.shopId);
        const shift = shifts.find((item) => item.id === member.shiftId);
        return {
          ...member,
          shopName: shop?.name ?? '—',
          shiftLabel: shift ? `${getShiftLabel(shift.name)} (${formatShiftRange(shift.startTime, shift.endTime)})` : '—'
        };
      }),
    [staff, shops, shifts]
  );

  const filteredStaff = rows.filter(
    (member) =>
      (roleFilter === STAFF_ROLE_FILTER_ALL || member.role === roleFilter) &&
      (statusFilter === STAFF_STATUS_FILTER_ACTIVE ? member.isActive : !member.isActive) &&
      matchesQuery(
        [
          joinFullName(member),
          member.email,
          member.phone,
          formatPhone(member.phone),
          getGenderLabel(member.gender),
          member.shopName,
          member.shiftLabel
        ],
        search
      )
  );
  const pageResult = paginate(filteredStaff, page);
  const hasActiveCriteria =
    search !== '' || roleFilter !== STAFF_ROLE_FILTER_ALL || statusFilter !== STAFF_STATUS_FILTER_ACTIVE;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleRoleFilterChange = (value: string) => {
    setRoleFilter(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  /* ---------- Alta, reactivación y edición ---------- */

  const openCreate = () => {
    reset(EMPTY_VALUES);
    setServerError('');
    setReactivatePassword('');
    setReactivatePasswordError('');
    setFormState({ mode: 'create' });
  };

  const openEdit = (member: StaffMember) => {
    reset({
      firstName: member.firstName,
      lastName: member.lastName,
      phone: formatPhone(member.phone),
      email: member.email ?? '',
      birthDate: isoToDisplayDate(member.birthDate),
      gender: member.gender,
      role: member.role,
      shopId: member.shopId,
      shiftId: member.shiftId,
      password: '',
      confirmPassword: ''
    });
    setServerError('');
    setReactivatePassword('');
    setReactivatePasswordError('');
    setFormState({ mode: 'edit', member });
  };

  const closeForm = () => {
    if (isReactivating) return;
    setFormState(null);
    setServerError('');
    setReactivatePassword('');
    setReactivatePasswordError('');
  };

  const handleReactivatePasswordChange = (value: string) => {
    setReactivatePassword(value);
    if (reactivatePasswordError) setReactivatePasswordError('');
  };

  const handleReactivate = async () => {
    if (!inactiveEmailMatch) return;
    setServerError('');
    setReactivatePasswordError('');

    if (inactiveEmailMatch.role === 'receptionist') {
      const validation = validatePassword(
        reactivatePassword,
        'Ingresa una nueva contraseña para reactivar al recepcionista.'
      );
      if (validation !== true) {
        setReactivatePasswordError(validation);
        return;
      }
    }

    if (!token) {
      setServerError('Tu sesión expiró. Inicia sesión de nuevo.');
      return;
    }

    setIsReactivating(true);
    try {
      const reactivated = await reactivateStaff(
        inactiveEmailMatch,
        token,
        inactiveEmailMatch.role === 'receptionist' ? reactivatePassword : undefined
      );
      setStaff((current) =>
        current.map((member) => (member.id === reactivated.id ? reactivated : member))
      );
      setFormState(null);
      setServerError('');
      setReactivatePassword('');
      setReactivatePasswordError('');
      setToast({
        message: `${joinFullName(reactivated)} fue reactivado correctamente.`,
        type: 'success'
      });
    } catch (error) {
      setServerError(getStaffErrorMessage(error, 'No se pudo reactivar al personal.'));
    } finally {
      setIsReactivating(false);
    }
  };

  const onSubmit = async (values: StaffFormValues) => {
    if (!formState) return;
    setServerError('');

    if (!token) {
      setServerError('Tu sesión expiró. Inicia sesión de nuevo.');
      return;
    }

    const isEdit = formState.mode === 'edit';
    // Al editar, el rol no cambia (un barbero no puede volverse recepcionista y viceversa).
    const memberRole = isEdit ? formState.member.role : values.role;

    // La contraseña se envía al dar de alta a un recepcionista, o al editarlo solo si se escribió una nueva.
    const sendsPassword = memberRole === 'receptionist' && (!isEdit || values.password !== '');

    const payload: StaffPayload = {
      firstName: normalizeName(values.firstName),
      lastName: normalizeName(values.lastName),
      email: values.email.trim(),
      phone: normalizePhone(values.phone),
      birthDate: displayToIsoDate(values.birthDate),
      gender: values.gender,
      role: memberRole,
      shopId: values.shopId,
      shiftId: values.shiftId,
      ...(sendsPassword && { password: values.password })
    };

    try {
      if (!isEdit) {
        const saved = await createStaff(payload, token);
        setStaff((current) => [saved, ...current]);
        closeForm();
        setToast({
          message: 'Personal registrado correctamente.',
          type: 'success'
        });
        return;
      }

      const original = formState.member;
      const assignmentChanged = original.shopId !== payload.shopId || original.shiftId !== payload.shiftId;
      const personalChanged =
        original.firstName !== payload.firstName ||
        original.lastName !== payload.lastName ||
        (original.email ?? '') !== payload.email ||
        (original.phone ?? '') !== (payload.phone ?? '') ||
        original.birthDate !== payload.birthDate ||
        original.gender !== payload.gender;
      const passwordChanged = payload.password !== undefined;

      if (!assignmentChanged && !personalChanged && !passwordChanged) {
        closeForm();
        return;
      }

      let saved: StaffMember = original;
      const commit = (member: StaffMember) =>
        setStaff((current) => current.map((item) => (item.id === member.id ? member : item)));

      // Primero los datos personales: es la llamada con más probabilidad de fallar (p. ej. email duplicado),
      // así un fallo aquí no deja la reasignación aplicada a medias.
      if (personalChanged || passwordChanged) {
        saved = await updateStaff(original.id, payload, token);
        commit(saved);
      }

      // Si cambió la sucursal o el turno, llamamos a la función de reasignación según corresponda
      if (assignmentChanged) {
        const assignment = { shopId: payload.shopId, shiftId: payload.shiftId };
        saved =
          original.role === 'barber'
            ? await reassignBarber(original.id, assignment, token)
            : await reassignReceptionist(original.id, assignment, token);
        commit(saved);
      }

      closeForm();
      setToast({
        message: 'Personal actualizado correctamente.',
        type: 'success'
      });
    } catch (error) {
      setServerError(
        getStaffErrorMessage(
          error,
          isEdit ? 'No se pudo actualizar el personal.' : 'No se pudo registrar el personal.'
        )
      );
    }
  };

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    void handleSubmit(onSubmit)(event);
  };

  /* ---------- Baja (borrado lógico) ---------- */

  const openDelete = (member: StaffMember) => {
    setDeleteError('');
    setDeleteTarget(member);
  };

  const closeDelete = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteError('');
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    if (!token) {
      setDeleteError('Tu sesión expiró. Inicia sesión de nuevo.');
      return;
    }

    setIsDeleting(true);
    setDeleteError('');

    try {
      await deleteStaff(deleteTarget, token);
      /* El backend realiza borrado lógico (deleted_at); se marca como inactivo en la tabla. */
      setStaff((current) =>
        current.map((member) => (member.id === deleteTarget.id ? { ...member, isActive: false } : member))
      );
      setDeleteTarget(null);
      setToast({ message: 'Personal dado de baja correctamente.', type: 'success' });
    } catch (error) {
      setDeleteError(getStaffErrorMessage(error, 'No se pudo eliminar al personal.'));
    } finally {
      setIsDeleting(false);
    }
  };

  /* ---------- Reglas de validación ---------- */

  const nameRules = (requiredMessage: string) => ({
    validate: (value: string) => {
      const { length } = normalizeName(value);
      if (length === 0) return requiredMessage;
      if (length < 2) return 'Debe tener al menos 2 caracteres.';
      return length <= 100 || 'Máximo 100 caracteres.';
    }
  });

  const firstNameRegister = register('firstName', nameRules('El nombre es obligatorio.'));
  const lastNameRegister = register('lastName', nameRules('El apellido es obligatorio.'));

  const phoneRegister = register('phone', {
    required: 'El teléfono es obligatorio.',
    validate: (value) =>
      (/^[\d\s-]+$/.test(value.trim()) && normalizePhone(value).length === 10) || 'Debe tener 10 dígitos.'
  });

  const emailRegister = register('email', {
    required: 'El correo es obligatorio.',
    validate: (value) => EMAIL_PATTERN.test(value.trim()) || 'El correo no es válido.'
  });

  const birthDateRegister = register('birthDate', {
    required: 'La fecha de nacimiento es obligatoria.',
    validate: (value) => {
      if (!isValidDisplayDate(value)) return 'Usa el formato dd/mm/aaaa.';
      const iso = displayToIsoDate(value);
      if (iso > getTodayIso()) return 'La fecha de nacimiento no puede ser en el futuro.';
      return iso >= '1900-01-01' || 'La fecha de nacimiento no es válida.';
    }
  });

  const genderRegister = register('gender', { required: 'Selecciona un género.' });
  const roleRegister = register('role', { required: 'Selecciona un rol.' });
  const shopRegister = register('shopId', { required: 'Selecciona una sucursal.' });
  const shiftRegister = register('shiftId', { required: 'Selecciona un turno.' });

  // La contraseña es obligatoria al dar de alta a un recepcionista. Al editarlo es opcional, pero si se llena
  // cualquiera de los dos campos se exigen ambos. Para barberos se ignora.
  const requiresPassword = (formValues: StaffFormValues) => {
    if (formState?.mode !== 'edit') return formValues.role === 'receptionist';
    return (
      formState.member.role === 'receptionist' && (formValues.password !== '' || formValues.confirmPassword !== '')
    );
  };

  // `deps` revalida el otro campo, ya que la obligatoriedad y la coincidencia dependen de ambos.
  const passwordRegister = register('password', {
    validate: (value, formValues) =>
      !requiresPassword(formValues) ||
      validatePassword(value, formState?.mode === 'edit' ? 'Ingresa la nueva contraseña.' : undefined),
    deps: ['confirmPassword']
  });

  const confirmPasswordRegister = register('confirmPassword', {
    validate: (value, formValues) =>
      !requiresPassword(formValues) || validatePasswordConfirmation(value, formValues.password),
    deps: ['password']
  });

  return (
    <>
      <ManagerPageHeader title="Personal" subtitle="Directorio y administración del personal.">
        <FilterMenu
          label="Rol"
          title="Rol"
          options={STAFF_ROLE_FILTER_OPTIONS}
          value={roleFilter}
          defaultValue={STAFF_ROLE_FILTER_ALL}
          onChange={handleRoleFilterChange}
        />
        <FilterMenu
          label="Estado"
          title="Estado"
          options={STAFF_STATUS_FILTER_OPTIONS}
          value={statusFilter}
          defaultValue={STAFF_STATUS_FILTER_ACTIVE}
          onChange={handleStatusFilterChange}
        />
        <Button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 !text-sm !font-semibold !normal-case"
        >
          <Plus size={18} aria-hidden="true" />
          Nuevo Personal
        </Button>
      </ManagerPageHeader>

      <div className="mt-6">
        <SearchBar
          value={search}
          onChange={handleSearchChange}
          placeholder="Buscar personal por nombre, teléfono, correo, sucursal o turno..."
          ariaLabel="Buscar personal"
        />
      </div>

      <div className="mt-6">
        <StaffTable
          rows={pageResult.pageItems}
          startIndex={pageResult.from === 0 ? 0 : pageResult.from - 1}
          isLoading={isLoading}
          error={loadError}
          emptyMessage={
            hasActiveCriteria
              ? 'No se encontró personal con esos criterios.'
              : 'Aún no hay personal registrado.'
          }
          onRetry={() => void loadData()}
          onEdit={openEdit}
          onDelete={openDelete}
          canEdit={(member) => member.isActive}
          canDelete={(member) => member.isActive}
          pagination={{
            from: pageResult.from,
            to: pageResult.to,
            total: pageResult.total,
            itemLabel: 'integrantes',
            currentPage: pageResult.currentPage,
            totalPages: pageResult.totalPages,
            onPageChange: setPage
          }}
        />
      </div>

      <StaffFormModal
        isOpen={formState !== null}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
        mode={formState?.mode ?? 'create'}
        role={role}
        shopOptions={shopOptions}
        shiftOptions={shiftOptions}
        firstNameRegister={firstNameRegister}
        lastNameRegister={lastNameRegister}
        phoneRegister={phoneRegister}
        emailRegister={emailRegister}
        birthDateRegister={birthDateRegister}
        genderRegister={genderRegister}
        roleRegister={roleRegister}
        shopRegister={shopRegister}
        shiftRegister={shiftRegister}
        passwordRegister={passwordRegister}
        confirmPasswordRegister={confirmPasswordRegister}
        inactiveEmailMatch={inactiveEmailMatch}
        onReactivate={() => void handleReactivate()}
        isReactivating={isReactivating}
        reactivatePassword={reactivatePassword}
        onReactivatePasswordChange={handleReactivatePasswordChange}
        reactivatePasswordError={reactivatePasswordError}
        errors={errors}
        serverError={serverError}
        isSubmitting={isSubmitting}
      />

      <ConfirmDeleteModal
        isOpen={deleteTarget !== null}
        onClose={closeDelete}
        onConfirm={() => void confirmDelete()}
        title="¿Dar de baja al personal?"
        description={
          deleteTarget ? (
            <>
              Esta acción dará de baja a <strong className="text-[var(--text-h)]">{joinFullName(deleteTarget)}</strong>{' '}
              y su estado pasará a inactivo.
              <br />
              Podrás reactivarlo después desde Nuevo Personal escribiendo su correo electrónico.
            </>
          ) : null
        }
        confirmLabel="Sí, dar de baja"
        serverError={deleteError}
        isSubmitting={isDeleting}
      />

      <Toast message={toast?.message ?? null} type={toast?.type} onDismiss={dismissToast} />
    </>
  );
}
