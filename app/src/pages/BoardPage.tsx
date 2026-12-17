import { ReactFlowProvider } from '@xyflow/react';
import { Canvas } from '../board/Canvas';
import { href } from '../lib/router';
import { useBoard } from '../lib/store';

export function BoardPage({ id }: { id: string }) {
  const board = useBoard(id);
  if (!board) {
    return (
      <div className="app">
        <div className="card empty enter">
          <p><b>This board does not exist.</b></p>
          <p className="muted">It may have been deleted. <a className="card__link" href={href.home}>Back to home</a></p>
        </div>
      </div>
    );
  }
  return (
    <ReactFlowProvider>
      <Canvas board={board} key={board.id} />
    </ReactFlowProvider>
  );
}
