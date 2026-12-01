import { useState, useMemo, useCallback } from 'react';
import { validateWarrantyForm } from '../utils/warrantyFormValidation';

/**
 * Live warranty-form validation. Errors stay hidden until the first submit
 * attempt; from then on they are DERIVED from the current form data on every
 * render, so an error disappears the moment the field is fixed. (Previously
 * errors were a stored snapshot from the last submit — equipment/serial
 * errors were never cleared while editing, so a filled serial kept showing
 * "Seriya raqami bo'sh bo'lishi mumkin emas".)
 */
const scrollToFirstError = () => {
  requestAnimationFrame(() => {
    const el = document.querySelector('[aria-invalid="true"]');
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!el.disabled) el.focus({ preventScroll: true });
  });
};

const useWarrantyValidation = (formData, t) => {
  const [attempted, setAttempted] = useState(false);

  const errors = useMemo(
    () => (attempted && formData ? validateWarrantyForm(formData, t) : {}),
    [attempted, formData, t],
  );

  // Returns true when the form is valid; otherwise reveals errors and
  // scrolls to the first invalid input.
  const validate = useCallback(() => {
    setAttempted(true);
    const isValid = Object.keys(validateWarrantyForm(formData, t)).length === 0;
    if (!isValid) scrollToFirstError();
    return isValid;
  }, [formData, t]);

  const reset = useCallback(() => setAttempted(false), []);

  return { errors, validate, reset };
};

export default useWarrantyValidation;
