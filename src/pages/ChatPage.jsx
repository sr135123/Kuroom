function ChatPage() {
  return (
    <div style={{ display: 'flex' }}>
      <aside style={{ width: '25%', borderRight: '1px solid #ccc', padding: '1rem' }}>
        <h2>Conversations</h2>
        {/* Conversation list will go here */}
        <p>Conversation history placeholder</p>
      </aside>
      <main style={{ width: '75%', padding: '1rem' }}>
        <div className="chat-messages">
          {/* Chat messages will be displayed here */}
          <p>Chat messages placeholder</p>
        </div>
        <div className="chat-input">
          <input type="text" placeholder="Type a message..." />
          <button>Send</button>
        </div>
      </main>
    </div>
  );
}

export default ChatPage;
