function Header(){
 const [open,toggle]=React.useState(false);
 return <header><style>{`*{box-sizing:border-box}
body{margin:0;background:#080c11!important;color:#f5f7fa;font:16px/1.6 Arial,sans-serif}
body>div.absolute{display:none}
a{color:inherit;text-decoration:none}
button,input{font:inherit}
header,footer,main{width:min(1160px,89%);margin:auto}
header,footer,nav,.brand,.actions,.sectionTitle{display:flex;align-items:center;justify-content:space-between}
header{height:88px;border-bottom:1px solid #222b33;position:relative;z-index:5}
.brand{font-size:21px;font-weight:700;letter-spacing:-.8px;gap:11px}
.brand b{font: bold 22px monospace;color:#5bf0cb;letter-spacing:-4px;margin-right:4px}
nav{gap:32px;font-size:14px;color:#bac4d0}
nav a:hover,nav a[aria-current],footer a:hover,.sectionTitle a:hover{color:#65f4d1}
nav a:last-child,.action{border:1px solid #39444e;border-radius:9px;padding:10px 18px;color:white}
nav a:last-child:hover,.action:hover{background:#19252c}
.menu{display:none;background:none;border:1px solid #39444e;color:white;border-radius:8px;padding:7px 13px}
footer{border-top:1px solid #263039;padding:30px 0 85px;color:#a0afbc;font-size:14px}
@media(max-width:800px){
header{height:72px}
.menu{display:block}
nav{display:none;position:absolute;top:100%;width:100%;background:#111921;padding:22px;border-radius:12px;align-items:stretch;gap:20px}
nav.open{display:flex;flex-direction:column}
}
main h1{letter-spacing:-.05em;font-size:clamp(36px,5vw,70px)!important}
main .bg-white\\/10{background:#121c25;border:1px solid #26333d;border-radius:16px}
main .text-purple-400,main a:hover{color:#65f2d0}
main .bg-purple-600,button.bg-purple-600{background:#65f2d0;color:#071111}
main{min-height:70vh;overflow-wrap:anywhere}
`}</style>
<a className="brand" href="/"><b aria-hidden="true">&lt;/&gt;</b> Yogesh Patel</a>
<button className="menu" aria-expanded={open} onClick={()=>toggle(!open)}>Menu</button>
<nav className={open?"open":""}><a href="/about.html">About</a><a href="/projects.html">Projects</a><a href="/blog.html">Blog</a><a href="/work-with-me.html">Work with me</a><a href="/contact.html">Contact ↗</a></nav>
</header>
}
function Footer(){
 return <footer>© 2026 Yogesh Patel<a href="https://www.linkedin.com/in/yogeshpatel811/">LinkedIn ↗</a><a download href="/Yogesh_Patel_CV.pdf">Download CV ↓</a></footer>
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

            <div className="fixed bottom-4 right-4">
                <button aria-label="Toggle portfolio chat" onClick={() => setIsChatOpen(!isChatOpen)} className="bg-purple-600 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5 8a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                </button>
                {isChatOpen && (
                    <div className="absolute bottom-20 right-0 w-80 max-w-[88vw] bg-white/10 backdrop-blur-lg rounded-lg shadow-lg flex flex-col" style={{ height: '400px' }}>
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

