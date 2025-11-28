import { useState } from 'react';
import Toast from './components/toast/Toasts';
import SideMenu from './components/SideMenu/SidebarMenu'; 
import Input from './components/input/Input';


type SidebarItem = {
  label: string;
  href: string;
};

function App() {

  const [sidebarItems] = useState<SidebarItem[]>([
    { label: 'Главная', href: '#' },
    { label: 'О нас', href: '#' },
    { label: 'Услуги', href: '#' },
    { label: 'Контакты', href: '#' },
    { label: 'Блог', href: '#' },
    { label: 'Спасибо за внимание ', href: '#' },
    { label: 'Хорошего дня ', href: '#' },
  ]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Independent Components Demo</h1>

      <section style={{ marginBottom: '40px' }}>
        <h2>1. Toast</h2>
        <p>Должен появиться сразу и исчезнуть через 5 сек.</p>
        <Toast message="Have a nice day!" duration={5000} />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>2. Password Input</h2>
        <Input label="Password" type="password" value="secret123" />
      </section>

      <section>
        <h2>3. Sidebar</h2>
        <p>Кликните на кнопку ☰ в правом верхнем углу.</p>
        <SideMenu items={sidebarItems} />
      </section>
    </div>
  );
}

export default App;




