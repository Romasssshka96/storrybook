// Sidebar.tsx
import React from 'react';
import styles from './Sidebar.module.css';

export interface SidebarProps {
  items: { label: string; href: string }[];
  toggleButtonAriaLabel?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  items,
  toggleButtonAriaLabel = 'Открыть/закрыть меню',
}) => {
  return (
    <div className={styles.container}>
      {/* Скрытое состояние переключателя */}
      <input
        type="checkbox"
        id="sidebar-toggle"
        className={styles.checkbox}
        aria-label={toggleButtonAriaLabel}
      />

      {/* Оверлей */}
      <label htmlFor="sidebar-toggle" className={styles.overlay}></label>

      {/* Кнопка-гамбургер */}
      <label htmlFor="sidebar-toggle" className={styles.toggleButton} aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </label>

      {/* Боковое меню */}
      <nav className={styles.sidebar} aria-label="Основное меню">
        <ul className={styles.menuList}>
          {items.map((item, index) => (
            <li key={index} className={styles.menuItem}>
              <a href={item.href} className={styles.menuLink}>
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;



















