 import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "./AIAssistant.css";

function AIAssistant() {

    const { id } = useParams();

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {

        loadHistory();

    }, [id]);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);

    const loadHistory = async () => {

        try {

            const response = await api.get(
                `/businesses/${id}/ai/history`
            );

            const history = [];

            response.data.conversations
                .reverse()
                .forEach(chat => {

                    history.push({
                        role: "user",
                        text: chat.question
                    });

                    history.push({
                        role: "assistant",
                        text: chat.answer
                    });

                });

            setMessages(history);

        } catch (error) {

            console.log(error);

        }

    };

    const askAI = async () => {

        if (!question.trim()) return;

        const userMessage = {
            role: "user",
            text: question
        };

        setMessages(prev => [...prev, userMessage]);

        try {

            setLoading(true);

            const response = await api.post(
                `/businesses/${id}/ai`,
                {
                    question
                }
            );

            setMessages(prev => [

                ...prev,

                {
                    role: "assistant",
                    text: response.data.answer
                }

            ]);

            setQuestion("");

        } catch (error) {

            console.log(error);

            setMessages(prev => [

                ...prev,

                {
                    role: "assistant",
                    text: "❌ Failed to get AI response."
                }

            ]);

        } finally {

            setLoading(false);

        }

    };

    const handleKeyDown = (e) => {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            askAI();

        }

    };

    const clearChat = () => {

        setMessages([]);

    };

    return (

        <div className="ai-page">

            <div className="chat-header">

                <h1>🤖 AI Business Assistant</h1>

                <button
                    className="clear-btn"
                    onClick={clearChat}
                >
                    🗑 Clear
                </button>

            </div>

            <div className="chat-box">

                {messages.map((msg, index) => (

                    <div
                        key={index}
                        className={`message ${msg.role}`}
                    >

                        <p>{msg.text}</p>

                        {msg.role === "assistant" && (

                            <button
                                className="copy-btn"
                                onClick={() =>
                                    navigator.clipboard.writeText(msg.text)
                                }
                            >
                                📋 Copy
                            </button>

                        )}

                    </div>

                ))}

                {loading && (

                    <div className="message assistant">

                        <div className="typing">

                            <span></span>
                            <span></span>
                            <span></span>

                        </div>

                    </div>

                )}

                <div ref={bottomRef}></div>

            </div>

            <textarea
                placeholder="Ask anything about your business..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            <button
                className="send-btn"
                onClick={askAI}
                disabled={loading}
            >

                {loading ? "Thinking..." : "Send"}

            </button>

        </div>

    );

}

export default AIAssistant;