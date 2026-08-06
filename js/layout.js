function Header() {
    return (
        <header className="container mx-auto px-4 py-6 flex justify-between items-center">
            <a href="/" className="text-2xl font-bold">Yogesh Patel</a>
            <nav className="space-x-4">
                <a href="/about.html" className="text-gray-400 hover:text-white">About</a>
                <a href="/projects.html" className="text-gray-400 hover:text-white">Projects</a>
                <a href="/blog.html" className="text-gray-400 hover:text-white">Blog</a>
                <a href="/work-with-me.html" className="text-gray-400 hover:text-white">Work With Me</a>
                <a href="/contact.html" className="text-gray-400 hover:text-white">Contact</a>
            </nav>
        </header>
    );
}

function Footer() {
    return (
        <footer className="container mx-auto px-4 py-6 text-center text-gray-500">
            <p>&copy; 2026 Yogesh Patel. All rights reserved.</p>
        </footer>
    );
}

function Layout({ children }) {
    const [isChatOpen, setIsChatOpen] = React.useState(false);
    const [messages, setMessages] = React.useState([]);
    const [inputValue, setInputValue] = React.useState('');

    const handleSendMessage = () => {
        if (inputValue.trim() === '') return;

        const newMessages = [...messages, { text: inputValue, sender: 'user' }];
        setMessages(newMessages);
        setInputValue('');

        setTimeout(() => {
            const response = getResponse(inputValue);
            setMessages([...newMessages, { text: response, sender: 'bot' }]);
        }, 500);
    };

    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />

            <div className="fixed bottom-8 right-8">
                <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-purple-600 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5 8a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                </button>
                {isChatOpen && (
                    <div className="absolute bottom-20 right-0 w-80 bg-white/10 backdrop-blur-lg rounded-lg shadow-lg flex flex-col" style={{ height: '400px' }}>
                        <div className="p-4 border-b border-white/20">
                            <h3 className="font-bold text-lg">AI Assistant</h3>
                        </div>
                        <div className="flex-1 p-4 overflow-y-auto">
                            {messages.map((message, index) => (
                                <div key={index} className={`my-2 ${message.sender === 'user' ? 'text-right' : ''}`}>
                                    <span className={`inline-block p-2 rounded-lg ${message.sender === 'user' ? 'bg-purple-600' : 'bg-gray-600'}`}>
                                        {message.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-white/20">
                            <input
                                type="text"
                                placeholder="Ask me anything..."
                                className="w-full bg-transparent border-none focus:outline-none"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            />
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
