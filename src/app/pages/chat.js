import Layout from '../components/Layout/Layout';
import { useState } from 'react';
import { MessageBox, MessageList, Input } from 'react-chat-elements';
import 'react-chat-elements/dist/main.css';

export default function Chat() {
  const [messages, setMessages] = useState([
    { position: 'left', type: 'text', text: 'Hello! How can I help you?' },
    { position: 'right', type: 'text', text: 'I wanted to check the dashboard stats.' },
  ]);
  const send = (text) => {
    if (!text) return;
    setMessages(m => [...m, { position: 'right', type: 'text', text }]);
  };
  return (
    <Layout>
      <div className="bg-secondary shadow rounded p-4">
        <h2 className="text-xl md:text-2xl font-semibold mb-4">Chat</h2>
        <div style={{height: 300}}>
          <MessageList
            className='message-list'
            lockable={true}
            toBottomHeight={'100%'}
            dataSource={messages.map((m,i)=>({...m, title: m.position==='left' ? 'Support' : 'You', date: new Date()}))}
          />
        </div>
        <div className="mt-4">
          <Input placeholder='Type a message...' onSend={(e)=>send(e)} />
        </div>
      </div>
    </Layout>
  );
}
