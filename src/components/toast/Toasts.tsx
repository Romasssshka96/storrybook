import React, { useState, useEffect } from 'react';
import './Toast.css';

export interface ToastProps {
  /**
   * Текст уведомления
   * @default "Have a nice day!"
   */
  message?: string;

  /**
   * Время отображения (в миллисекундах)
   * @default 5000 (5 секунд)
   */
  duration?: number;

  /**
   * Колбэк, вызываемый после полного исчезновения (включая анимацию)
   */
  onClose?: () => void;
}

const Toast: React.FC<ToastProps> = ({
  message = 'Have a nice day!',
  duration = 5000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Запускаем таймер на скрытие (за 300 мс до конца — чтобы успеть проиграть fade-out)
    const timerId = setTimeout(() => {
      setIsVisible(false);
    }, Math.max(0, duration - 300));

    // Cleanup: отменяем таймер, если компонент размонтируется раньше
    return () => {
      clearTimeout(timerId);
    };
  }, [duration]);

  const handleAnimationEnd = () => {
    if (!isVisible && onClose) {
      onClose();
    }
  };

  // Если компонент уже "ушёл" и нет onClose — не рендерим вообще
  if (!isVisible && !onClose) {
    return null;
  }

  return (
    <div
      className={`toast ${isVisible ? 'toast--visible' : 'toast--hidden'}`}
      onAnimationEnd={handleAnimationEnd}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message}
    </div>
  );
};

export default Toast;