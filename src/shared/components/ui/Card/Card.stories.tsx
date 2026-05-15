import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './index';
import { Badge } from '../Badge';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    radius: { control: 'inline-radio', options: ['md', 'lg', 'xl'] },
    elevated: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    children: (
      <p className="text-fg-muted">
        Cards group related content with a consistent surface, border and
        radius. Use the header and footer slots for titles and actions.
      </p>
    ),
  },
};

export const WithHeaderAndFooter: Story = {
  args: {
    header: (
      <div className="flex items-center justify-between">
        <h3 className="text-fg font-semibold">Authentication module</h3>
        <Badge variant="success">Ready</Badge>
      </div>
    ),
    footer: (
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </div>
    ),
    children: (
      <p className="text-fg-muted">
        Mock sign-in flow with email/password validation, session state
        management and role-based access control.
      </p>
    ),
  },
};

export const Elevated: Story = {
  args: {
    elevated: true,
    children: <p className="text-fg-muted">An elevated card with soft shadow.</p>,
  },
};
