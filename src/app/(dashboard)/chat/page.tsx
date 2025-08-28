"use client";
import { useState, useRef } from "react";
import { MessageList, Input } from "react-chat-elements";
import type { MessageType as RCEMessageType } from "react-chat-elements/dist/type";
import "react-chat-elements/dist/main.css";

type MyMessageType = RCEMessageType & {
  myCustomField?: string;
};

export default function ChatPage() {

  const [messages] = useState<MyMessageType[]>([
    {
      position: "left",
      type: "text",
      text: "Hello! How can I help you?",
      title: "Support",
      date: new Date(),
      id: String(Date.now()),
      focus: false,
      titleColor: "#000",
      status: "received",
      notch: false,
      retracted: false,
      forwarded: false,
      replyButton: false,
      removeButton: false,
    },
    {
      position: "right",
      type: "text",
      text: "I wanted to check the dashboard stats.",
      title: "You",
      date: new Date(),
      id: String(Date.now() + 1),
      focus: false,
      titleColor: "#000",
      status: "sent",
      notch: false,
      retracted: false,
      forwarded: false,
      replyButton: false,
      removeButton: false,
    },
  ]);
  const listRef = useRef(null);

  return (
    <div className="bg-secondary shadow rounded p-4 border border-base">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">Chat</h2>
      <div style={{ height: 300 }}>
        <MessageList
          className="message-list"
          lockable={true}
          toBottomHeight="100%"
          dataSource={messages}
          referance={listRef}
        />
      </div>
      <div className="mt-4">
        <Input
          placeholder="Type a message..."
          maxHeight={100}
          rightButtons={
            <button
              className="px-3 py-1 bg-primary text-white rounded hover:bg-primary/80 transition"
            >
              Send
            </button>
          }
        />
      </div>
    </div>
  );
}
