import type { Meta, StoryObj } from '@storybook/react-vite';
import { RollingNumber } from '@/components/rolling-number';

const meta = {
  title: 'Components/RollingNumber',
  component: RollingNumber,
  args: {
    value: 12
  }
} satisfies Meta<typeof RollingNumber>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
  args: {
    value: 1234
  }
};
