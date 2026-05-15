import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './index';

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'you@axiom.dev',
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: { helperText: "We'll never share your email." },
};

export const WithError: Story = {
  args: { error: 'Email is required.' },
};

export const Disabled: Story = {
  args: { disabled: true, value: 'locked@axiom.dev' },
};
