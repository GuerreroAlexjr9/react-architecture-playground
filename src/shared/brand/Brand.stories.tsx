import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo, Logomark } from './index';

const meta: Meta = {
  title: 'Brand/Identity',
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj;

export const LogoMark: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <Logo className="h-8 w-8 text-primary" />
      <Logo className="h-12 w-12 text-fg" />
      <Logo className="h-16 w-16 text-success" />
    </div>
  ),
};

export const FullLogomark: Story = {
  render: () => <Logomark tagline="Architecture Playground" />,
};

export const IconOnly: Story = {
  render: () => <Logomark iconOnly />,
};

export const WithoutTagline: Story = {
  render: () => <Logomark />,
};
