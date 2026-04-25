import React from 'react';
import ActionCard from './ActionCard';

const MessageBubble = ({ message }) => {
    const isUser = message.type === 'user';

    const cleanText = message.text
        ?.replace(/\*\*/g, '')
        ?.replace(/(\d+\.)\s*/g, '\n$1 ')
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