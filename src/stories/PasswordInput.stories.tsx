import type { Meta, StoryObj } from '@storybook/react';
import PasswordInput from '../components/input/Input.tsx';

const meta: Meta<typeof PasswordInput> = {
  title: 'Input/PasswordInput',
  component: PasswordInput,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Значение поля (controlled). Оставьте пустым для uncontrolled.',
    },
    onChange: { action: 'changed' },
    onEnterPress: { action: 'enter pressed' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    placeholder: '••••••••',
  },
};

export default meta;

type Story = StoryObj<typeof PasswordInput>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {
    value: 'secret123',
  },
};

export const Disabled: Story = {
  args: {
    value: 'disabled value',
    disabled: true,
  },
};

export const Uncontrolled: Story = {
  render: () => {
    return <PasswordInput placeholder="Начните вводить..." />;
  },
};
