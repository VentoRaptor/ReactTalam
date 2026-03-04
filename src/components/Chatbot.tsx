
import React, { useState } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "There is nothing for you here, leave", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const updated = [...messages, { text: input, sender: "user" }];

    let reply = "I do not have a response for this";

    if (input.toLowerCase().includes("project")) {
      reply = "There are currently no projects to show, nor will the absolute lazy ass of an owner of this site will plan to make any.";
    } else if (input.toLowerCase().includes("contact")) {
      reply = "Sure! Here's his number: 0908-818-4444";
    } else if (input.toLowerCase().includes("rada")) {
      reply = "what?";
    } else if (input.toLowerCase().includes("help") || input.toLowerCase().includes("help me") || input.toLowerCase().includes("i need help")) {
        reply = "no I will not";
    } else if (input.toLowerCase().includes("get a job")) {
        reply = "HOW DARE YOU SAY THE J WORD AEEEEEEEEEEEEEEE!";
    } else if (input.toLowerCase().includes("looking")) {
        reply = "Looking for what? A job? A FIGHT? YOU WANT A FIGHT!?";
    } else if (input.toLowerCase().includes("what doth life")) {
        reply = "What doth life... Are we just fleshy blips in some meaningless stew of cosmic oblivion. Or is it vice reversa?";
    } else if (input.toLowerCase().includes("what is the meaning of life") || input.toLowerCase().includes("what is life")) {
        reply = "Uhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh";
    } else if (input.toLowerCase().includes("what")) {
        reply = "what?";
    }



    updated.push({ text: reply, sender: "bot" });

    setMessages(updated);
    setInput("");
  };

  return (
    <>
      {/* Toggle Button */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#6a11cb",
          color: "white",
          padding: "15px",
          borderRadius: "50%",
          cursor: "pointer",
          zIndex: 999
        }}
      >
        💬 {/*Comment rani*/}
      </div>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            width: "500px",
            height: "400px",
            backgroundColor: "white",
            borderRadius: "10px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
            zIndex: 999
          }}
        >
          <div style={{ padding: "10px", overflowY: "auto", flex: 1 }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  textAlign: msg.sender === "user" ? "right" : "left",
                  margin: "5px 0"
                }}
              >
                <span>{msg.text}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", padding: "10px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type..."
              style={{ flex: 1 }}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
