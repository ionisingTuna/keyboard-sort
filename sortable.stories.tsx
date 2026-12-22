import type { Meta, StoryObj } from '@storybook/react-vite';
import { Demo, SortableList, runOfShow } from './sortable';

const meta = {
  title: 'Patterns/Keyboard Sort',
  component: SortableList,
  args: { initialItems: runOfShow },
} satisfies Meta<typeof SortableList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const RunOfShow: Story = { render: () => <Demo /> };
export const SingleCue: Story = { args: { initialItems: runOfShow.slice(0, 1) } };
export const Empty: Story = { args: { initialItems: [] } };
