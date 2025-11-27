import { useState, useRef, useEffect} from 'react';
import type {ChangeEvent, FocusEvent, KeyboardEvent } from 'react';

export interface PasswordInputProps {
  /** Значение поля (для controlled-режима). Если не передано — работает как uncontrolled. */
  value?: string;
  /** Обработчик изменения значения */
  onChange?: (value: string) => void;
  /** Обработчик потери фокуса */
  onBlur?: (e: FocusEvent<HTMLInputElement>) => void;
  /** Обработчик получения фокуса */
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  /** Обработчик нажатия Enter */
  onEnterPress?: () => void;
  /** Placeholder поля */
  placeholder?: string;
  /** Отключено ли поле */
  disabled?: boolean;
  /** CSS-класс для кастомизации обёртки */
  className?: string;
  /** ID для связывания с label */
  id?: string;
  /** Текст для aria-label поля (по умолчанию — "Пароль") */
  'aria-label'?: string;
  /** Дополнительные атрибуты input (например, name, autoComplete) */
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

/**
 * Компонент поля ввода пароля с переключателем видимости и кнопкой очистки.
 * Поддерживает controlled и uncontrolled режимы.
 */
const PasswordInput = ({
  value: externalValue,
  onChange,
  onBlur,
  onFocus,
  onEnterPress,
  placeholder = 'Введите пароль',
  disabled = false,
  className = '',
  id = 'password-input',
  'aria-label': ariaLabel = 'Пароль',
  inputProps = {},
}: PasswordInputProps) => {
  // Определяем, controlled ли компонент (есть ли value + onChange)
  const isControlled = externalValue !== undefined && onChange !== undefined;

  // Состояние для локального значения (для uncontrolled-режима)
  const [internalValue, setInternalValue] = useState<string>('');
  
  // Основное значение — внешнее (controlled) или внутреннее (uncontrolled)
  const currentValue = isControlled ? externalValue : internalValue;

  // Состояние видимости пароля
  const [showPassword, setShowPassword] = useState<boolean>(false);
  // Состояние отображения кнопки очистки (только если есть текст и поле не disabled)
  const [showClear, setShowClear] = useState<boolean>(!!currentValue);

  const inputRef = useRef<HTMLInputElement>(null);

  // Обновляем showClear при изменении значения (важно для controlled и uncontrolled)
  useEffect(() => {
    setShowClear(!!currentValue && !disabled);
  }, [currentValue, disabled]);

  // Обработчик переключения видимости пароля
  const togglePasswordVisibility = (): void => {
    setShowPassword(prev => !prev);
  };

  // Обработчик очистки
  const handleClear = (): void => {
    const newValue = '';
    if (isControlled) {
      onChange?.(newValue);
    } else {
      setInternalValue(newValue);
    }
    setShowClear(false);
    inputRef.current?.focus();
  };

  // Обработчик изменения ввода
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const val = e.target.value;
    if (isControlled) {
      onChange?.(val);
    } else {
      setInternalValue(val);
    }
    // Внешний onChange вызывается всегда, если передан
    if (onChange && !isControlled) {
      onChange(val);
    }
  };

  // Обработчик нажатия клавиш (Enter)
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      onEnterPress?.();
    }
    inputProps.onKeyDown?.(e);
  };

  return (
    <div
      className={`password-input-wrapper ${className}`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        width: '100%',
        maxWidth: '320px',
      }}
    >
      <input
        className='inpput'
        ref={inputRef}
        id={id}
        type={showPassword ? 'text' : 'password'}
        value={currentValue}
        onChange={handleChange}
        onBlur={onBlur}
        onFocus={onFocus}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        style={{
          width: '100%',
          padding: '10px 40px 10px 12px',
          paddingRight: '72px',
          fontSize: '16px',
          border: '1px solid #d1d5db',
          borderRadius: '6px',
          outline: 'none',
          backgroundColor: disabled ? '#f9fafb' : 'white',
          color: disabled ? '#9ca3af' : 'inherit',
        }}
        {...inputProps} // Передаём дополнительные пропсы (например, name, autoComplete="current-password")
      />

      {/* Кнопка "глаз" */}
      <button
        type="button"
        onClick={togglePasswordVisibility}
        disabled={disabled}
        aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
        aria-pressed={showPassword}
        style={{
          position: 'absolute',
          right: '40px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          padding: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: disabled ? '#9ca3af' : '#6b7280',
        }}
      >
        {showPassword ? (
          // 👁️ Открытый глаз
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : (
          // 🙈 Закрытый глаз
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 9.9a3 3 0 1 1 4.24 4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        )}
      </button>

      {/* Кнопка "крестик" */}
      {showClear && (
        <button
          type="button"
          onClick={handleClear}
          disabled={disabled}
          aria-label="Очистить поле"
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: disabled ? 'not-allowed' : 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: disabled ? '#9ca3af' : '#9ca3af',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default PasswordInput;
























