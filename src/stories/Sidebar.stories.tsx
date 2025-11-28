import type { Meta, StoryObj } from '@storybook/react';
import Sidebar from '../components/SideMenu/SidebarMenu';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Главная', href: '#' },
      { label: 'О нас', href: '#' },
      { label: 'Услуги', href: '#' },
      { label: 'Контакты', href: '#' },
      { label: 'git', href: '#' },
    ],
  },
};

export const Longer: Story = {
  args: {
    items: [
    { label: 'Главная', href: '#' },
    { label: 'О нас', href: '#' },
    { label: 'Услуги', href: '#' },
    { label: 'Контакты', href: '#' },
    { label: 'Блог', href: '#' },
    { label: 'Спасибо за внимание ', href: '#' },
    { label: 'Хорошего дня ', href: '#' },
    ],
  },
};

export const WithLongList: Story = {
  args: {
    items: Array.from({ length: 20 }, (_, i) => ({
      label: `Пункт ${i + 1}`,
      href: `#item-${i + 1}`,
    })),
  },
};










