import { useState } from 'react';
import Toast from './components/toast/Toasts';
import SideMenu from './components/SideMenu/SidebarMenu';
import Input from './components/input/Input';

function App() {

    const [sidebarItems] = useState<string[]>([
    'Home',
    'Settings',
    'Profile',
    'Help & Support',
    'Logout',
  ]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Independent Components Demo</h1>

      {/* 1. Toast — сам появляется и исчезает */}
      <section style={{ marginBottom: '40px' }}>
        <h2>1. Toast</h2>
        <p>Должен появиться сразу и исчезнуть через 5 сек.</p>
        <Toast message="Have a nice day!" duration={5000} />
      </section>

      {/* 2. Input — ничего не вызывает, просто рендерится */}
      <section style={{ marginBottom: '40px' }}>
        <h2>2. Password Input</h2>
        <Input label="Password" type="password" value="secret123" />
      </section>

     
      <section>
        <h2>3. Sidebar</h2>
        <p>Если sidebar спрятан по умолчанию — возможно, нужна кнопка внутри него или отдельный триггер.</p>
        <SideMenu
          
          items={sidebarItems} 
          
        />
      </section>
    </div>
  );
}

export default App;