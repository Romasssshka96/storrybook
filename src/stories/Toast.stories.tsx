import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Toast from '../components/toast/Toasts';

// Опционально: импортируем CSS глобально (если не подключён в preview.js)
// import './Toast.css';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: 'text',
      description: 'Текст уведомления',
      defaultValue: 'Have a nice day!',
    },
    duration: {
      control: { type: 'number', min: 1000, max: 10000, step: 500 },
      description: 'Время отображения в миллисекундах',
      defaultValue: 5000,
    },
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof Toast>;

// 👇 Story 1: Автоматический toast (на 5 сек)
export const AutoDismiss: Story = {
  args: {
    message: 'Have a nice day!',
    duration: 5000,
  },
};

// 👇 Story 2: С ручным триггером — удобно для тестирования
export const WithTriggerButton: Story = {
  render: (args) => {
    const [show, setShow] = useState(false);

    const handleShow = () => {
      setShow(true);
    };

    const handleClose = () => {
      setShow(false);
    };

    return (
      <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
        <h2>Toast Demo</h2>
        <p>Нажмите кнопку, чтобы показать уведомление:</p>
        <button
          onClick={handleShow}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            background: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Show Toast
        </button>

        {show && <Toast {...args} onClose={handleClose} />}
      </div>
    );
  },
  args: {
    message: 'Have a nice day!',
    duration: 5000,
  },
};

// 👇 Story 3: Ошибки / предупреждения (для будущего расширения)
export const ErrorToast: Story = {
  ...WithTriggerButton,
  args: {
    message: 'Oops! Something went wrong.',
    duration: 4000,
  },
};