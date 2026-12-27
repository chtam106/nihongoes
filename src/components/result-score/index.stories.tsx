import type { Meta, StoryObj } from '@storybook/react-vite';
import { ResultScore } from '@/components/result-score';

const meta = {
  title: 'Components/ResultScore',
  component: ResultScore,
  args: {
    score: 8,
    total: 10
  }
} satisfies Meta<typeof ResultScore>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
