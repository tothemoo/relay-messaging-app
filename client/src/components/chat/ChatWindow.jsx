import React from 'react'

const ChatWindow = ({ activeRoom }) => {

    if (!activeRoom) {
        return (
            <div className="text-center mt-5">
                <h4>Welcome to Relay</h4>
                <p>Select a chat room to start chatting.</p>
            </div>
        );
    }

    return (
        <div>

            <div className="border-bottom pb-3 mb-3">
                <h4># {activeRoom.name}</h4>

                <p className="text-muted mb-0">
                    {activeRoom.description}
                </p>
            </div>

            <div
                className="border rounded p-3 mb-3"
                style={{ height: "400px", overflowY: "auto" }}
            >
                <p className="text-muted text-center">
                    No messages yet.
                </p>
            </div>

            <div className="input-group">

                <input
                    type="text"
                    className="form-control"
                    placeholder="Type a message..."
                    disabled
                />

                <button
                    className="btn btn-primary"
                    disabled
                >
                    Send
                </button>

            </div>

        </div>
    );
};

export default ChatWindow;