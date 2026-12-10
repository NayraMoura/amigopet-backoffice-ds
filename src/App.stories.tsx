import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import App from './App';

const meta: Meta<typeof App> = {
  title: 'App',
  component: App,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof App>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { name: /visão geral/i })).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /solicitados/i }));
    await expect(canvas.getByText('#1047')).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: /^todos/i }));
  },
};
