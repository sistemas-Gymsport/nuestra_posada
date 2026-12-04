import { eventConfig } from '../../config/eventConfig';
import { Flourish, FrameCorner, Holly } from '../decorations/Flourish';
import Ornament from '../decorations/Ornament';

export default function InvitationMessage() {
  const { invitation } = eventConfig.texts;
  return (
    <section id="invitacion" className="section message" data-section aria-labelledby="message-title">
      <div className="message__paper" aria-hidden="true" />
      <div className="message__ornaments" aria-hidden="true">
        <Ornament className="message__ornament message__ornament--l" color="red" size={38} string={90} pattern="band" />
        <Ornament className="message__ornament message__ornament--r" color="green" size={32} string={140} pattern="dots" />
      </div>
      <div className="message__frame" data-reveal="frame">
        <FrameCorner className="message__corner message__corner--tl" />
        <FrameCorner className="message__corner message__corner--tr" />
        <FrameCorner className="message__corner message__corner--bl" />
        <FrameCorner className="message__corner message__corner--br" />
        <Holly className="message__holly" />
        <h2 id="message-title" className="message__title script" data-reveal="mask">{invitation.title}</h2>
        <Flourish className="message__flourish" />
        {invitation.paragraphs.map((p, i) => (
          <p key={i} className={`message__text ${i === 1 ? 'message__text--accent' : ''}`} data-reveal="up" style={{ '--d': `${0.15 + i * 0.2}s` }}>
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
