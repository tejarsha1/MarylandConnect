import React from 'react';
import ActionCard from './ActionCard';

const MessageBubble = ({ message }) => {
    const isUser = message.type === 'user';

    const cleanText = message.text
        ?.replace(/\*\*/g, '')                 // remove **
        ?.replace(/(\d+\.)\s*/g, '\n$1 ')      // numbered steps
        ?.replace(/-\s*/g, '\n- ')             // bullets
        ?.replace(/\]\((.*?)\)/g, ' ($1)')     // fix markdown links
        ?.replace(/\n+/g, '\n')                // clean spacing
        ?.trim();

    return (
        <div className={`message-row ${isUser ? 'user' : 'system'}`}>
            <div className={`message-bubble ${isUser ? 'user' : 'system'}`}>
                <p style={{ whiteSpace: "pre-line" }}>
                    {cleanText}
                </p>

                {message.data && <ActionCard data={message.data} />}
            </div>
        </div>
    );
};

export default MessageBubble;