import { forwardRef } from 'react';

const ScrollProgress = forwardRef(function ScrollProgress(_, ref) {
  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={ref} className="scroll-progress__bar" />
    </div>
  );
});

export default ScrollProgress;
